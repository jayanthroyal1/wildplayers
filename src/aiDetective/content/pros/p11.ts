import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** LLM evaluation, judge pitfalls, latency, cost and quantization. */
const p11: Case = {
  id: 'p11-evals',
  client: { name: t('Raghav, a CTO', 'राघव, CTO', 'రాఘవ్, CTO'), color: '#2f8fd1', kind: 'adult' },
  steps: [
    scene(
      'server',
      client('happy', 'The new prompt “feels better” in the demo. Can we ship it to all users today?', 'डेमो में नया प्रॉम्प्ट “बेहतर लगता है”। क्या आज सब उपयोगकर्ताओं को दे दें?', 'డెమోలో కొత్త ప్రాంప్ట్ “బాగుందనిపిస్తోంది”. ఈరోజే అందరు వాడుకరులకు విడుదల చేయవచ్చా?'),
      meera('serious', 'Vibes aren’t evidence. We need an eval set from real traffic, clear pass/fail criteria, and a comparison against the current version.', 'अहसास सबूत नहीं हैं। असली ट्रैफ़िक से इवैल सेट, साफ़ पास/फ़ेल मापदंड, और मौजूदा वर्ज़न से तुलना चाहिए।', 'అనుభూతులు సాక్ష్యం కావు. నిజమైన ట్రాఫిక్ నుండి ఎవాల్ సెట్, స్పష్టమైన పాస్/ఫెయిల్ ప్రమాణాలు, ప్రస్తుత వెర్షన్‌తో పోలిక కావాలి.'),
      clue('think', 'And if we use another LLM as the judge, we must check the judge too.', 'और अगर दूसरे LLM को जज बनाएँ, तो जज को भी जाँचना होगा।', 'ఇంకో LLMని జడ్జిగా వాడితే, జడ్జినీ సరిచూడాలి.'),
    ),
    {
      type: 'sort',
      id: 'p11-judge',
      prompt: t('LLM-as-judge: good practice or pitfall?', 'LLM-जज: अच्छा तरीका या फँसाव?', 'LLM-జడ్జి: మంచి పద్ధతా, ఉచ్చా?'),
      hint: t('Judges have biases too: position, length, and their own style.', 'जज के भी पूर्वाग्रह होते हैं: क्रम, लंबाई, और अपनी शैली।', 'జడ్జిలకూ పక్షపాతాలు ఉంటాయి: స్థానం, పొడవు, తమ సొంత శైలి.'),
      why: t('LLM judges favour longer answers, the first option shown, and text like their own. Use specific rubrics, swap positions, and check agreement with human labels on a sample.', 'LLM जज लंबे जवाब, पहले दिखाया विकल्प, और अपने जैसे लेख को पसंद करते हैं। खास रूब्रिक इस्तेमाल करो, क्रम बदलो, और एक नमूने पर इंसानी लेबल से सहमति जाँचो।', 'LLM జడ్జిలు పొడవైన జవాబులను, మొదట చూపిన ఎంపికను, తమలాంటి రచనను ఇష్టపడతాయి. నిర్దిష్ట రూబ్రిక్‌లు వాడండి, స్థానాలు మార్చండి, ఒక నమూనాపై మనిషి లేబుల్స్‌తో అంగీకారం సరిచూడండి.'),
      bins: [t('Good practice', 'अच्छा तरीका', 'మంచి పద్ధతి'), t('Pitfall', 'फँसाव', 'ఉచ్చు')],
      cards: [
        { text: t('Score against a specific rubric per criterion', 'हर मापदंड के खास रूब्रिक पर अंक दो', 'ప్రతి ప్రమాణానికి నిర్దిష్ట రూబ్రిక్‌తో స్కోర్ ఇవ్వండి'), bin: 0 },
        { text: t('Always show the new answer first', 'नया जवाब हमेशा पहले दिखाओ', 'కొత్త జవాబు ఎప్పుడూ ముందు చూపించండి'), bin: 1 },
        { text: t('Check judge agreement with human ratings', 'इंसानी रेटिंग से जज की सहमति जाँचो', 'మనిషి రేటింగ్‌లతో జడ్జి అంగీకారం సరిచూడండి'), bin: 0 },
        { text: t('Ask “which is better?” with no criteria', 'बिना मापदंड के “कौन बेहतर है?” पूछो', 'ప్రమాణాలు లేకుండా “ఏది మెరుగు?” అని అడగండి'), bin: 1 },
        { text: t('Run both orders (A,B) and (B,A)', 'दोनों क्रम चलाओ (A,B) और (B,A)', 'రెండు క్రమాలూ నడపండి (A,B), (B,A)'), bin: 0 },
      ],
    },
    {
      type: 'code',
      id: 'p11-eval',
      prompt: t('This eval reports 94% and the team celebrates. Tap the line that makes the number meaningless.', 'यह इवैल 94% बताता है और टीम जश्न मनाती है। उस लाइन पर टैप करो जो इस संख्या को बेमानी बनाती है।', 'ఈ ఎవాల్ 94% చూపిస్తుంది, టీమ్ సంబరాలు చేస్తోంది. ఆ సంఖ్యను అర్థరహితం చేసే లైన్‌ని నొక్కండి.'),
      hint: t('Where did the test questions come from?', 'टेस्ट के सवाल कहाँ से आए?', 'టెస్ట్ ప్రశ్నలు ఎక్కడి నుండి వచ్చాయి?'),
      why: t('The eval cases are the same examples used to write the prompt’s few-shot demos, so the model is being tested on what it was shown. Keep a held-out set drawn from real traffic.', 'इवैल के केस वही उदाहरण हैं जिनसे प्रॉम्प्ट के डेमो लिखे गए, यानी मॉडल को वही परखा जा रहा है जो उसे दिखाया गया। असली ट्रैफ़िक से अलग रखा सेट रखो।', 'ఎవాల్ కేసులు ప్రాంప్ట్ డెమోలు రాయటానికి వాడిన అవే ఉదాహరణలు, అంటే మోడల్‌కి చూపించినదానిపైనే పరీక్షిస్తున్నారు. నిజమైన ట్రాఫిక్ నుండి పక్కన పెట్టిన సెట్ ఉంచండి.'),
      code: [
        'examples = load_jsonl("support_examples.jsonl")',
        'prompt = build_prompt(few_shot=examples[:20])',
        'eval_set = examples[:200]',
        'scores = [judge(case, run(prompt, case)) for case in eval_set]',
        'print(f"pass rate: {mean(scores):.0%}")',
      ],
      answer: 2,
    },
    scene(
      'server',
      client('think', 'It passed the real eval. Now finance asks why our bill doubled, and users say it’s slow.', 'असली इवैल में पास हो गया। अब फ़ाइनेंस पूछता है बिल दोगुना क्यों हुआ, और उपयोगकर्ता कहते हैं यह धीमा है।', 'నిజమైన ఎవాల్‌లో పాసైంది. ఇప్పుడు బిల్లు ఎందుకు రెట్టింపైందని ఫైనాన్స్ అడుగుతోంది, నెమ్మదిగా ఉందని వాడుకరులు అంటున్నారు.'),
      meera('happy', 'Quality, latency and cost are one budget. Let’s find the levers.', 'गुणवत्ता, देरी और लागत एक ही बजट हैं। चलो रास्ते ढूँढें।', 'నాణ్యత, ఆలస్యం, ఖర్చు ఒకే బడ్జెట్. మార్గాలు కనుక్కుందాం.'),
    ),
    {
      type: 'match',
      id: 'p11-levers',
      prompt: t('Match each optimisation to what it mainly improves.', 'हर ऑप्टिमाइज़ेशन को उससे मिलाओ जो वह मुख्य रूप से सुधारता है।', 'ప్రతి ఆప్టిమైజేషన్‌ని అది ప్రధానంగా మెరుగుపరిచేదానితో జతచేయండి.'),
      hint: t('Each has a different main win.', 'हर एक की मुख्य जीत अलग है।', 'ప్రతిదానికీ వేరే ప్రధాన లాభం ఉంది.'),
      why: t('Prompt caching reuses a stable prefix (cheaper, faster first token); streaming improves perceived latency; quantization (e.g. 8- or 4-bit weights) cuts memory and cost for self-hosted models, with a small quality check needed; routing easy queries to a smaller model cuts cost.', 'प्रॉम्प्ट कैशिंग स्थिर शुरुआती हिस्से को दोबारा इस्तेमाल करती है (सस्ता, पहला टोकन तेज़); स्ट्रीमिंग महसूस होने वाली देरी घटाती है; क्वांटाइज़ेशन (जैसे 8- या 4-बिट वज़न) खुद होस्ट किए मॉडलों की मेमोरी और लागत घटाता है, थोड़ी गुणवत्ता जाँच के साथ; आसान सवालों को छोटे मॉडल पर भेजना लागत घटाता है।', 'ప్రాంప్ట్ క్యాషింగ్ స్థిరమైన మొదటి భాగాన్ని మళ్ళీ వాడుతుంది (చౌక, మొదటి టోకెన్ వేగం); స్ట్రీమింగ్ అనుభవించే ఆలస్యాన్ని తగ్గిస్తుంది; క్వాంటైజేషన్ (ఉదా. 8- లేదా 4-బిట్ బరువులు) సొంతంగా హోస్ట్ చేసే మోడల్స్ మెమరీ, ఖర్చు తగ్గిస్తుంది, కొంచెం నాణ్యత తనిఖీతో; సులభమైన ప్రశ్నలను చిన్న మోడల్‌కి పంపటం ఖర్చు తగ్గిస్తుంది.'),
      pairs: [
        [t('Prompt caching', 'प्रॉम्प्ट कैशिंग', 'ప్రాంప్ట్ క్యాషింగ్'), t('Cheaper repeated long prefixes', 'दोहराए लंबे शुरुआती हिस्से सस्ते', 'పునరావృత పొడవైన మొదటి భాగాలు చౌక')],
        [t('Streaming tokens', 'टोकन स्ट्रीमिंग', 'టోకెన్ స్ట్రీమింగ్'), t('Feels faster to the user', 'उपयोगकर्ता को तेज़ लगता है', 'వాడుకరికి వేగంగా అనిపిస్తుంది')],
        [t('4-bit quantization', '4-बिट क्वांटाइज़ेशन', '4-బిట్ క్వాంటైజేషన్'), t('Less GPU memory for self-hosting', 'खुद होस्ट करने में कम GPU मेमोरी', 'సొంత హోస్టింగ్‌కి తక్కువ GPU మెమరీ')],
        [t('Route easy queries to a small model', 'आसान सवाल छोटे मॉडल को भेजो', 'సులభమైన ప్రశ్నలను చిన్న మోడల్‌కి పంపండి'), t('Lower average cost', 'कम औसत लागत', 'తక్కువ సగటు ఖర్చు')],
      ],
    },
  ],
  takeaways: [
    t('Ship on evidence: a held-out eval from real traffic, clear criteria, and a baseline comparison.', 'सबूत पर शिप करो: असली ट्रैफ़िक से अलग रखा इवैल, साफ़ मापदंड, और बेसलाइन से तुलना।', 'సాక్ష్యంతో విడుదల చేయండి: నిజమైన ట్రాఫిక్ నుండి పక్కన పెట్టిన ఎవాల్, స్పష్టమైన ప్రమాణాలు, బేస్‌లైన్ పోలిక.'),
    t('LLM judges need rubrics, position swapping and human agreement checks.', 'LLM जज को रूब्रिक, क्रम बदलना और इंसानी सहमति जाँच चाहिए।', 'LLM జడ్జిలకు రూబ్రిక్‌లు, స్థాన మార్పిడి, మనిషి అంగీకార తనిఖీలు కావాలి.'),
    t('Treat quality, latency and cost as one budget: caching, streaming, quantization and routing.', 'गुणवत्ता, देरी और लागत को एक बजट मानो: कैशिंग, स्ट्रीमिंग, क्वांटाइज़ेशन और रूटिंग।', 'నాణ్యత, ఆలస్యం, ఖర్చును ఒకే బడ్జెట్‌గా చూడండి: క్యాషింగ్, స్ట్రీమింగ్, క్వాంటైజేషన్, రూటింగ్.'),
  ],
};

export default p11;
