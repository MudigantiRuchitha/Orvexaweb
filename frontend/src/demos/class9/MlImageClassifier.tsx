import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import { BrainCircuit, Play, ShieldCheck, Upload } from 'lucide-react';

type ShapeLabel = 'Circle' | 'Square' | 'Triangle';
const LABELS: ShapeLabel[] = ['Circle', 'Square', 'Triangle'];
const IMG_SIZE = 28;

function drawShapeToCanvas(
  shape: ShapeLabel,
  size = IMG_SIZE,
  jitterX = 0,
  jitterY = 0,
  scale = 1
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = Math.max(2, Math.round(size * 0.08));

  const cx = size / 2 + jitterX;
  const cy = size / 2 + jitterY;
  const r = size * 0.3 * scale;

  if (shape === 'Circle') {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === 'Square') {
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.1);
    ctx.lineTo(cx + r * 1.05, cy + r * 0.95);
    ctx.lineTo(cx - r * 1.05, cy + r * 0.95);
    ctx.closePath();
    ctx.fill();
  }
  return canvas;
}

function canvasToNormalizedArray(canvas: HTMLCanvasElement): Float32Array {
  const tmp = document.createElement('canvas');
  tmp.width = IMG_SIZE;
  tmp.height = IMG_SIZE;
  const ctx = tmp.getContext('2d')!;
  ctx.drawImage(canvas, 0, 0, IMG_SIZE, IMG_SIZE);
  const { data } = ctx.getImageData(0, 0, IMG_SIZE, IMG_SIZE);
  const arr = new Float32Array(IMG_SIZE * IMG_SIZE);
  for (let i = 0; i < arr.length; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    arr[i] = (r + g + b) / (3 * 255);
  }
  return arr;
}

