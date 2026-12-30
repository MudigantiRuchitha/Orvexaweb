import type { ProjectMeta } from '../types';

export const PROJECTS: ProjectMeta[] = [
  // Class 7
  {
    id: 'digital-poster-maker',
    number: 1,
    slug: 'digital-poster-maker',
    title: 'Digital Poster Maker',
    titleTe: 'డిజిటల్ పోస్టర్ మేకర్',
    classLevel: 7,
    difficulty: 'Beginner',
    category: 'Design',
    shortDescription:
      'Design classroom & self-introduction posters with templates, custom text, colours, shapes, icons, drag/resize and PNG export.',
    shortDescriptionTe:
      'టెంప్లేట్లు, కస్టమ్ టెక్స్ట్, రంగులు, ఆకారాలు, ఐకాన్లు మరియు PNG డౌన్‌లోడ్‌తో క్లాస్‌రూమ్ పోస్టర్‌లను రూపొందించండి.',
    technologies: ['HTML5 Canvas', 'React', 'SVG Icons', 'PNG Export'],
    learningObjectives: [
      'Practice layout, typography, and visual hierarchy',
      'Use digital design tools for classroom communication',
      'Export finished digital work as a high-resolution PNG',
    ],
  },
  {
    id: 'ai-awareness-poster',
    number: 2,
    slug: 'ai-awareness-poster',
    title: 'AI Educational Awareness Poster',
    titleTe: 'AI విద్యా అవగాహన పోస్టర్',
    classLevel: 7,
    difficulty: 'Beginner',
    category: 'AI Literacy',
    shortDescription:
      'Create awareness posters on environmental protection, water conservation, cyber safety & road safety with guided simulated AI suggestions.',
    shortDescriptionTe:
      'పర్యావరణ పరిరక్షణ, నీటి సంరక్షణ, సైబర్ భద్రత మరియు రోడ్డు భద్రతపై AI సూచనలతో అవగాహన పోస్టర్‌లు రూపొందించండి.',
    technologies: ['Simulated AI Suggestions', 'HTML5 Canvas', 'PNG Export'],
    learningObjectives: [
      'Draft clear educational slogans and awareness points',
      'Review and customize simulated AI design suggestions',
      'Understand responsible messaging for school campaigns',
    ],
    isSimulation: true,
    simulationLabel: 'Curated Offline Educational Simulation',
  },
  {
    id: 'block-coding-playground',
    number: 3,
    slug: 'block-coding-playground',
    title: 'Block Coding Playground',
    titleTe: 'బ్లాక్ కోడింగ్ ప్లేగ్రౌండ్',
    classLevel: 7,
    difficulty: 'Beginner',
    category: 'Block Coding',
    shortDescription:
      'Drag-and-drop Blockly workspace driving a live animated character stage with movement, rotation, loops, events, conditions, wait & speech.',
    shortDescriptionTe:
      'మూవ్‌మెంట్, రొటేషన్, లూప్‌లు, ఈవెంట్‌లు, కండిషన్లు మరియు స్పీచ్ బబుల్స్‌తో లైవ్ బ్లాక్ కోడింగ్ స్టేజ్.',
    technologies: ['Google Blockly', 'Safe Loop Sandbox', 'Interactive Stage'],
    learningObjectives: [
      'Understand sequences, events, loops, and conditional logic',
      'Debug step-by-step visual programs safely',
      'Build interactive animations and stories',
    ],
  },
  {
    id: 'interactive-quiz-game',
    number: 4,
    slug: 'interactive-quiz-game',
    title: 'Interactive Quiz Game',
    titleTe: 'ఇంటరాక్టివ్ క్విజ్ గేమ్',
    classLevel: 7,
    difficulty: 'Beginner',
    category: 'Quiz',
    shortDescription:
      'Play educational MCQs on computer fundamentals, basic AI & internet safety with explanations, progress tracking and a custom quiz builder.',
    shortDescriptionTe:
      'కంప్యూటర్ బేసిక్స్, ప్రాథమిక AI మరియు ఇంటర్నెట్ భద్రతపై వివరణలతో కూడిన క్విజ్ గేమ్ మరియు కస్టమ్ క్విజ్ బిల్డర్.',
    technologies: ['React State', 'LocalStorage', 'Custom Quiz Builder'],
    learningObjectives: [
      'Reinforce computer fundamentals and digital safety concepts',
      'Learn from instant answer explanations',
      'Create and test your own classroom quiz questions',
    ],
  },

  // Class 8
  {
    id: 'ai-presentation-builder',
    number: 5,
    slug: 'ai-presentation-builder',
    title: 'AI Presentation Builder',
    titleTe: 'AI ప్రెజెంటేషన్ బిల్డర్',
    classLevel: 8,
    difficulty: 'Intermediate',
    category: 'AI Literacy',
    shortDescription:
      'Generate curated school-topic slide outlines, edit/reorder slides, apply themes, present fullscreen, verify facts & export PPTX or PDF.',
    shortDescriptionTe:
      'పాఠశాల అంశాలపై స్లైడ్‌లను రూపొందించి, ఎడిట్ చేసి, ఫ్యాక్ట్-చెక్ చేసి PPTX లేదా PDF గా ఎక్స్‌పోర్ట్ చేయండి.',
    technologies: ['PptxGenJS', 'jsPDF', 'Fact-Verification Checklist'],
    learningObjectives: [
      'Structure clear, readable educational presentations',
      'Apply a mandatory fact-verification checklist to AI outlines',
      'Export presentations to standard PPTX and PDF formats',
    ],
    isSimulation: true,
    simulationLabel: 'Curated Offline Outline Generator',
  },
  {
    id: 'digital-awareness-campaign',
    number: 6,
    slug: 'digital-awareness-campaign',
    title: 'Digital Awareness Campaign Designer',
    titleTe: 'డిజిటల్ అవగాహన ప్రచార డిజైనర్',
    classLevel: 8,
    difficulty: 'Intermediate',
    category: 'Design',
    shortDescription:
      'Design structured digital awareness campaigns with topic selection, headlines, slogans, templates, colour palettes, graphics & PNG export.',
    shortDescriptionTe:
      'హెడ్‌లైన్‌లు, నినాదాలు, టెంప్లేట్లు మరియు గ్రాఫిక్స్‌తో డిజిటల్ అవగాహన ప్రచార పోస్టర్‌లను రూపొందించండి.',
    technologies: ['HTML5 Canvas', 'Campaign Templates', 'PNG Export'],
    learningObjectives: [
      'Communicate digital ethics and safety messages effectively',
      'Customize colour contrast and campaign visual templates',
      'Produce shareable school awareness materials',
    ],
  },
  {
    id: 'prompt-engineering-lab',
    number: 7,
    slug: 'prompt-engineering-lab',
    title: 'Prompt Engineering Lab',
    titleTe: 'ప్రాంప్ట్ ఇంజనీరింగ్ ల్యాబ్',
    classLevel: 8,
    difficulty: 'Intermediate',
    category: 'AI Literacy',
    shortDescription:
      'Build structured prompts with Role, Context, Instructions, Constraints & Format, view rule-based quality scores and before/after comparisons.',
    shortDescriptionTe:
      'రోల్, సందర్భం, సూచనలు మరియు పరిమితులతో మెరుగైన ప్రాంప్ట్‌లను రాసి నాణ్యత స్కోర్‌ను పరిశీలించండి.',
    technologies: ['Rule-Based Scorer', 'Guided Templates', 'Before/After Diff'],
    learningObjectives: [
      'Distinguish vague prompts from well-structured prompts',
      'Specify AI role, context, constraints, and output format',
      'Iteratively refine prompts for clearer educational results',
    ],
    isSimulation: true,
    simulationLabel: 'Rule-Based Educational Simulation',
  },
  {
    id: 'python-playground',
    number: 8,
    slug: 'python-playground',
    title: 'Python Playground',
    titleTe: 'పైథాన్ ప్లేగ్రౌండ్',
    classLevel: 8,
    difficulty: 'Intermediate',
    category: 'Python',
    shortDescription:
      'Real browser-based Python execution via Pyodide in a Web Worker with syntax highlighting, user input, timeout guard & 6 working examples.',
    shortDescriptionTe:
      'బ్రౌజర్‌లోనే నిజమైన పైథాన్ కోడ్‌ను అమలు చేయండి — సింటాక్స్ హైలైటింగ్, ఇన్‌పుట్ మరియు 6 ఉదాహరణలతో.',
    technologies: ['Pyodide (WebAssembly)', 'Web Worker', 'Timeout Sandbox'],
    learningObjectives: [
      'Write and execute genuine Python 3 code in the browser',
      'Practice variables, data types, arithmetic, and user input()',
      'Build a working calculator and Python quiz application',
    ],
  },

  // Class 9
  {
    id: 'student-marks-calculator',
    number: 9,
    slug: 'student-marks-calculator',
    title: 'Student Marks Calculator',
    titleTe: 'స్టూడెంట్ మార్క్స్ క్యాలిక్యులేటర్',
    classLevel: 9,
    difficulty: 'Applied',
    category: 'Python',
    shortDescription:
      'Add/remove subjects, compute totals, percentage, illustrative grades & pass/fail rules, view Recharts visuals, export report & inspect Python code.',
    shortDescriptionTe:
      'సబ్జెక్టుల మార్కులు నమోదు చేసి మొత్తం, శాతం, గ్రేడ్‌లు, చార్ట్‌లు మరియు సంబంధిత పైథాన్ కోడ్‌ను చూడండి.',
    technologies: ['Recharts', 'Python Code Sync', 'Report Download'],
    learningObjectives: [
      'Apply conditional logic and percentage formulas to marks data',
      'Visualize subject-wise scores with bar charts',
      'Connect UI logic directly to equivalent Python code',
    ],
  },
  {
    id: 'automated-quiz-app',
    number: 10,
    slug: 'automated-quiz-app',
    title: 'Automated Quiz Application',
    titleTe: 'ఆటోమేటెడ్ క్విజ్ అప్లికేషన్',
    classLevel: 9,
    difficulty: 'Applied',
    category: 'Quiz',
    shortDescription:
      'Topic & difficulty selection, randomized questions, countdown timer, question navigator, analytics dashboard, local history & quiz creator.',
    shortDescriptionTe:
      'టాపిక్, కఠినత్వం, టైమర్, విశ్లేషణ డాష్‌బోర్డ్ మరియు లోకల్ హిస్టరీతో అధునాతన క్విజ్ అప్లికేషన్.',
    technologies: ['Timer Engine', 'Recharts Analytics', 'LocalStorage History'],
    learningObjectives: [
      'Design automated assessment workflows with timers and randomization',
      'Analyze topic-wise accuracy and time spent',
      'Store and review local attempt history responsibly',
    ],
  },
  {
    id: 'data-visualization-dashboard',
    number: 11,
    slug: 'data-visualization-dashboard',
    title: 'Data Visualization Dashboard',
    titleTe: 'డేటా విజువలైజేషన్ డాష్‌బోర్డ్',
    classLevel: 9,
    difficulty: 'Applied',
    category: 'Data Science',
    shortDescription:
      'Editable fictional student dataset with add/edit/delete rows, CSV import/export, filtering, live avg/min/max stats, Bar/Line/Pie charts & PNG export.',
    shortDescriptionTe:
      'CSV దిగుమతి/ఎగుమతి, ఫిల్టరింగ్, సగటు/కనిష్ట/గరిష్ట గణాంకాలు మరియు బార్/లైన్/పై చార్ట్‌లతో డేటా డాష్‌బోర్డ్.',
    technologies: ['Recharts', 'CSV Parser', 'Live Statistics', 'PNG Export'],
    learningObjectives: [
      'Clean, filter, and organize tabular student-performance datasets',
      'Compute descriptive statistics (average, minimum, maximum)',
      'Select appropriate chart types (Bar, Line, Pie) for insights',
    ],
  },
  {
    id: 'ml-image-classifier',
    number: 12,
    slug: 'ml-image-classifier',
    title: 'Machine Learning Image Classifier',
    titleTe: 'మెషిన్ లెర్నింగ్ ఇమేజ్ క్లాసిఫైయర్',
    classLevel: 9,
    difficulty: 'Applied',
    category: 'Machine Learning',
    shortDescription:
      'Train a real TensorFlow.js neural network in-browser on circle, square & triangle samples, test images or upload local images with genuine confidence scores.',
    shortDescriptionTe:
      'TensorFlow.js తో బ్రౌజర్‌లోనే సర్కిల్, స్క్వేర్ మరియు ట్రయాంగిల్ చిత్రాలపై నిజమైన ML మోడల్‌కు శిక్షణ ఇవ్వండి.',
    technologies: ['TensorFlow.js', 'Local Browser CNN', 'Teachable Machine Ready'],
    learningObjectives: [
      'Observe how a neural network trains across epochs on labeled examples',
      'Interpret real model confidence scores across classes',
      'Understand model limitations, bias, and local-only privacy',
    ],
  },
  {
    id: 'educational-ai-assistant',
    number: 13,
    slug: 'educational-ai-assistant',
    title: 'Educational AI Assistant',
    titleTe: 'విద్యా AI అసిస్టెంట్',
    classLevel: 9,
    difficulty: 'Applied',
    category: 'AI Literacy',
    shortDescription:
      'Interactive bilingual (English & Telugu) educational chatbot prototype covering 7 core syllabus topics using a local curated knowledge base.',
    shortDescriptionTe:
      'ఇంగ్లీష్ మరియు తెలుగులో 7 సిలబస్ అంశాలను కవర్ చేసే విద్యా AI చాట్‌బాట్ నమూనా.',
    technologies: ['Local Knowledge Base', 'Bilingual EN/TE', 'Future API Ready'],
    learningObjectives: [
      'Explore structured Q&A across AI, Python, Algorithms & Digital Safety',
      'Understand how local knowledge retrieval differs from live LLMs',
      'Design safe, age-appropriate educational assistant interfaces',
    ],
    isSimulation: true,
    simulationLabel: 'Local Knowledge-Base Prototype',
  },
];
