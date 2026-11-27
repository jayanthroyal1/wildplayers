import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Problem framing and baselines: is ML even needed? */
const p1: Case = {
  id: 'p1-framing',
  client: { name: t('Vikram, a product head', 'विक्रम, प्रोडक्ट हेड', 'విక్రమ్, ప్రొడక్ట్ హెడ్'), color: '#2f6fd1', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('happy', 'We need an AI model to predict delivery times. The board wants “AI” in the next release.', 'हमें डिलीवरी का समय बताने वाला AI मॉडल चाहिए। बोर्ड अगली रिलीज़ में “AI” चाहता है।', 'డెలివరీ సమయం అంచనా వేసే AI మోడల్ మాకు కావాలి. తదుపరి విడుదలలో “AI” ఉండాలని బోర్డ్ కోరుకుంటోంది.'),
      meera('serious', 'First question in every case: what decision does this change, and what does it cost to be wrong?', 'हर केस का पहला सवाल: इससे कौन-सा फ़ैसला बदलेगा, और गलत होने की कीमत क्या है?', 'ప్రతి కేసులో మొదటి ప్రశ్న: ఇది ఏ నిర్ణయాన్ని మారుస్తుంది, తప్పయితే ఖర్చు ఎంత?'),
      clue('think', 'And what is the simplest thing that already works? That’s the baseline to beat.', 'और सबसे सरल चीज़ क्या है जो पहले से काम करती है? उसे ही हराना है, वह बेसलाइन है।', 'ఇప్పటికే పనిచేసే అతి సులభమైనది ఏది? దాన్ని ఓడించాలి, అదే బేస్‌లైన్.'),
    ),
    {
      type: 'sort',
      id: 'p1-fit',
      prompt: t('Which problems are a good fit for ML, and which are better solved with rules or plain code?', 'कौन-सी समस्याएँ ML के लिए ठीक हैं, और कौन-सी नियमों या साधारण कोड से बेहतर सुलझती हैं?', 'ఏ సమస్యలు MLకి తగినవి, ఏవి నియమాలు లేదా సాధారణ కోడ్‌తో బాగా పరిష్కరించబడతాయి?'),
      hint: t('ML pays off when the pattern is fuzzy, data is plentiful and some error is tolerable.', 'ML तब फ़ायदा देता है जब पैटर्न धुंधला हो, डेटा भरपूर हो और थोड़ी गलती चल जाए।', 'నమూనా అస్పష్టంగా, డేటా పుష్కలంగా, కొంత లోపం భరించగలిగినప్పుడు ML ఉపయోగపడుతుంది.'),
      why: t('If the rule is known and must be exact (GST, eligibility), write code. Use ML for fuzzy patterns with lots of labelled history and a tolerable error budget.', 'अगर नियम पता है और बिल्कुल सटीक होना चाहिए (GST, पात्रता), तो कोड लिखो। ML धुंधले पैटर्न के लिए है, जहाँ लेबल वाला खूब इतिहास हो और गलती की गुंजाइश हो।', 'నియమం తెలిసి, ఖచ్చితంగా ఉండాల్సి వస్తే (GST, అర్హత) కోడ్ రాయండి. లేబుల్ ఉన్న చరిత్ర పుష్కలంగా ఉండి, లోపానికి వెసులుబాటు ఉన్న అస్పష్ట నమూనాలకు ML వాడండి.'),
      bins: [t('Good ML fit', 'ML के लिए ठीक', 'MLకి తగినది'), t('Rules / code', 'नियम / कोड', 'నియమాలు / కోడ్')],
      cards: [
        { text: t('GST on an invoice', 'इनवॉइस पर GST', 'ఇన్‌వాయిస్‌పై GST'), bin: 1 },
        { text: t('Delivery ETA from 2 years of trips', '2 साल की यात्राओं से डिलीवरी का अनुमानित समय', '2 ఏళ్ళ ట్రిప్‌ల నుండి డెలివరీ ETA'), bin: 0 },
        { text: t('Loan age eligibility (18+)', 'लोन की उम्र पात्रता (18+)', 'లోన్ వయసు అర్హత (18+)'), bin: 1 },
        { text: t('Flagging likely fraudulent orders', 'संभावित धोखाधड़ी वाले ऑर्डर पकड़ना', 'మోసం అవకాశం ఉన్న ఆర్డర్లను గుర్తించటం'), bin: 0 },
        { text: t('Sorting support tickets by topic', 'सपोर्ट टिकटों को विषय से छाँटना', 'సపోర్ట్ టికెట్లను అంశం ప్రకారం వేరు చేయటం'), bin: 0 },
      ],
    },
    {
      type: 'choose',
      id: 'p1-baseline',
      prompt: t('Before training anything, what should you build first for delivery ETAs?', 'कुछ भी ट्रेन करने से पहले, डिलीवरी ETA के लिए सबसे पहले क्या बनाना चाहिए?', 'ఏదైనా ట్రైన్ చేసే ముందు, డెలివరీ ETAల కోసం మొదట ఏం నిర్మించాలి?'),
      hint: t('You need a number to beat.', 'तुम्हें हराने के लिए एक संख्या चाहिए।', 'మీరు ఓడించాల్సిన ఒక సంఖ్య కావాలి.'),
      why: t('A simple baseline (median time per route and hour) gives a number to beat and a fallback. Many projects find the baseline is already good enough.', 'एक सरल बेसलाइन (हर रूट और घंटे का मीडियन समय) हराने के लिए संख्या और बैकअप दोनों देती है। कई प्रोजेक्ट में बेसलाइन ही काफ़ी अच्छी निकलती है।', 'సులభమైన బేస్‌లైన్ (ప్రతి రూట్, గంటకు మధ్యస్థ సమయం) ఓడించాల్సిన సంఖ్యను, ఫాల్‌బ్యాక్‌ను ఇస్తుంది. చాలా ప్రాజెక్టుల్లో బేస్‌లైనే సరిపోతుంది.'),
      options: [
        t('A large transformer model', 'एक बड़ा ट्रांसफ़ॉर्मर मॉडल', 'ఒక పెద్ద ట్రాన్స్‌ఫార్మర్ మోడల్'),
        t('Median past time per route and hour of day', 'हर रूट और दिन के घंटे का पिछला मीडियन समय', 'ప్రతి రూట్, రోజులోని గంటకు గత మధ్యస్థ సమయం'),
        t('A dashboard with the word AI on it', 'AI लिखा हुआ एक डैशबोर्ड', 'AI అని రాసిన డాష్‌బోర్డ్'),
      ],
      answer: 1,
    },
    scene(
      'office',
      client('surprised', 'The baseline is already within 9 minutes on 80% of orders?', 'बेसलाइन तो 80% ऑर्डर पर पहले से 9 मिनट के अंदर है?', 'బేస్‌లైన్ ఇప్పటికే 80% ఆర్డర్లపై 9 నిమిషాల్లోపు ఉందా?'),
      meera('happy', 'Now the model has to justify its cost against that, on a metric tied to the business.', 'अब मॉडल को उसी के मुकाबले, बिज़नेस से जुड़े मेट्रिक पर, अपनी लागत साबित करनी होगी।', 'ఇప్పుడు మోడల్ దానితో పోల్చి, వ్యాపారానికి సంబంధించిన మెట్రిక్‌పై తన ఖర్చును సమర్థించుకోవాలి.'),
    ),
    {
      type: 'code',
      id: 'p1-code',
      prompt: t('This baseline evaluation has a bug that makes it look better than it is. Tap the line.', 'इस बेसलाइन मूल्यांकन में एक बग है जो इसे असल से बेहतर दिखाता है। लाइन पर टैप करो।', 'ఈ బేస్‌లైన్ మూల్యాంకనంలో ఒక బగ్ ఉంది, అది దాన్ని ఉన్నదానికంటే మెరుగ్గా చూపిస్తుంది. లైన్‌ని నొక్కండి.'),
      hint: t('Where do the medians come from, and what are they scored on?', 'मीडियन कहाँ से आते हैं, और किस पर आँके जाते हैं?', 'మధ్యస్థాలు ఎక్కడి నుండి వస్తాయి, వేటిపై స్కోర్ చేస్తారు?'),
      why: t('The medians are computed on all data, including the test rows, so the baseline has seen the answers. Fit it on train only, then score on test.', 'मीडियन सारे डेटा पर निकाले गए हैं, टेस्ट पंक्तियों समेत, यानी बेसलाइन ने जवाब देख लिए। उसे सिर्फ़ ट्रेन पर बनाओ, फिर टेस्ट पर आँको।', 'మధ్యస్థాలు టెస్ట్ వరుసలతో సహా మొత్తం డేటాపై లెక్కించారు, అంటే బేస్‌లైన్ సమాధానాలు చూసేసింది. ట్రైన్‌పై మాత్రమే అమర్చి, తర్వాత టెస్ట్‌పై స్కోర్ చేయండి.'),
      code: [
        'train, test = split_by_date(trips, cutoff="2024-06-01")',
        'medians = trips.groupby(["route", "hour"]).minutes.median()',
        'pred = test.join(medians, on=["route", "hour"])',
        'mae = (pred.minutes_pred - test.minutes).abs().mean()',
        'print(f"baseline MAE: {mae:.1f} min")',
      ],
      answer: 1,
    },
  ],
  takeaways: [
    t('Start from the decision and the cost of errors, not from “we need AI”.', '“हमें AI चाहिए” से नहीं, फ़ैसले और गलतियों की कीमत से शुरू करो।', '“మాకు AI కావాలి” నుండి కాదు, నిర్ణయం, తప్పుల ఖర్చు నుండి మొదలుపెట్టండి.'),
    t('Exact, known rules belong in code; fuzzy patterns with data suit ML.', 'सटीक, ज्ञात नियम कोड में; डेटा वाले धुंधले पैटर्न ML में।', 'ఖచ్చితమైన, తెలిసిన నియమాలు కోడ్‌లో; డేటా ఉన్న అస్పష్ట నమూనాలు MLకి.'),
    t('Always build and honestly evaluate a simple baseline first.', 'हमेशा पहले एक सरल बेसलाइन बनाओ और ईमानदारी से जाँचो।', 'ఎప్పుడూ ముందు సులభమైన బేస్‌లైన్ నిర్మించి నిజాయితీగా మూల్యాంకనం చేయండి.'),
  ],
};

export default p1;
