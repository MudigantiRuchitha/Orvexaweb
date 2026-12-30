import React, { useState } from 'react';
import { Bot, Send, Trash2 } from 'lucide-react';
import { SimulationBanner } from '../../components/SimulationBanner';
import { useApp } from '../../context/AppContext';

type TopicKey =
  | 'computer'
  | 'ai'
  | 'python'
  | 'safety'
  | 'algorithms'
  | 'data'
  | 'ml';

interface KbEntry {
  topic: TopicKey;
  label: string;
  labelTe: string;
  suggested: string[];
  answerEn: string;
  answerTe: string;
}

const KB: KbEntry[] = [
  {
    topic: 'computer',
    label: 'Computer Fundamentals',
    labelTe: 'కంప్యూటర్ బేసిక్స్',
    suggested: ['What is the difference between hardware and software?'],
    answerEn:
      'Hardware refers to physical parts you can touch (CPU, keyboard, monitor), while software refers to programs and operating systems that give instructions to the hardware.',
    answerTe:
      'హార్డ్‌వేర్ అంటే మనం తాకగలిగే భౌతిక భాగాలు (CPU, కీబోర్డ్, మానిటర్). సాఫ్ట్‌వేర్ అంటే హార్డ్‌వేర్‌కు సూచనలు ఇచ్చే ప్రోగ్రామ్‌లు.',
  },
  {
    topic: 'ai',
    label: 'Artificial Intelligence',
    labelTe: 'కృత్రిమ మేధస్సు (AI)',
    suggested: ['Where do we see AI in everyday life?'],
    answerEn:
      'Artificial Intelligence appears in voice assistants, map route suggestions, spell-checkers, and recommendation systems. AI finds patterns in data, but it still requires human verification.',
    answerTe:
      'వాయిస్ అసిస్టెంట్లు, మ్యాప్ రూట్లు, స్పెల్-చెకర్లలో AI కనిపిస్తుంది. AI డేటాలో నమూనాలను గుర్తిస్తుంది, కానీ మానవ పరిశీలన అవసరం.',
  },
  {
    topic: 'python',
    label: 'Python Programming',
    labelTe: 'పైథాన్ ప్రోగ్రామింగ్',
    suggested: ['How do variables and loops work in Python?'],
    answerEn:
      'In Python, variables store values (e.g., score = 90). Loops like "for i in range(5):" repeat a block of code cleanly without rewriting it.',
    answerTe:
      'పైథాన్‌లో వేరియబుల్స్ విలువలను నిల్వ చేస్తాయి (ఉదా: score = 90). "for" మరియు "while" లూప్‌లు కోడ్‌ను తిరిగి అమలు చేయడానికి ఉపయోగపడతాయి.',
  },
  {
    topic: 'safety',
    label: 'Digital Safety',
    labelTe: 'డిజిటల్ భద్రత',
    suggested: ['What are the golden rules for student online safety?'],
    answerEn:
      'Never share personal details (phone number, address, passwords) with AI tools or strangers. Always verify surprising online claims with textbooks or teachers.',
    answerTe:
      'వ్యక్తిగత వివరాలు (ఫోన్ నంబర్, చిరునామా, పాస్‌వర్డ్‌లు) AI టూల్స్‌తో పంచుకోవద్దు. ఆన్‌లైన్ సమాచారాన్ని ఎల్లప్పుడూ పాఠ్యపుస్తకాలతో సరిచూసుకోండి.',
  },
  {
    topic: 'algorithms',
    label: 'Algorithms',
    labelTe: 'అల్గారిథమ్స్',
    suggested: ['What is an algorithm in simple words?'],
    answerEn:
      'An algorithm is a clear, step-by-step set of instructions to solve a problem — just like a recipe or a flowchart with decision branches.',
    answerTe:
      'అల్గారిథమ్ అంటే ఒక సమస్యను పరిష్కరించడానికి స్పష్టమైన దశలవారీ సూచనల సమితి.',
  },
  {
    topic: 'data',
    label: 'Data Visualization',
    labelTe: 'డేటా విజువలైజేషన్',
    suggested: ['When should we use a Bar Chart vs a Line Chart?'],
    answerEn:
      'Use Bar Charts to compare categories (like subject marks) and Line Charts to track changes over time (like weekly attendance).',
    answerTe:
      'సబ్జెక్టుల మార్కుల వంటి వర్గాలను పోల్చడానికి బార్ చార్ట్‌ను, కాలక్రమేణా మార్పులను చూపించడానికి లైన్ చార్ట్‌ను ఉపయోగిస్తాము.',
  },
  {
    topic: 'ml',
    label: 'Machine Learning Basics',
    labelTe: 'మెషిన్ లెర్నింగ్',
    suggested: ['How does a Machine Learning classifier learn?'],
    answerEn:
      'In supervised learning, we show the model many labeled examples (like Circles, Squares, Triangles). It adjusts internal weights to predict categories on new images with confidence scores.',
    answerTe:
      'సూపర్వైజ్డ్ లెర్నింగ్‌లో మోడల్‌కు లేబుల్ చేసిన ఉదాహరణలను చూపిస్తాము. కొత్త చిత్రాలను అంచనా వేయడానికి అది నమూనాలను నేర్చుకుంటుంది.',
  },
];

