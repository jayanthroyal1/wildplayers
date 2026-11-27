import type { Lang, T, Track } from './types';

/** Builds a piece of text in English, Hindi and Telugu. */
export const t = (en: string, hi: string, te: string): T => ({ en, hi, te });

/** The text in the player's language; English if a translation is missing. */
export const say = (text: T, lang: Lang): string => text[lang] || text.en;

/** Fills {name}-style blanks. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

export const LANG_NAMES: Record<Lang, string> = { en: 'English', hi: 'हिंदी', te: 'తెలుగు' };

export const TRACK_TEXT: Record<Track, { name: T; who: T; about: T }> = {
  kids: {
    name: t('Kids', 'बच्चे', 'పిల్లలు'),
    who: t('Ages 6 to 12', '6 से 12 साल', '6 నుండి 12 ఏళ్ళు'),
    about: t(
      'Short, playful cases. Teach Clue the robot to see, sort and talk.',
      'छोटे, मज़ेदार केस। रोबोट क्लू को देखना, छाँटना और बोलना सिखाओ।',
      'చిన్న, సరదా కేసులు. రోబో క్లూకి చూడటం, వేరు చేయటం, మాట్లాడటం నేర్పించండి.',
    ),
  },
  students: {
    name: t('Students', 'छात्र', 'విద్యార్థులు'),
    who: t('School and college', 'स्कूल और कॉलेज', 'స్కూల్ మరియు కాలేజీ'),
    about: t(
      'Step by step in four phases: data, learning, neural networks and language models.',
      'चार चरणों में कदम-दर-कदम: डेटा, सीखना, न्यूरल नेटवर्क और भाषा मॉडल।',
      'నాలుగు దశల్లో అడుగడుగునా: డేటా, నేర్చుకోవటం, న్యూరల్ నెట్‌వర్క్‌లు, భాషా మోడల్స్.',
    ),
  },
  pros: {
    name: t('Professionals', 'प्रोफ़ेशनल', 'ప్రొఫెషనల్స్'),
    who: t('Working in tech', 'टेक में काम करने वाले', 'టెక్‌లో పనిచేసేవారు'),
    about: t(
      'Hard cases on real systems: data leaks, RAG, agents, evaluation and security. Timed, with a score board.',
      'असली सिस्टम के कठिन केस: डेटा लीक, RAG, एजेंट, मूल्यांकन और सुरक्षा। समय के साथ, स्कोर बोर्ड सहित।',
      'నిజమైన సిస్టమ్‌ల కఠిన కేసులు: డేటా లీక్‌లు, RAG, ఏజెంట్లు, మూల్యాంకనం, భద్రత. సమయంతో, స్కోర్ బోర్డ్‌తో.',
    ),
  },
};

export const PHASES: T[] = [
  t('Phase 1 · Foundations', 'चरण 1 · बुनियाद', 'దశ 1 · పునాదులు'),
  t('Phase 2 · Learning', 'चरण 2 · सीखना', 'దశ 2 · నేర్చుకోవటం'),
  t('Phase 3 · Neural networks', 'चरण 3 · न्यूरल नेटवर्क', 'దశ 3 · న్యూరల్ నెట్‌వర్క్‌లు'),
  t('Phase 4 · Language', 'चरण 4 · भाषा', 'దశ 4 · భాష'),
];

export const RANKS = {
  rookie: t('Rookie', 'नौसिखिया', 'కొత్త డిటెక్టివ్'),
  inspector: t('Inspector', 'इंस्पेक्टर', 'ఇన్‌స్పెక్టర్'),
  chief: t('Chief', 'चीफ़', 'చీఫ్'),
};

export const WHO_NAMES = {
  meera: t('Meera', 'मीरा', 'మీరా'),
  clue: t('Clue', 'क्लू', 'క్లూ'),
};

/** Every other word on the game's screens. */
export const UI = {
  title: t('AI Detective', 'AI डिटेक्टिव', 'AI డిటెక్టివ్'),
  tagline: t('Solve cases. Learn how AI really works.', 'केस सुलझाओ। जानो AI असल में कैसे काम करता है।', 'కేసులు ఛేదించండి. AI నిజంగా ఎలా పనిచేస్తుందో తెలుసుకోండి.'),
  pickLanguage: t('Choose your language', 'अपनी भाषा चुनें', 'మీ భాషను ఎంచుకోండి'),
  pickLevel: t('Who is joining the agency?', 'एजेंसी में कौन आ रहा है?', 'ఏజెన్సీలో ఎవరు చేరుతున్నారు?'),
  changeLevel: t('Change level', 'स्तर बदलें', 'స్థాయి మార్చండి'),
  changeLanguage: t('Language', 'भाषा', 'భాష'),
  casebook: t('Casebook', 'केस बुक', 'కేస్ బుక్'),
  open: t('Open the case', 'केस खोलें', 'కేసు తెరవండి'),
  replay: t('Play again', 'फिर से खेलें', 'మళ్ళీ ఆడండి'),
  locked: t('Solve the case before this one to open it.', 'इसे खोलने के लिए पिछला केस सुलझाएँ।', 'దీన్ని తెరవాలంటే ముందు కేసు ఛేదించండి.'),
  loading: t('Opening the case file…', 'केस फ़ाइल खुल रही है…', 'కేస్ ఫైల్ తెరుస్తున్నాం…'),
  next: t('Next', 'आगे', 'తర్వాత'),
  check: t('Check', 'जाँचें', 'చెక్ చేయండి'),
  hint: t('Hint', 'संकेत', 'సూచన'),
  hintCost: t('A hint costs one star.', 'संकेत लेने पर एक स्टार कम होगा।', 'సూచన తీసుకుంటే ఒక స్టార్ తగ్గుతుంది.'),
  notYet: t('Not quite. Look again.', 'अभी नहीं। फिर से देखो।', 'ఇంకా కాదు. మళ్ళీ చూడండి.'),
  solved: t('Solved!', 'सुलझ गया!', 'ఛేదించారు!'),
  why: t('Why it works', 'ऐसा क्यों', 'ఎందుకంటే'),
  continue: t('Continue', 'जारी रखें', 'కొనసాగించండి'),
  caseClosed: t('Case closed', 'केस बंद', 'కేసు ముగిసింది'),
  learned: t('What you now know', 'अब आप जानते हैं', 'ఇప్పుడు మీకు తెలిసింది'),
  backToCases: t('Back to the casebook', 'केस बुक पर वापस', 'కేస్ బుక్‌కి తిరిగి'),
  nextCase: t('Next case', 'अगला केस', 'తర్వాతి కేసు'),
  points: t('{n} points', '{n} अंक', '{n} పాయింట్లు'),
  timeBonus: t('Time bonus +{n}', 'समय बोनस +{n}', 'సమయ బోనస్ +{n}'),
  levelDone: t('Level complete!', 'स्तर पूरा!', 'స్థాయి పూర్తి!'),
  certificate: t('Your certificate', 'आपका प्रमाणपत्र', 'మీ సర్టిఫికెట్'),
  yourName: t('Your name for the certificate', 'प्रमाणपत्र के लिए आपका नाम', 'సర్టిఫికెట్ కోసం మీ పేరు'),
  download: t('Save the certificate', 'प्रमाणपत्र सेव करें', 'సర్టిఫికెట్ సేవ్ చేయండి'),
  share: t('Share', 'शेयर करें', 'షేర్ చేయండి'),
  copied: t('Copied. Paste it to your friends.', 'कॉपी हो गया। दोस्तों को भेजें।', 'కాపీ అయింది. స్నేహితులకు పంపండి.'),
  board: t('Top detectives', 'टॉप डिटेक्टिव', 'టాప్ డిటెక్టివ్‌లు'),
  boardOff: t('The score board isn’t available right now. Your scores are saved on this phone.', 'स्कोर बोर्ड अभी उपलब्ध नहीं है। आपके स्कोर इस फ़ोन पर सेव हैं।', 'స్కోర్ బోర్డ్ ఇప్పుడు అందుబాటులో లేదు. మీ స్కోర్‌లు ఈ ఫోన్‌లో సేవ్ అయ్యాయి.'),
  boardJoin: t('Put my score on the board', 'मेरा स्कोर बोर्ड पर डालें', 'నా స్కోర్ బోర్డ్‌లో పెట్టండి'),
  total: t('Total', 'कुल', 'మొత్తం'),
  paused: t('Paused', 'रुका हुआ', 'ఆగింది'),
  resume: t('Tap to continue', 'जारी रखने के लिए टैप करें', 'కొనసాగించటానికి ట్యాప్ చేయండి'),
  exit: t('Leave the game', 'गेम छोड़ें', 'గేమ్ నుండి బయటకు'),
  sound: t('Sound', 'आवाज़', 'శబ్దం'),
  reviewNote: t(
    'Hindi and Telugu text is new and still being checked.',
    'हिंदी पाठ नया है और अभी जाँचा जा रहा है।',
    'తెలుగు పాఠ్యం కొత్తది, ఇంకా సరిచూస్తున్నాం.',
  ),
  // Puzzle instructions.
  sortHelp: t('Tap a card, then tap the box it belongs in.', 'कार्ड पर टैप करें, फिर सही डिब्बे पर।', 'కార్డ్ నొక్కి, తర్వాత సరైన పెట్టె నొక్కండి.'),
  orderHelp: t('Tap the steps in the right order.', 'कदमों को सही क्रम में टैप करें।', 'అడుగులను సరైన క్రమంలో నొక్కండి.'),
  orderUndo: t('Undo', 'वापस लें', 'వెనక్కి'),
  matchHelp: t('Tap one on the left, then its partner on the right.', 'बाएँ में एक टैप करें, फिर दाएँ में उसकी जोड़ी।', 'ఎడమవైపు ఒకటి నొక్కి, తర్వాత కుడివైపు దాని జంట నొక్కండి.'),
  codeHelp: t('Tap the line.', 'लाइन पर टैप करें।', 'లైన్‌ను నొక్కండి.'),
  nextHelp: t('Pick the word a language model would most likely choose.', 'वह शब्द चुनें जो भाषा मॉडल सबसे ज़्यादा चुनेगा।', 'భాషా మోడల్ ఎక్కువగా ఎంచుకునే పదాన్ని ఎంచుకోండి.'),
  chance: t('chance', 'संभावना', 'అవకాశం'),
  trainHelpDots: t('Train the model until it gets enough dots right.', 'मॉडल को तब तक सिखाएँ जब तक वह काफ़ी बिंदु सही न कर ले।', 'సరిపడా చుక్కలు సరిగ్గా గుర్తించేదాకా మోడల్‌కి శిక్షణ ఇవ్వండి.'),
  trainOnce: t('Train once', 'एक बार सिखाएँ', 'ఒకసారి శిక్షణ'),
  trainReset: t('Start again', 'फिर से शुरू', 'మళ్ళీ మొదలు'),
  correct: t('Right: {n}%', 'सही: {n}%', 'సరైనవి: {n}%'),
  goal: t('Goal: {n}%', 'लक्ष्य: {n}%', 'లక్ష్యం: {n}%'),
  trainHelpItems: t('Teach Clue: tap each picture to say which group it is in. Then test Clue on new ones.', 'क्लू को सिखाओ: हर तस्वीर पर टैप कर बताओ वह किस समूह में है। फिर नई तस्वीरों पर क्लू को परखो।', 'క్లూకి నేర్పండి: ప్రతి బొమ్మను నొక్కి అది ఏ గుంపులో ఉందో చెప్పండి. తర్వాత కొత్త బొమ్మలతో క్లూని పరీక్షించండి.'),
  testClue: t('Test Clue', 'क्लू को परखें', 'క్లూని పరీక్షించండి'),
  teachMore: t('Clue got some wrong. Teach it again with the right labels.', 'क्लू ने कुछ गलत किए। सही लेबल के साथ फिर से सिखाओ।', 'క్లూ కొన్ని తప్పుగా చెప్పింది. సరైన లేబుల్స్‌తో మళ్ళీ నేర్పండి.'),
  slope: t('Slope', 'ढलान', 'వాలు'),
  intercept: t('Start height', 'शुरुआती ऊँचाई', 'మొదటి ఎత్తు'),
  error: t('Error', 'त्रुटि', 'లోపం'),
  cutoff: t('Cut-off score', 'कट-ऑफ़ स्कोर', 'కట్-ఆఫ్ స్కోర్'),
  recall: t('Caught', 'पकड़े गए', 'పట్టుబడినవి'),
  precision: t('Right alarms', 'सही अलार्म', 'సరైన అలారాలు'),
  rate: t('Learning rate', 'सीखने की दर', 'నేర్చుకునే రేటు'),
  run: t('Run', 'चलाएँ', 'నడపండి'),
  descent: {
    bottom: t('Reached the bottom!', 'तल तक पहुँच गए!', 'అడుగుకు చేరింది!'),
    slow: t('Too slow: still far from the bottom.', 'बहुत धीमा: अभी तल से दूर है।', 'చాలా నెమ్మది: ఇంకా అడుగుకు దూరంగా ఉంది.'),
    bouncing: t('Bouncing from side to side and not settling.', 'इधर-उधर उछल रहा है, रुक नहीं रहा।', 'అటూ ఇటూ ఎగురుతోంది, ఆగటం లేదు.'),
    exploded: t('Too big: it flew off the hill!', 'बहुत बड़ा: पहाड़ी से उड़ गया!', 'చాలా పెద్దది: కొండ మీద నుండి ఎగిరిపోయింది!'),
  },
  temperature: t('Temperature', 'तापमान', 'ఉష్ణోగ్రత'),
  setIt: t('Use this setting', 'यही सेटिंग रखें', 'ఈ సెట్టింగ్ వాడండి'),
};