export default function MlImageClassifier() {
  const modelRef = useRef<tf.LayersModel | null>(null);
  const [trained, setTrained] = useState(false);
  const [training, setTraining] = useState(false);
  const [epochLog, setEpochLog] = useState<string>('Model not trained yet. Click "Train TensorFlow.js Model" to begin.');
  const [selectedTestUrl, setSelectedTestUrl] = useState<string>('');
  const [predictions, setPredictions] = useState<{ label: ShapeLabel; confidence: number }[] | null>(null);

  const samplePreviews = useMemo(
    () =>
      LABELS.map((label) => ({
        label,
        url: drawShapeToCanvas(label, 84, 0, 0, 1).toDataURL(),
      })),
    []
  );

  const testSamples = useMemo(
    () => [
      { name: 'Test Circle', url: drawShapeToCanvas('Circle', 84, 2, -2, 0.9).toDataURL() },
      { name: 'Test Square', url: drawShapeToCanvas('Square', 84, -2, 2, 0.95).toDataURL() },
      { name: 'Test Triangle', url: drawShapeToCanvas('Triangle', 84, 1, 1, 0.92).toDataURL() },
    ],
    []
  );

  useEffect(() => {
    setSelectedTestUrl(testSamples[0].url);
    return () => {
      modelRef.current?.dispose();
    };
  }, [testSamples]);

  const trainModel = async () => {
    if (training) return;
    setTraining(true);
    setPredictions(null);
    setEpochLog('Generating labeled 28×28 training tensors...');

    const samplesPerClass = 20;
    const xsList: Float32Array[] = [];
    const ysList: number[] = [];

    LABELS.forEach((label, classIdx) => {
      for (let i = 0; i < samplesPerClass; i++) {
        const jx = ((i % 5) - 2) * 0.8;
        const jy = (Math.floor(i / 5) - 1.5) * 0.8;
        const sc = 0.85 + (i % 4) * 0.08;
        const canvas = drawShapeToCanvas(label, IMG_SIZE, jx, jy, sc);
        xsList.push(canvasToNormalizedArray(canvas));
        ysList.push(classIdx);
      }
    });

    const totalSamples = xsList.length;
    const flatX = new Float32Array(totalSamples * IMG_SIZE * IMG_SIZE);
    xsList.forEach((arr, idx) => flatX.set(arr, idx * IMG_SIZE * IMG_SIZE));

    const xs = tf.tensor4d(flatX, [totalSamples, IMG_SIZE, IMG_SIZE, 1]);
    const ys = tf.oneHot(tf.tensor1d(ysList, 'int32'), LABELS.length);

    modelRef.current?.dispose();
    const model = tf.sequential();
    model.add(tf.layers.conv2d({ inputShape: [IMG_SIZE, IMG_SIZE, 1], kernelSize: 3, filters: 8, activation: 'relu' }));
    model.add(tf.layers.maxPooling2d({ poolSize: 2 }));
    model.add(tf.layers.flatten());
    model.add(tf.layers.dense({ units: 16, activation: 'relu' }));
    model.add(tf.layers.dense({ units: LABELS.length, activation: 'softmax' }));

    model.compile({
      optimizer: tf.train.adam(0.01),
      loss: 'categoricalCrossentropy',
      metrics: ['accuracy'],
    });

    await model.fit(xs, ys, {
      epochs: 12,
      shuffle: true,
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          const loss = logs?.loss?.toFixed(3) ?? '-';
          const acc = logs?.acc !== undefined ? `${(logs.acc * 100).toFixed(1)}%` : '-';
          setEpochLog(`Epoch ${epoch + 1}/12 • Loss: ${loss} • Training Accuracy: ${acc}`);
        },
      },
    });

    xs.dispose();
    ys.dispose();
    modelRef.current = model;
    setTrained(true);
    setTraining(false);
  };

  const classifyUrl = async (url: string) => {
    setSelectedTestUrl(url);
    if (!modelRef.current) return;

    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = IMG_SIZE;
      c.height = IMG_SIZE;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, IMG_SIZE, IMG_SIZE);
      const arr = canvasToNormalizedArray(c);

      const probs = tf.tidy(() => {
        const input = tf.tensor4d(arr, [1, IMG_SIZE, IMG_SIZE, 1]);
        const out = modelRef.current!.predict(input) as tf.Tensor;
        return Array.from(out.dataSync());
      });

      const result = LABELS.map((label, i) => ({
        label,
        confidence: Number((probs[i] * 100).toFixed(1)),
      })).sort((a, b) => b.confidence - a.confidence);

      setPredictions(result);
    };
    img.src = url;
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result ?? '');
      classifyUrl(url);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          <strong>100% Local Browser ML (TensorFlow.js):</strong> Training and image classification run completely inside your browser. No student images are uploaded to any external server.
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Step 1 & 2: Training Data & Model Training */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold">1. Training Dataset Preview (60 Labeled Samples)</h3>
          <div className="grid grid-cols-3 gap-3">
            {samplePreviews.map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                <img src={s.url} alt={s.label} className="mx-auto h-16 w-16 rounded-lg" />
                <p className="mt-2 text-xs font-bold">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <h3 className="font-display text-base font-bold">2. Train Neural Network in Browser</h3>
            <button
              type="button"
              onClick={trainModel}
              disabled={training}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500 disabled:opacity-50"
            >
              <BrainCircuit className="h-4 w-4" />
              {training ? 'Training CNN Model...' : trained ? 'Re-Train TensorFlow.js Model' : 'Train TensorFlow.js Model'}
            </button>
            <p className="rounded-xl bg-slate-100 p-3 font-mono text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              {epochLog}
            </p>
          </div>
        </div>

        {/* Step 3: Classification & Confidence */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold">3. Test & Classify Image</h3>

          <div className="flex flex-wrap items-center gap-2">
            {testSamples.map((ts) => (
              <button
                key={ts.name}
                type="button"
                onClick={() => classifyUrl(ts.url)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  selectedTestUrl === ts.url
                    ? 'border-electric-600 bg-blue-50 text-electric-700 dark:bg-blue-950 dark:text-blue-200'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {ts.name}
              </button>
            ))}
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700">
              <Upload className="h-3.5 w-3.5" /> Upload Local Image
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>

          <div className="flex items-center gap-5">
            {selectedTestUrl && (
              <img
                src={selectedTestUrl}
                alt="Selected test input"
                className="h-24 w-24 rounded-xl border border-slate-300 object-contain bg-black"
              />
            )}
            <button
              type="button"
              disabled={!trained}
              onClick={() => classifyUrl(selectedTestUrl)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
            >
              <Play className="h-4 w-4" /> Run Prediction
            </button>
          </div>

          {!trained && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Train the TensorFlow.js model first (Step 2) to see real model predictions.
            </p>
          )}

          {predictions && (
            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Predicted Category: <span className="text-electric-600">{predictions[0].label}</span> ({predictions[0].confidence}%)
              </p>
              {predictions.map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between text-xs font-medium">
                    <span>{p.label}</span>
                    <span className="font-mono">{p.confidence}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className="h-full bg-electric-600" style={{ width: `${p.confidence}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Educational Explanation & Limitations */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm dark:border-slate-800 dark:bg-slate-900">
          <h4 className="font-display font-bold text-slate-900 dark:text-white">
            How Training & Prediction Work
          </h4>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            The Conv2D neural network scans 28×28 pixel grids to detect edges and corners across 60 labeled Circle, Square, and Triangle examples, adjusting weights over 12 epochs to minimize classification loss.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm dark:border-slate-800 dark:bg-slate-900">
          <h4 className="font-display font-bold text-slate-900 dark:text-white">
            Model Limitations & Teachable Machine
          </h4>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Because this lightweight model is trained only on white-on-black geometric shapes, real-world photos with cluttered backgrounds will produce lower accuracy. In Class 9 labs, prepared Google Teachable Machine models can also be loaded locally.
          </p>
        </div>
      </div>
    </div>
  );
}
