import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** AI, machine learning and deep learning: which is which. */
const s1: Case = {
  id: 's1-ai-ml-dl',
  client: { name: t('Neha, a journalist', 'नेहा, एक पत्रकार', 'నేహా, ఒక జర్నలిస్ట్'), color: '#2fb4e8', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('think', 'I’m writing about AI. Every company says AI, ML, deep learning… are they the same thing?', 'मैं AI पर लिख रही हूँ। हर कंपनी AI, ML, डीप लर्निंग कहती है… क्या ये एक ही चीज़ हैं?', 'నేను AI గురించి రాస్తున్నాను. ప్రతి కంపెనీ AI, ML, డీప్ లెర్నింగ్ అంటుంది… ఇవన్నీ ఒకటేనా?'),
      meera('happy', 'Three suspects, nested like boxes. AI is the biggest box: any machine doing something that looks smart.', 'तीन संदिग्ध, डिब्बों की तरह एक के अंदर एक। AI सबसे बड़ा डिब्बा है: कोई भी मशीन जो समझदारी वाला काम करती दिखे।', 'ముగ్గురు అనుమానితులు, పెట్టెల్లా ఒకదానిలో ఒకటి. AI అతి పెద్ద పెట్టె: తెలివిగా కనిపించే పని చేసే ఏ యంత్రమైనా.'),
      meera('think', 'Machine learning (ML) is inside it: systems that learn rules from data instead of being told them.', 'उसके अंदर मशीन लर्निंग (ML) है: सिस्टम जो नियम बताए जाने के बजाय डेटा से सीखते हैं।', 'దాని లోపల మెషీన్ లెర్నింగ్ (ML): నియమాలు చెప్పకుండానే డేటా నుండి వాటిని నేర్చుకునే సిస్టమ్‌లు.'),
      clue('happy', 'And deep learning (DL) is inside ML: learning with many-layered neural networks. That’s me!', 'और डीप लर्निंग (DL) ML के अंदर है: कई परतों वाले न्यूरल नेटवर्क से सीखना। वह मैं हूँ!', 'డీప్ లెర్నింగ్ (DL) ML లోపల ఉంది: చాలా పొరల న్యూరల్ నెట్‌వర్క్‌లతో నేర్చుకోవటం. అది నేనే!'),
    ),
    {
      type: 'order',
      id: 's1-nest',
      prompt: t('Order from the biggest idea to the smallest, most specific one.', 'सबसे बड़े विचार से सबसे छोटे, सबसे खास विचार तक क्रम में लगाओ।', 'అతి పెద్ద భావన నుండి అతి చిన్న, అత్యంత నిర్దిష్టమైన దాని వరకు క్రమంలో పెట్టండి.'),
      hint: t('Every deep learning system is also machine learning, and every ML system is also AI.', 'हर डीप लर्निंग सिस्टम मशीन लर्निंग भी है, और हर ML सिस्टम AI भी।', 'ప్రతి డీప్ లెర్నింగ్ సిస్టమ్ మెషీన్ లెర్నింగ్ కూడా, ప్రతి ML సిస్టమ్ AI కూడా.'),
      why: t(
        'AI ⊃ ML ⊃ deep learning ⊃ large language models. Each is a special case of the one before.',
        'AI ⊃ ML ⊃ डीप लर्निंग ⊃ बड़े भाषा मॉडल। हर एक पिछले का खास रूप है।',
        'AI ⊃ ML ⊃ డీప్ లెర్నింగ్ ⊃ పెద్ద భాషా మోడల్స్. ప్రతిదీ ముందుదాని ప్రత్యేక రూపం.',
      ),
      steps: [
        t('Artificial intelligence', 'आर्टिफ़िशियल इंटेलिजेंस', 'ఆర్టిఫిషియల్ ఇంటెలిజెన్స్'),
        t('Machine learning', 'मशीन लर्निंग', 'మెషీన్ లెర్నింగ్'),
        t('Deep learning', 'डीप लर्निंग', 'డీప్ లెర్నింగ్'),
        t('Large language models', 'बड़े भाषा मॉडल', 'పెద్ద భాషా మోడల్స్'),
      ],
    },
    {
      type: 'sort',
      id: 's1-sort',
      prompt: t('Rules written by people, or rules learned from data?', 'लोगों के लिखे नियम, या डेटा से सीखे नियम?', 'మనుషులు రాసిన నియమాలా, డేటా నుండి నేర్చుకున్న నియమాలా?'),
      hint: t('If someone could write the rule as “if this, then that”, it is hand-written.', 'अगर कोई नियम “अगर यह, तो वह” लिख सके, तो वह हाथ से लिखा है।', 'ఎవరైనా నియమాన్ని “ఇది అయితే, అది” అని రాయగలిగితే, అది చేతితో రాసింది.'),
      why: t(
        'A thermostat or a tax calculator follows rules people wrote: that is classic AI or plain software. Spam filters and photo tagging learn their rules from many examples: that is machine learning.',
        'थर्मोस्टेट या टैक्स कैलकुलेटर लोगों के लिखे नियम मानते हैं: यह पुराना AI या साधारण सॉफ़्टवेयर है। स्पैम फ़िल्टर और फ़ोटो टैगिंग कई उदाहरणों से अपने नियम सीखते हैं: यह मशीन लर्निंग है।',
        'థర్మోస్టాట్ లేదా పన్ను కాలిక్యులేటర్ మనుషులు రాసిన నియమాలు పాటిస్తాయి: ఇది పాత AI లేదా సాధారణ సాఫ్ట్‌వేర్. స్పామ్ ఫిల్టర్లు, ఫోటో ట్యాగింగ్ చాలా ఉదాహరణల నుండి తమ నియమాలు నేర్చుకుంటాయి: ఇది మెషీన్ లెర్నింగ్.',
      ),
      bins: [t('Hand-written rules', 'हाथ से लिखे नियम', 'చేతితో రాసిన నియమాలు'), t('Learned from data (ML)', 'डेटा से सीखे (ML)', 'డేటా నుండి నేర్చుకుంది (ML)')],
      cards: [
        { text: t('AC turns on above 28°C', '28°C से ऊपर AC चालू', '28°C పైన AC ఆన్ అవుతుంది'), bin: 0 },
        { text: t('Email spam filter', 'ईमेल स्पैम फ़िल्टर', 'ఈమెయిల్ స్పామ్ ఫిల్టర్'), bin: 1 },
        { text: t('Income tax calculator', 'आयकर कैलकुलेटर', 'ఆదాయపు పన్ను కాలిక్యులేటర్'), bin: 0 },
        { text: t('Recognising friends in photos', 'फ़ोटो में दोस्तों को पहचानना', 'ఫోటోల్లో స్నేహితులను గుర్తించటం'), bin: 1 },
        { text: t('Predicting tomorrow’s bus crowd', 'कल बस में भीड़ का अंदाज़ा', 'రేపటి బస్సు రద్దీ అంచనా'), bin: 1 },
      ],
    },
    scene(
      'office',
      client('think', 'And what kinds of learning are there?', 'और सीखने के कितने तरीके होते हैं?', 'నేర్చుకోవటంలో ఎన్ని రకాలు ఉన్నాయి?'),
      meera('happy', 'Three main ones. Supervised: learn from labelled answers. Unsupervised: find groups with no labels. Reinforcement: learn by trying and getting rewards.', 'तीन मुख्य। सुपरवाइज़्ड: लेबल वाले जवाबों से सीखना। अनसुपरवाइज़्ड: बिना लेबल के समूह ढूँढना। रीइनफ़ोर्समेंट: कोशिश करके और इनाम पाकर सीखना।', 'మూడు ముఖ్యమైనవి. సూపర్‌వైజ్డ్: లేబుల్ ఉన్న సమాధానాల నుండి నేర్చుకోవటం. అన్‌సూపర్‌వైజ్డ్: లేబుల్స్ లేకుండా గుంపులు కనుక్కోవటం. రీఇన్‌ఫోర్స్‌మెంట్: ప్రయత్నించి, బహుమతులు పొందుతూ నేర్చుకోవటం.'),
    ),
    {
      type: 'match',
      id: 's1-match',
      prompt: t('Match each task to its kind of learning.', 'हर काम को उसके सीखने के तरीके से मिलाओ।', 'ప్రతి పనిని దాని నేర్చుకునే రకంతో జతచేయండి.'),
      hint: t('Are there correct answers given? Groups to discover? Rewards for actions?', 'क्या सही जवाब दिए गए हैं? खोजने को समूह? कामों पर इनाम?', 'సరైన సమాధానాలు ఇచ్చారా? కనుక్కోవాల్సిన గుంపులా? పనులకు బహుమతులా?'),
      why: t(
        'Supervised learning needs labels; unsupervised finds structure on its own; reinforcement learning improves actions from rewards, like a game player.',
        'सुपरवाइज़्ड लर्निंग को लेबल चाहिए; अनसुपरवाइज़्ड खुद ढाँचा ढूँढती है; रीइनफ़ोर्समेंट लर्निंग इनाम से अपने कदम सुधारती है, जैसे कोई खिलाड़ी।',
        'సూపర్‌వైజ్డ్ లెర్నింగ్‌కి లేబుల్స్ కావాలి; అన్‌సూపర్‌వైజ్డ్ తనంతట తానే నిర్మాణం కనుక్కుంటుంది; రీఇన్‌ఫోర్స్‌మెంట్ లెర్నింగ్ ఆటగాడిలా బహుమతుల నుండి తన చర్యలను మెరుగుపరుచుకుంటుంది.',
      ),
      pairs: [
        [t('Photos marked “cat” or “dog”', '“बिल्ली” या “कुत्ता” लिखी फ़ोटो', '“పిల్లి” లేదా “కుక్క” అని గుర్తించిన ఫోటోలు'), t('Supervised', 'सुपरवाइज़्ड', 'సూపర్‌వైజ్డ్')],
        [t('Grouping shoppers with no labels', 'बिना लेबल के ग्राहकों के समूह बनाना', 'లేబుల్స్ లేకుండా కొనుగోలుదారులను గుంపులు చేయటం'), t('Unsupervised', 'अनसुपरवाइज़्ड', 'అన్‌సూపర్‌వైజ్డ్')],
        [t('A robot learning to walk by trial and reward', 'कोशिश और इनाम से चलना सीखता रोबोट', 'ప్రయత్నం, బహుమతితో నడవటం నేర్చుకునే రోబో'), t('Reinforcement', 'रीइनफ़ोर्समेंट', 'రీఇన్‌ఫోర్స్‌మెంట్')],
      ],
    },
    {
      type: 'choose',
      id: 's1-claim',
      prompt: t('A company says: “Our AI app uses deep learning.” Which must be true?', 'एक कंपनी कहती है: “हमारा AI ऐप डीप लर्निंग इस्तेमाल करता है।” क्या ज़रूर सच होगा?', 'ఒక కంపెనీ అంటోంది: “మా AI యాప్ డీప్ లెర్నింగ్ వాడుతుంది.” ఏది తప్పనిసరిగా నిజం?'),
      hint: t('Think about the nested boxes.', 'एक के अंदर एक डिब्बे सोचो।', 'ఒకదానిలో ఒకటి ఉన్న పెట్టెలు ఆలోచించండి.'),
      why: t('Deep learning is a kind of machine learning, so the app learns from data. It does not mean it is always right, or that it thinks like a person.', 'डीप लर्निंग मशीन लर्निंग का एक प्रकार है, इसलिए ऐप डेटा से सीखता है। इसका मतलब यह नहीं कि वह हमेशा सही है, या इंसान की तरह सोचता है।', 'డీప్ లెర్నింగ్ మెషీన్ లెర్నింగ్‌లో ఒక రకం, కాబట్టి యాప్ డేటా నుండి నేర్చుకుంటుంది. అది ఎప్పుడూ సరైనదని గానీ, మనిషిలా ఆలోచిస్తుందని గానీ అర్థం కాదు.'),
      options: [
        t('It learns from data, using a neural network', 'वह न्यूरल नेटवर्क से डेटा से सीखता है', 'అది న్యూరల్ నెట్‌వర్క్‌తో డేటా నుండి నేర్చుకుంటుంది'),
        t('It thinks like a human brain', 'वह इंसानी दिमाग की तरह सोचता है', 'అది మనిషి మెదడులా ఆలోచిస్తుంది'),
        t('It is never wrong', 'वह कभी गलत नहीं होता', 'అది ఎప్పుడూ తప్పు చేయదు'),
      ],
      answer: 0,
    },
  ],
  takeaways: [
    t('AI is the big idea; machine learning learns rules from data; deep learning uses many-layered neural networks.', 'AI बड़ा विचार है; मशीन लर्निंग डेटा से नियम सीखती है; डीप लर्निंग कई परतों वाले न्यूरल नेटवर्क इस्तेमाल करती है।', 'AI పెద్ద భావన; మెషీన్ లెర్నింగ్ డేటా నుండి నియమాలు నేర్చుకుంటుంది; డీప్ లెర్నింగ్ చాలా పొరల న్యూరల్ నెట్‌వర్క్‌లు వాడుతుంది.'),
    t('Supervised learning uses labels, unsupervised finds groups, reinforcement learns from rewards.', 'सुपरवाइज़्ड लेबल इस्तेमाल करती है, अनसुपरवाइज़्ड समूह ढूँढती है, रीइनफ़ोर्समेंट इनाम से सीखती है।', 'సూపర్‌వైజ్డ్ లేబుల్స్ వాడుతుంది, అన్‌సూపర్‌వైజ్డ్ గుంపులు కనుక్కుంటుంది, రీఇన్‌ఫోర్స్‌మెంట్ బహుమతుల నుండి నేర్చుకుంటుంది.'),
    t('“Uses AI” says how it works, not that it is always right.', '“AI इस्तेमाल करता है” बताता है कि वह कैसे काम करता है, यह नहीं कि वह हमेशा सही है।', '“AI వాడుతుంది” అది ఎలా పనిచేస్తుందో చెబుతుంది, ఎప్పుడూ సరైనదని కాదు.'),
  ],
};

export default s1;
