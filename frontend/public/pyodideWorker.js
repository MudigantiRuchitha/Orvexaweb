/* Pyodide Web Worker for genuine browser-based Python execution */
let pyodideReadyPromise = null;
let pyodideInstance = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideReadyPromise) {
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
    pyodideReadyPromise = loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    }).then((py) => {
      pyodideInstance = py;
      return py;
    });
  }
  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const { id, code, inputs } = event.data;
  try {
    self.postMessage({ id, type: 'status', message: 'Loading Python runtime (Pyodide)...' });
    const py = await ensurePyodide();

    const inputQueue = Array.isArray(inputs) ? [...inputs] : [];
    let stdoutBuffer = '';

    py.setStdout({
      batched: (text) => {
        stdoutBuffer += text + '\n';
      },
    });
    py.setStderr({
      batched: (text) => {
        stdoutBuffer += text + '\n';
      },
    });

    py.globals.set('__orvexa_inputs__', py.toPy(inputQueue));

    const preamble = `
import builtins
def __orvexa_input(prompt=""):
    if prompt:
        print(prompt, end="")
    if len(__orvexa_inputs__) == 0:
        raise EOFError("ORVEXA_NEED_INPUT:" + str(prompt))
    val = __orvexa_inputs__.pop(0)
    print(val)
    return str(val)
builtins.input = __orvexa_input
`;
    await py.runPythonAsync(preamble);
    await py.runPythonAsync(code);

    self.postMessage({
      id,
      type: 'result',
      stdout: stdoutBuffer,
      error: null,
    });
  } catch (err) {
    const msg = err && err.message ? String(err.message) : String(err);
    self.postMessage({
      id,
      type: 'result',
      stdout: '',
      error: msg,
    });
  }
};