interface ChatMsg {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

export default function EducationalAiAssistant() {
  const { language } = useApp();
  const [selectedTopic, setSelectedTopic] = useState<TopicKey>('ai');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init',
      sender: 'bot',
      text:
        language === 'te'
          ? 'నమస్కారం! నేను Orvexa విద్యా AI అసిస్టెంట్ నమూనాను. కింది అంశాలలో ఒకదాన్ని ఎంచుకోండి లేదా ప్రశ్న అడగండి.'
          : 'Hello! I am the Orvexa Educational AI Assistant prototype (local knowledge base). Select a topic or ask a syllabus question.',
    },
  ]);

  const replyForQuery = (query: string, topicHint: TopicKey) => {
    const q = query.toLowerCase();
    const matched =
      KB.find(
        (k) =>
          q.includes(k.topic) ||
          q.includes(k.label.toLowerCase().split(' ')[0]) ||
          (k.topic === 'safety' && (q.includes('safe') || q.includes('password'))) ||
          (k.topic === 'ml' && (q.includes('machine') || q.includes('classifier'))) ||
          (k.topic === 'data' && (q.includes('chart') || q.includes('graph')))
      ) ?? KB.find((k) => k.topic === topicHint)!;

    return language === 'te' ? matched.answerTe : matched.answerEn;
  };

  const sendMessage = (textToSend?: string) => {
    const txt = (textToSend ?? input).trim();
    if (!txt) return;
    const answer = replyForQuery(txt, selectedTopic);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: txt },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: answer },
    ]);
    if (!textToSend) setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const activeKb = KB.find((k) => k.topic === selectedTopic) ?? KB[0];

  return (
    <div className="space-y-5">
      <SimulationBanner
        label="Local Knowledge-Base Prototype"
        message="This assistant is an educational prototype powered by a local syllabus knowledge base. It is not connected to an external generative AI model, and is structured for future secure API integration."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Topic Sidebar */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
            Syllabus Topics (7)
          </h3>
          <div className="space-y-1.5">
            {KB.map((k) => (
              <button
                key={k.topic}
                type="button"
                onClick={() => setSelectedTopic(k.topic)}
                className={`w-full rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  selectedTopic === k.topic
                    ? 'bg-electric-600 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {language === 'te' ? k.labelTe : k.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-electric-600" />
              <span className="font-display text-sm font-bold">
                Orvexa Educational Assistant ({language === 'te' ? 'తెలుగు' : 'English'})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMessages([])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>

          <div className="my-4 h-72 space-y-3 overflow-y-auto pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-electric-600 text-white'
                      : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-3 flex flex-wrap gap-2">
            {activeKb.suggested.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => sendMessage(sq)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-electric-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
              >
                Ask: {sq}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about Python, AI, Algorithms, or Safety..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
            >
              <Send className="h-4 w-4" /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
