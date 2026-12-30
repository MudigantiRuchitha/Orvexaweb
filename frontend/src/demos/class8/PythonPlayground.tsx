import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Square, Terminal } from 'lucide-react';

interface PythonExample {
  id: string;
  title: string;
  code: string;
  defaultInputs: string;
}

const EXAMPLES: PythonExample[] = [
  {
    id: 'hello',
    title: '1. Hello World',
    code: `# Class 8 Python: Hello World
print("Hello, Orvexa Future Skills Lab!")
print("Welcome to browser-based Python programming.")`,
    defaultInputs: '',
  },
  {
    id: 'variables',
    title: '2. Variables & Data Types',
    code: `# Variables and Data Types
student_name = "Kavya"
grade = 8
score = 92.5
is_passed = True

print("Student:", student_name, type(student_name))
print("Class:", grade, type(grade))
print("Score:", score, type(score))
print("Passed:", is_passed, type(is_passed))`,
    defaultInputs: '',
  },
  {
    id: 'arithmetic',
    title: '3. Arithmetic Operations',
    code: `# Arithmetic Operations
a = 24
b = 6

print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b)
print("Remainder:", a % 5)`,
    defaultInputs: '',
  },
  {
    id: 'input',
    title: '4. User Input',
    code: `# User Input Example
name = input("Enter your name: ")
fav_subject = input("Enter your favourite subject: ")
print(f"Hello {name}! Great to know you enjoy {fav_subject}.")`,
    defaultInputs: 'Aarav\nArtificial Intelligence',
  },
  {
    id: 'calculator',
    title: '5. Basic Calculator',
    code: `# Basic Python Calculator
num1 = float(input("First number: "))
op = input("Operator (+, -, *, /): ")
num2 = float(input("Second number: "))

if op == "+":
    print("Result:", num1 + num2)
elif op == "-":
    print("Result:", num1 - num2)
elif op == "*":
    print("Result:", num1 * num2)
elif op == "/":
    print("Result:", num1 / num2 if num2 != 0 else "Cannot divide by zero")
else:
    print("Unknown operator")`,
    defaultInputs: '18\n*\n4',
  },
  {
    id: 'quiz',
    title: '6. Python Quiz Application',
    code: `# Mini Python Quiz Application
score = 0
ans1 = input("Q1: What keyword prints output in Python? ")
if ans1.strip().lower() == "print":
    score += 1

ans2 = input("Q2: What is 7 * 8? ")
if ans2.strip() == "56":
    score += 1

print(f"Quiz finished! Your score: {score}/2")`,
    defaultInputs: 'print\n56',
  },
];

function highlightPython(code: string): string {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return escaped
    .replace(/(#.*$)/gm, '<span class="text-slate-400 italic">$1</span>')
    .replace(/(".*?"|'.*?')/g, '<span class="text-emerald-300">$1</span>')
    .replace(
      /\b(def|if|elif|else|for|while|in|return|import|from|True|False|None|and|or|not)\b/g,
      '<span class="text-violet-300 font-semibold">$1</span>'
    )
    .replace(/\b(print|input|int|float|str|len|range|type)\b/g, '<span class="text-sky-300">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="text-amber-300">$1</span>');
}

export default function PythonPlayground({ initialCode }: { initialCode?: string }) {
  const [exampleId, setExampleId] = useState(EXAMPLES[0].id);
  const [code, setCode] = useState(initialCode ?? EXAMPLES[0].code);
  const [inputsText, setInputsText] = useState(EXAMPLES[0].defaultInputs);
  const [output, setOutput] = useState('Click "Run Code" to execute Python genuinely via Pyodide.');
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('Idle (Pyodide loads on first run)');

  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const runIdRef = useRef(0);

  const spawnWorker = () => {
    workerRef.current?.terminate();
    const w = new Worker('/pyodideWorker.js');
    workerRef.current = w;
    return w;
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      workerRef.current?.terminate();
    };
  }, []);

  const selectExample = (id: string) => {
    const ex = EXAMPLES.find((e) => e.id === id) ?? EXAMPLES[0];
    setExampleId(ex.id);
    setCode(ex.code);
    setInputsText(ex.defaultInputs);
    setError(null);
    setOutput('Ready to run.');
  };

  const stopExecution = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    workerRef.current?.terminate();
    workerRef.current = null;
    setRunning(false);
    setStatus('Execution stopped by user.');
  };

  const runCode = () => {
    if (running) return;
    const worker = workerRef.current ?? spawnWorker();
    const currentRunId = ++runIdRef.current;

    setRunning(true);
    setError(null);
    setOutput('');
    setStatus('Executing...');

    const inputLines = inputsText
      .split('\n')
      .map((l) => l.replace(/\r$/, ''));

    timeoutRef.current = window.setTimeout(() => {
      worker.terminate();
      workerRef.current = null;
      setRunning(false);
      setError('Execution timed out after 10 seconds (infinite loop protection).');
      setStatus('Timed out');
    }, 10000);

    worker.onmessage = (ev) => {
      const data = ev.data;
      if (data.id !== currentRunId) return;
      if (data.type === 'status') {
        setStatus(data.message);
        return;
      }
      if (data.type === 'result') {
        if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
        setRunning(false);
        setStatus('Completed');
        if (data.error) {
          if (String(data.error).includes('ORVEXA_NEED_INPUT:')) {
            setError(
              'Your program called input(), but no more lines were left in "Program Inputs (stdin)" below. Add one line per input() call and click Run Code.'
            );
          } else {
            setError(data.error);
          }
        } else {
          setOutput(data.stdout || '(Program finished with no output)');
        }
      }
    };

    worker.postMessage({ id: currentRunId, code, inputs: inputLines });
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Examples:
          </label>
          <select
            value={exampleId}
            onChange={(e) => selectExample(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runCode}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {running ? 'Running...' : 'Run Code'}
          </button>
          <button
            type="button"
            onClick={stopExecution}
            disabled={!running}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-40"
          >
            <Square className="h-3.5 w-3.5 fill-current" /> Stop
          </button>
          <button
            type="button"
            onClick={() => selectExample(exampleId)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Editor + Console */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-navy-950">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
              <span className="font-mono">main.py (Python 3 • Pyodide Web Worker)</span>
              <span>{status}</span>
            </div>

            <div className="relative h-72 w-full overflow-auto font-mono text-sm leading-6">
              <pre
                aria-hidden="true"
                className="pointer-events-none min-h-full whitespace-pre-wrap break-words p-4 text-slate-100"
                dangerouslySetInnerHTML={{ __html: highlightPython(code) + '\n' }}
              />
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                aria-label="Python code editor"
                className="absolute inset-0 h-full w-full resize-none bg-transparent p-4 font-mono text-sm leading-6 text-transparent caret-white focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Program Inputs (stdin — one line per input() call)
            </label>
            <textarea
              rows={2}
              value={inputsText}
              onChange={(e) => setInputsText(e.target.value)}
              placeholder="Enter input values here, one per line..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-4 text-slate-100 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs font-semibold text-slate-400">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>Console Output</span>
          </div>
          <pre className="mt-3 flex-1 whitespace-pre-wrap font-mono text-xs leading-relaxed text-emerald-300">
            {output}
          </pre>
          {error && (
            <div className="mt-3 rounded-xl border border-rose-700/60 bg-rose-950/60 p-3 font-mono text-xs text-rose-200">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
