import { useEffect, useRef, useState } from 'react';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { Play, RotateCcw, Square } from 'lucide-react';

interface SpriteState {
  x: number; // -150 to 150
  y: number; // -110 to 110
  angle: number; // degrees, 0 = right
  speech: string;
  trail: { x: number; y: number }[];
}

const INITIAL_SPRITE: SpriteState = {
  x: 0,
  y: 0,
  angle: 0,
  speech: '',
  trail: [{ x: 0, y: 0 }],
};

let blocksRegistered = false;

function registerOrvexaBlocks() {
  if (blocksRegistered) return;
  blocksRegistered = true;

  Blockly.Blocks['orvexa_when_run'] = {
    init() {
      this.appendDummyInput().appendField('When ▶ Run clicked');
      this.setNextStatement(true, null);
      this.setColour(45);
      this.setTooltip('Starts the program when Run is clicked');
    },
  };

  Blockly.Blocks['orvexa_move'] = {
    init() {
      this.appendDummyInput()
        .appendField('Move forward')
        .appendField(new Blockly.FieldNumber(40, -150, 150, 5), 'STEPS')
        .appendField('steps');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(215);
    },
  };

  Blockly.Blocks['orvexa_turn'] = {
    init() {
      this.appendDummyInput()
        .appendField('Turn')
        .appendField(
          new Blockly.FieldDropdown([
            ['right ↻', 'RIGHT'],
            ['left ↺', 'LEFT'],
          ]),
          'DIR'
        )
        .appendField(new Blockly.FieldNumber(90, 0, 360, 15), 'DEG')
        .appendField('degrees');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(215);
    },
  };

  Blockly.Blocks['orvexa_say'] = {
    init() {
      this.appendDummyInput()
        .appendField('Say')
        .appendField(new Blockly.FieldTextInput('Hello Orvexa!'), 'TEXT');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(270);
    },
  };

  Blockly.Blocks['orvexa_wait'] = {
    init() {
      this.appendDummyInput()
        .appendField('Wait')
        .appendField(new Blockly.FieldNumber(0.5, 0.1, 5, 0.1), 'SEC')
        .appendField('seconds');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(45);
    },
  };

  Blockly.Blocks['orvexa_repeat'] = {
    init() {
      this.appendDummyInput()
        .appendField('Repeat')
        .appendField(new Blockly.FieldNumber(4, 1, 20, 1), 'TIMES')
        .appendField('times');
      this.appendStatementInput('DO').setCheck(null).appendField('do');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(120);
    },
  };

  Blockly.Blocks['orvexa_if_edge'] = {
    init() {
      this.appendDummyInput().appendField('If near stage edge');
      this.appendStatementInput('DO').setCheck(null).appendField('then');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(190);
    },
  };

  javascriptGenerator.forBlock['orvexa_when_run'] = () => '';

  javascriptGenerator.forBlock['orvexa_move'] = (block) => {
    const steps = Number(block.getFieldValue('STEPS')) || 0;
    return `await api.move(${steps});\n`;
  };

  javascriptGenerator.forBlock['orvexa_turn'] = (block) => {
    const dir = block.getFieldValue('DIR');
    const deg = Number(block.getFieldValue('DEG')) || 0;
    const signed = dir === 'LEFT' ? -deg : deg;
    return `await api.turn(${signed});\n`;
  };

  javascriptGenerator.forBlock['orvexa_say'] = (block) => {
    const text = JSON.stringify(String(block.getFieldValue('TEXT') ?? ''));
    return `await api.say(${text});\n`;
  };

  javascriptGenerator.forBlock['orvexa_wait'] = (block) => {
    const sec = Number(block.getFieldValue('SEC')) || 0.3;
    return `await api.wait(${sec});\n`;
  };

  javascriptGenerator.forBlock['orvexa_repeat'] = (block, generator) => {
    const times = Math.min(25, Math.max(1, Number(block.getFieldValue('TIMES')) || 1));
    const branch = generator.statementToCode(block, 'DO');
    return `for (let i = 0; i < ${times}; i++) {\n${branch}}\n`;
  };

  javascriptGenerator.forBlock['orvexa_if_edge'] = (block, generator) => {
    const branch = generator.statementToCode(block, 'DO');
    return `if (api.isNearEdge()) {\n${branch}}\n`;
  };
}

const TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Events',
      colour: '45',
      contents: [
        { kind: 'block', type: 'orvexa_when_run' },
        { kind: 'block', type: 'orvexa_wait' },
      ],
    },
    {
      kind: 'category',
      name: 'Movement',
      colour: '215',
      contents: [
        { kind: 'block', type: 'orvexa_move' },
        { kind: 'block', type: 'orvexa_turn' },
      ],
    },
    {
      kind: 'category',
      name: 'Looks & Speech',
      colour: '270',
      contents: [{ kind: 'block', type: 'orvexa_say' }],
    },
    {
      kind: 'category',
      name: 'Loops & Conditions',
      colour: '120',
      contents: [
        { kind: 'block', type: 'orvexa_repeat' },
        { kind: 'block', type: 'orvexa_if_edge' },
      ],
    },
  ],
};

const STARTER_XML = `<xml xmlns="https://developers.google.com/blockly/xml">
  <block type="orvexa_when_run" x="24" y="24">
    <next>
      <block type="orvexa_say">
        <field name="TEXT">Drawing a square!</field>
        <next>
          <block type="orvexa_repeat">
            <field name="TIMES">4</field>
            <statement name="DO">
              <block type="orvexa_move">
                <field name="STEPS">60</field>
                <next>
                  <block type="orvexa_turn">
                    <field name="DIR">RIGHT</field>
                    <field name="DEG">90</field>
                    <next>
                      <block type="orvexa_wait">
                        <field name="SEC">0.3</field>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>`;

