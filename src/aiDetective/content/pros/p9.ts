import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Prompting vs RAG vs fine-tuning (LoRA, SFT, DPO). */
const p9: Case = {
  id: 'p9-adapt',
  client: { name: t('Three clients', 'तीन क्लाइंट', 'ముగ్గురు క్లయింట్లు'), color: '#8f6bff', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('happy', 'We’re three different teams with three different AI headaches. Who goes first?', 'हम तीन अलग टीमें हैं, तीन अलग AI सिरदर्द। पहले कौन?', 'మేము మూడు వేర్వేరు టీమ్‌లం, మూడు వేర్వేరు AI తలనొప్పులు. ముందు ఎవరు?'),
      meera('think', 'Three clients today, three problems. The skill is matching the fix to the problem, cheapest first.', 'आज तीन क्लाइंट, तीन समस्याएँ। हुनर है समस्या के हिसाब से हल चुनना, सबसे सस्ता पहले।', 'ఈరోజు ముగ్గురు క్లయింట్లు, మూడు సమస్యలు. సమస్యకు తగిన పరిష్కారం ఎంచుకోవటమే నైపుణ్యం, చౌకైనది ముందు.'),
      clue('happy', 'Prompting changes what you ask. RAG changes what it knows right now. Fine-tuning changes how it behaves.', 'प्रॉम्प्टिंग बदलता है तुम क्या पूछते हो। RAG बदलता है वह अभी क्या जानता है। फ़ाइन-ट्यूनिंग बदलती है वह कैसे बर्ताव करता है।', 'ప్రాంప్టింగ్ మీరు అడిగేదాన్ని మారుస్తుంది. RAG దానికి ఇప్పుడు తెలిసినదాన్ని మారుస్తుంది. ఫైన్-ట్యూనింగ్ అది ఎలా ప్రవర్తిస్తుందో మారుస్తుంది.'),
    ),
    {
      type: 'match',
      id: 'p9-match',
      prompt: t('Match each client’s problem to the best first fix.', 'हर क्लाइंट की समस्या को सबसे अच्छे पहले हल से मिलाओ।', 'ప్రతి క్లయింట్ సమస్యను ఉత్తమమైన మొదటి పరిష్కారంతో జతచేయండి.'),
      hint: t('Facts that change → RAG. Consistent style or format at scale → fine-tune. Unclear asks → prompt.', 'बदलते तथ्य → RAG। बड़े पैमाने पर एक जैसी शैली या प्रारूप → फ़ाइन-ट्यून। अस्पष्ट माँग → प्रॉम्प्ट।', 'మారే వాస్తవాలు → RAG. పెద్ద ఎత్తున ఒకే శైలి లేదా ఫార్మాట్ → ఫైన్-ట్యూన్. అస్పష్టమైన అడుగులు → ప్రాంప్ట్.'),
      why: t('Fresh or private knowledge belongs in retrieval, not weights. Fine-tuning shines for a stable behaviour or format seen thousands of times. Many “model problems” are just unclear prompts.', 'ताज़ा या निजी ज्ञान रिट्रीवल में होना चाहिए, वज़न में नहीं। फ़ाइन-ट्यूनिंग हज़ारों बार दिखने वाले स्थिर बर्ताव या प्रारूप के लिए अच्छी है। कई “मॉडल समस्याएँ” बस अस्पष्ट प्रॉम्प्ट होती हैं।', 'తాజా లేదా ప్రైవేట్ జ్ఞానం రిట్రీవల్‌లో ఉండాలి, బరువుల్లో కాదు. వేల సార్లు కనిపించే స్థిరమైన ప్రవర్తన లేదా ఫార్మాట్‌కి ఫైన్-ట్యూనింగ్ బాగా పనిచేస్తుంది. చాలా “మోడల్ సమస్యలు” కేవలం అస్పష్టమైన ప్రాంప్ట్‌లే.'),
      pairs: [
        [t('Bot doesn’t know this week’s price list', 'बॉट को इस हफ़्ते की कीमत सूची नहीं पता', 'బాట్‌కి ఈ వారం ధరల జాబితా తెలియదు'), t('RAG over the price list', 'कीमत सूची पर RAG', 'ధరల జాబితాపై RAG')],
        [t('Replies are too long and skip the steps users asked for', 'जवाब बहुत लंबे हैं और माँगे गए कदम छोड़ देते हैं', 'జవాబులు చాలా పొడవు, అడిగిన అడుగులు వదిలేస్తాయి'), t('Clearer prompt with examples', 'उदाहरणों के साथ साफ़ प्रॉम्प्ट', 'ఉదాహరణలతో స్పష్టమైన ప్రాంప్ట్')],
        [t('Millions of tickets must be labelled in a fixed in-house style, cheaply', 'करोड़ों टिकटों को सस्ते में एक तय अंदरूनी शैली में लेबल करना है', 'కోట్ల టికెట్లకు చౌకగా, స్థిరమైన అంతర్గత శైలిలో లేబుల్ వేయాలి'), t('Fine-tune a small model (e.g. LoRA)', 'छोटे मॉडल को फ़ाइन-ट्यून करो (जैसे LoRA)', 'చిన్న మోడల్‌ని ఫైన్-ట్యూన్ చేయండి (ఉదా. LoRA)')],
      ],
    },
    {
      type: 'match',
      id: 'p9-terms',
      prompt: t('Match each fine-tuning method to what it does.', 'हर फ़ाइन-ट्यूनिंग तरीके को उसके काम से मिलाओ।', 'ప్రతి ఫైన్-ట్యూనింగ్ పద్ధతిని దాని పనితో జతచేయండి.'),
      hint: t('One teaches from examples, one from preferences, one makes training cheap.', 'एक उदाहरणों से सिखाता है, एक पसंद से, एक ट्रेनिंग सस्ती बनाता है।', 'ఒకటి ఉదాహరణలతో నేర్పుతుంది, ఒకటి ప్రాధాన్యతలతో, ఒకటి ట్రైనింగ్‌ని చౌక చేస్తుంది.'),
      why: t('SFT imitates good examples; DPO learns from pairs of better/worse answers without a separate reward model; LoRA trains small low-rank adapters instead of all weights, cutting memory and cost.', 'SFT अच्छे उदाहरणों की नकल करता है; DPO बेहतर/खराब जवाबों के जोड़ों से बिना अलग रिवॉर्ड मॉडल के सीखता है; LoRA सारे वज़न के बजाय छोटे लो-रैंक एडैप्टर ट्रेन करता है, मेमोरी और लागत घटाता है।', 'SFT మంచి ఉదాహరణలను అనుకరిస్తుంది; DPO ప్రత్యేక రివార్డ్ మోడల్ లేకుండా మెరుగైన/అధ్వాన జవాబుల జంటల నుండి నేర్చుకుంటుంది; LoRA అన్ని బరువుల బదులు చిన్న లో-ర్యాంక్ అడాప్టర్లను ట్రైన్ చేసి, మెమరీ, ఖర్చు తగ్గిస్తుంది.'),
      pairs: [
        [t('SFT', 'SFT (उदाहरण)', 'SFT (ఉదాహరణలు)'), t('Train on example prompt → ideal answer pairs', 'प्रॉम्प्ट → आदर्श जवाब के जोड़ों पर ट्रेनिंग', 'ప్రాంప్ట్ → ఆదర్శ జవాబు జంటలపై ట్రైనింగ్')],
        [t('DPO', 'DPO (पसंद)', 'DPO (ప్రాధాన్యత)'), t('Learn from preferred vs rejected answers', 'पसंद किए बनाम ठुकराए जवाबों से सीखना', 'ఇష్టపడిన vs తిరస్కరించిన జవాబుల నుండి నేర్చుకోవటం')],
        [t('LoRA', 'LoRA (एडैप्टर)', 'LoRA (అడాప్టర్)'), t('Train small adapter matrices, freeze the rest', 'छोटे एडैप्टर मैट्रिक्स ट्रेन करो, बाकी जमा दो', 'చిన్న అడాప్టర్ మ్యాట్రిక్స్‌లను ట్రైన్ చేసి, మిగతావి స్తంభింపజేయండి')],
      ],
    },
    scene(
      'office',
      clue('think', 'Client two wants to fine-tune so the bot “knows” their 2,000-page manual.', 'दूसरा क्लाइंट फ़ाइन-ट्यून करना चाहता है ताकि बॉट उनकी 2,000 पेज की मैनुअल “जान” ले।', 'రెండో క్లయింట్ తమ 2,000 పేజీల మాన్యువల్ బాట్‌కి “తెలిసేలా” ఫైన్-ట్యూన్ చేయాలనుకుంటున్నారు.'),
      meera('serious', 'Fine-tuning is a poor way to store facts: it’s hard to update, can’t cite sources, and still hallucinates details. That’s a RAG job.', 'तथ्य रखने के लिए फ़ाइन-ट्यूनिंग खराब तरीका है: अपडेट करना मुश्किल, स्रोत नहीं बता सकता, और फिर भी ब्योरे गढ़ता है। यह RAG का काम है।', 'వాస్తవాలు నిల్వ చేయటానికి ఫైన్-ట్యూనింగ్ బలహీనమైన మార్గం: అప్‌డేట్ చేయటం కష్టం, మూలాలు చెప్పలేదు, అయినా వివరాలు కల్పిస్తుంది. ఇది RAG పని.'),
    ),
    {
      type: 'sort',
      id: 'p9-before',
      prompt: t('Before approving any fine-tune, which are must-haves?', 'किसी भी फ़ाइन-ट्यून को मंज़ूरी देने से पहले, क्या ज़रूरी है?', 'ఏ ఫైన్-ట్యూన్‌ని ఆమోదించే ముందు, ఏవి తప్పనిసరి?'),
      hint: t('You need to prove the gain and avoid breaking other things.', 'फ़ायदा साबित करना और बाकी चीज़ें न तोड़ना ज़रूरी है।', 'లాభం నిరూపించాలి, ఇతరవి విరగకుండా చూడాలి.'),
      why: t('A held-out eval, a prompted baseline to beat, clean data with consent to use it, and regression checks on general skills. Without these you can’t tell if fine-tuning helped.', 'अलग रखा इवैल, हराने के लिए प्रॉम्प्ट वाली बेसलाइन, इस्तेमाल की सहमति वाला साफ़ डेटा, और सामान्य हुनर पर रिग्रेशन जाँच। इनके बिना पता नहीं चलता कि फ़ाइन-ट्यूनिंग से फ़ायदा हुआ।', 'పక్కన పెట్టిన ఎవాల్, ఓడించాల్సిన ప్రాంప్ట్ బేస్‌లైన్, వాడకానికి అనుమతి ఉన్న శుభ్రమైన డేటా, సాధారణ నైపుణ్యాలపై రిగ్రెషన్ తనిఖీలు. ఇవి లేకుండా ఫైన్-ట్యూనింగ్ సహాయపడిందో చెప్పలేరు.'),
      bins: [t('Must-have', 'ज़रूरी', 'తప్పనిసరి'), t('Nice but not enough', 'अच्छा पर काफ़ी नहीं', 'బాగుంది కానీ సరిపోదు')],
      cards: [
        { text: t('Held-out eval set with clear metrics', 'साफ़ मेट्रिक के साथ अलग रखा इवैल सेट', 'స్పష్టమైన మెట్రిక్స్‌తో పక్కన పెట్టిన ఎవాల్ సెట్'), bin: 0 },
        { text: t('A strong prompted baseline to beat', 'हराने के लिए मज़बूत प्रॉम्प्ट वाली बेसलाइन', 'ఓడించాల్సిన బలమైన ప్రాంప్ట్ బేస్‌లైన్'), bin: 0 },
        { text: t('Training data you have the right to use', 'ट्रेनिंग डेटा जिसके इस्तेमाल का हक़ हो', 'వాడే హక్కు ఉన్న ట్రైనింగ్ డేటా'), bin: 0 },
        { text: t('A cool model name', 'मॉडल का बढ़िया नाम', 'మోడల్‌కి చక్కని పేరు'), bin: 1 },
        { text: t('The biggest GPU available', 'सबसे बड़ा उपलब्ध GPU', 'అందుబాటులో ఉన్న అతిపెద్ద GPU'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('Try prompting first, use RAG for changing or private facts, fine-tune for stable behaviour at scale.', 'पहले प्रॉम्प्टिंग आज़माओ, बदलते या निजी तथ्यों के लिए RAG, बड़े पैमाने पर स्थिर बर्ताव के लिए फ़ाइन-ट्यून।', 'ముందు ప్రాంప్టింగ్ ప్రయత్నించండి, మారే లేదా ప్రైవేట్ వాస్తవాలకు RAG, పెద్ద ఎత్తున స్థిర ప్రవర్తనకు ఫైన్-ట్యూన్.'),
    t('SFT imitates examples, DPO learns preferences, LoRA makes fine-tuning cheap.', 'SFT उदाहरणों की नकल करता है, DPO पसंद सीखता है, LoRA फ़ाइन-ट्यूनिंग सस्ती बनाता है।', 'SFT ఉదాహరణలను అనుకరిస్తుంది, DPO ప్రాధాన్యతలు నేర్చుకుంటుంది, LoRA ఫైన్-ట్యూనింగ్‌ని చౌక చేస్తుంది.'),
    t('Never fine-tune without an eval, a baseline and rights to the data.', 'इवैल, बेसलाइन और डेटा के हक़ के बिना कभी फ़ाइन-ट्यून मत करो।', 'ఎవాల్, బేస్‌లైన్, డేటా హక్కులు లేకుండా ఎప్పుడూ ఫైన్-ట్యూన్ చేయకండి.'),
  ],
};

export default p9;