export default function BlockCodingPlayground() {
  const blocklyDivRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const abortRef = useRef<{ aborted: boolean }>({ aborted: false });

  const [sprite, setSprite] = useState<SpriteState>(INITIAL_SPRITE);
  const spriteRef = useRef<SpriteState>(INITIAL_SPRITE);
  const [running, setRunning] = useState(false);
  const [stepCount, setStepCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState('Ready — drag blocks and click Run.');

  useEffect(() => {
    registerOrvexaBlocks();
    if (!blocklyDivRef.current) return;

    const ws = Blockly.inject(blocklyDivRef.current, {
      toolbox: TOOLBOX,
      grid: { spacing: 20, length: 3, colour: '#cbd5e1', snap: true },
      trashcan: true,
      zoom: { controls: true, wheel: false, startScale: 0.95 },
    });

    const xml = Blockly.utils.xml.textToDom(STARTER_XML);
    Blockly.Xml.domToWorkspace(xml, ws);
    workspaceRef.current = ws;

    return () => {
      abortRef.current.aborted = true;
      ws.dispose();
      workspaceRef.current = null;
    };
  }, []);

  const resetStage = () => {
    abortRef.current.aborted = true;
    setRunning(false);
    spriteRef.current = { ...INITIAL_SPRITE, trail: [{ x: 0, y: 0 }] };
    setSprite(spriteRef.current);
    setStepCount(0);
    setStatusMsg('Stage reset.');
  };

  const stopProgram = () => {
    abortRef.current.aborted = true;
    setRunning(false);
    setStatusMsg('Execution stopped.');
  };

  const runProgram = async () => {
    if (!workspaceRef.current || running) return;
    resetStage();
    const token = { aborted: false };
    abortRef.current = token;
    setRunning(true);
    setStatusMsg('Running blocks...');

    const code = javascriptGenerator.workspaceToCode(workspaceRef.current);
    let steps = 0;
    const MAX_STEPS = 200;

    const guard = () => {
      if (token.aborted) throw new Error('STOPPED');
      steps += 1;
      setStepCount(steps);
      if (steps > MAX_STEPS) throw new Error('LOOP_LIMIT');
    };

    const sleep = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          if (token.aborted) reject(new Error('STOPPED'));
          else resolve();
        }, ms);
      });

    const api = {
      async move(dist: number) {
        guard();
        const rad = (spriteRef.current.angle * Math.PI) / 180;
        const nx = Math.max(-145, Math.min(145, spriteRef.current.x + Math.cos(rad) * dist));
        const ny = Math.max(-105, Math.min(105, spriteRef.current.y + Math.sin(rad) * dist));
        const next: SpriteState = {
          ...spriteRef.current,
          x: Math.round(nx),
          y: Math.round(ny),
          trail: [...spriteRef.current.trail, { x: Math.round(nx), y: Math.round(ny) }],
        };
        spriteRef.current = next;
        setSprite(next);
        await sleep(220);
      },
      async turn(deg: number) {
        guard();
        const next: SpriteState = {
          ...spriteRef.current,
          angle: (spriteRef.current.angle + deg + 360) % 360,
        };
        spriteRef.current = next;
        setSprite(next);
        await sleep(180);
      },
      async say(text: string) {
        guard();
        const next: SpriteState = { ...spriteRef.current, speech: text };
        spriteRef.current = next;
        setSprite(next);
        await sleep(300);
      },
      async wait(sec: number) {
        guard();
        await sleep(Math.min(5000, Math.max(50, sec * 1000)));
      },
      isNearEdge() {
        const { x, y } = spriteRef.current;
        return Math.abs(x) > 115 || Math.abs(y) > 85;
      },
    };

    try {
      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      const fn = new AsyncFunction('api', code);
      await fn(api);
      if (!token.aborted) {
        setStatusMsg(`Completed in ${steps} block steps.`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'LOOP_LIMIT') {
        setStatusMsg(`Stopped at safe limit (${MAX_STEPS} steps).`);
      } else if (msg !== 'STOPPED') {
        setStatusMsg('Error running block program.');
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Blockly Workspace */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Blockly Visual Workspace
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={runProgram}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Run
            </button>
            <button
              type="button"
              onClick={stopProgram}
              disabled={!running}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-40"
            >
              <Square className="h-3.5 w-3.5 fill-current" /> Stop
            </button>
            <button
              type="button"
              onClick={resetStage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div
          ref={blocklyDivRef}
          className="h-[460px] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
        />
      </div>

      {/* Animated Character Stage */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Character Stage
            </h3>
            <span className="font-mono text-xs text-slate-500">
              x: {sprite.x}, y: {sprite.y}, dir: {sprite.angle}°
            </span>
          </div>

          <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-navy-950">
            <svg viewBox="-160 -120 320 240" className="h-full w-full">
              {/* Grid lines */}
              <line x1="-160" y1="0" x2="160" y2="0" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />
              <line x1="0" y1="-120" x2="0" y2="120" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />

              {/* Path trail */}
              {sprite.trail.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={sprite.trail.map((p) => `${p.x},${p.y}`).join(' ')}
                />
              )}

              {/* Character Bot */}
              <g transform={`translate(${sprite.x}, ${sprite.y}) rotate(${sprite.angle})`}>
                <circle r="14" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
                <polygon points="10,0 -4,-6 -4,6" fill="#fbbf24" />
              </g>
            </svg>

            {sprite.speech && (
              <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-xl border border-violet-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-900 shadow-md">
                {sprite.speech}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-100 p-3.5 text-xs dark:bg-slate-950">
          <div className="flex items-center justify-between font-semibold text-slate-700 dark:text-slate-300">
            <span>Status: {statusMsg}</span>
            <span className="font-mono">Steps: {stepCount}/200</span>
          </div>
        </div>
      </div>
    </div>
  );
}
