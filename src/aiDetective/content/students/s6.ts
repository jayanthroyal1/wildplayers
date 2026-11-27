import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Accuracy, precision, recall and the confusion matrix. */
const s6: Case = {
  id: 's6-measuring-right',
  client: { name: t('Dr Khan, a doctor', 'डॉ. ख़ान, डॉक्टर', 'డా. ఖాన్, డాక్టర్'), color: '#4cb3a6', kind: 'adult' },
  steps: [
    scene(
      'lab',
      client('serious', 'A startup sold us a screening tool, “99% accurate”. It has never flagged a single sick patient.', 'एक स्टार्टअप ने हमें जाँच का टूल बेचा, “99% सटीक”। उसने आज तक एक भी बीमार मरीज़ को नहीं पकड़ा।', 'ఒక స్టార్టప్ మాకు స్క్రీనింగ్ టూల్ అమ్మింది, “99% ఖచ్చితం”. అది ఇప్పటిదాకా ఒక్క రోగినీ గుర్తించలేదు.'),
      clue('think', 'If only 1 in 100 people is sick, a tool that always says “healthy” is right 99% of the time!', 'अगर 100 में से सिर्फ़ 1 बीमार है, तो हमेशा “स्वस्थ” कहने वाला टूल 99% बार सही होगा!', '100 మందిలో ఒక్కరే రోగి అయితే, ఎప్పుడూ “ఆరోగ్యంగా ఉన్నారు” అనే టూల్ 99% సార్లు సరైనదే!'),
      meera('serious', 'Exactly. With rare cases, accuracy hides the problem. We need recall and precision.', 'बिल्कुल। दुर्लभ मामलों में सटीकता समस्या को छिपा देती है। हमें रिकॉल और प्रिसिज़न चाहिए।', 'సరిగ్గా. అరుదైన కేసుల్లో ఖచ్చితత్వం సమస్యను దాచేస్తుంది. మనకు రీకాల్, ప్రెసిషన్ కావాలి.'),
    ),
    {
      type: 'match',
      id: 's6-terms',
      prompt: t('Match each result to its name.', 'हर नतीजे को उसके नाम से मिलाओ।', 'ప్రతి ఫలితాన్ని దాని పేరుతో జతచేయండి.'),
      hint: t('“Positive” means the tool said “sick”. “True” means it was right.', '“पॉज़िटिव” मतलब टूल ने “बीमार” कहा। “ट्रू” मतलब वह सही था।', '“పాజిటివ్” అంటే టూల్ “రోగి” అంది. “ట్రూ” అంటే అది సరైనది.'),
      why: t('These four boxes make the confusion matrix. Every metric is built from them.', 'ये चार खाने कन्फ़्यूज़न मैट्रिक्स बनाते हैं। हर मेट्रिक इन्हीं से बनता है।', 'ఈ నాలుగు గడులు కన్‌ఫ్యూజన్ మ్యాట్రిక్స్ అవుతాయి. ప్రతి మెట్రిక్ వీటితోనే తయారవుతుంది.'),
      pairs: [
        [t('Sick, and flagged as sick', 'बीमार, और बीमार बताया', 'రోగి, రోగిగా గుర్తించింది'), t('True positive', 'ट्रू पॉज़िटिव', 'ట్రూ పాజిటివ్')],
        [t('Healthy, but flagged as sick', 'स्वस्थ, पर बीमार बताया', 'ఆరోగ్యవంతుడు, కానీ రోగిగా గుర్తించింది'), t('False positive', 'फ़ॉल्स पॉज़िटिव', 'ఫాల్స్ పాజిటివ్')],
        [t('Sick, but missed', 'बीमार, पर छूट गया', 'రోగి, కానీ వదిలేసింది'), t('False negative', 'फ़ॉल्स नेगेटिव', 'ఫాల్స్ నెగెటివ్')],
        [t('Healthy, and cleared', 'स्वस्थ, और स्वस्थ बताया', 'ఆరోగ్యవంతుడు, సరిగ్గా చెప్పింది'), t('True negative', 'ट्रू नेगेटिव', 'ట్రూ నెగెటివ్')],
      ],
    },
    {
      type: 'tune',
      id: 's6-threshold',
      prompt: t('A better model gives each patient a risk score. Choose the cut-off: catch at least 80% of sick patients, with at least half the alarms correct.', 'एक बेहतर मॉडल हर मरीज़ को जोखिम स्कोर देता है। कट-ऑफ़ चुनो: कम से कम 80% बीमार पकड़ो, और कम से कम आधे अलार्म सही हों।', 'మెరుగైన మోడల్ ప్రతి రోగికి రిస్క్ స్కోర్ ఇస్తుంది. కట్-ఆఫ్ ఎంచుకోండి: కనీసం 80% రోగులను పట్టుకోండి, కనీసం సగం అలారాలు సరైనవి కావాలి.'),
      hint: t('Lower the cut-off to catch more; raise it to cut false alarms. Red dots are sick patients.', 'ज़्यादा पकड़ने के लिए कट-ऑफ़ घटाओ; झूठे अलार्म कम करने के लिए बढ़ाओ। लाल बिंदु बीमार मरीज़ हैं।', 'ఎక్కువ పట్టుకోవటానికి కట్-ఆఫ్ తగ్గించండి; తప్పుడు అలారాలు తగ్గించటానికి పెంచండి. ఎరుపు చుక్కలు రోగులు.'),
      why: t(
        'Recall is the share of sick patients caught. Precision is the share of alarms that were right. Moving the threshold trades one for the other; for screening, missing a sick person usually costs more.',
        'रिकॉल पकड़े गए बीमारों का हिस्सा है। प्रिसिज़न सही अलार्म का हिस्सा है। थ्रेशोल्ड बदलने से एक बढ़ता है तो दूसरा घटता है; जाँच में किसी बीमार को छोड़ना आमतौर पर ज़्यादा महँगा पड़ता है।',
        'రీకాల్ అంటే పట్టుకున్న రోగుల వాటా. ప్రెసిషన్ అంటే సరైన అలారాల వాటా. థ్రెషోల్డ్ మార్చితే ఒకటి పెరిగి ఇంకొకటి తగ్గుతుంది; స్క్రీనింగ్‌లో రోగిని వదిలేయటం సాధారణంగా ఎక్కువ నష్టం.',
      ),
      setup: {
        lab: 'threshold',
        scores: [
          [0.92, 1],
          [0.81, 1],
          [0.74, 0],
          [0.66, 1],
          [0.58, 1],
          [0.52, 0],
          [0.47, 0],
          [0.41, 1],
          [0.35, 0],
          [0.28, 0],
          [0.22, 0],
          [0.15, 0],
          [0.1, 0],
          [0.05, 0],
        ],
        minRecall: 0.8,
        minPrecision: 0.5,
      },
    },
    scene(
      'lab',
      client('happy', 'So I should ask any AI seller for recall and precision, not just accuracy.', 'तो मुझे किसी भी AI बेचने वाले से सिर्फ़ सटीकता नहीं, रिकॉल और प्रिसिज़न भी पूछना चाहिए।', 'అయితే ఏ AI అమ్మేవారినైనా ఖచ్చితత్వం మాత్రమే కాదు, రీకాల్, ప్రెసిషన్ కూడా అడగాలి.'),
      meera('happy', 'And to see the confusion matrix on your own patients.', 'और अपने ही मरीज़ों पर कन्फ़्यूज़न मैट्रिक्स देखना चाहिए।', 'మీ సొంత రోగులపై కన్‌ఫ్యూజన్ మ్యాట్రిక్స్ కూడా చూడాలి.'),
    ),
    {
      type: 'choose',
      id: 's6-metric',
      prompt: t('A spam filter must almost never send a real email to spam. Which number matters most?', 'स्पैम फ़िल्टर को असली ईमेल लगभग कभी स्पैम में नहीं भेजना चाहिए। कौन-सी संख्या सबसे ज़रूरी है?', 'స్పామ్ ఫిల్టర్ నిజమైన ఈమెయిల్‌ని దాదాపు ఎప్పుడూ స్పామ్‌లోకి పంపకూడదు. ఏ సంఖ్య అత్యంత ముఖ్యం?'),
      hint: t('Here a false alarm is the expensive mistake.', 'यहाँ झूठा अलार्म महँगी गलती है।', 'ఇక్కడ తప్పుడు అలారం ఖరీదైన తప్పు.'),
      why: t('When false alarms are costly, you want high precision: whatever is flagged as spam really is spam.', 'जब झूठे अलार्म महँगे हों, तो ऊँचा प्रिसिज़न चाहिए: जो स्पैम बताया जाए वह सच में स्पैम हो।', 'తప్పుడు అలారాలు ఖరీదైనప్పుడు అధిక ప్రెసిషన్ కావాలి: స్పామ్ అని గుర్తించినది నిజంగా స్పామే అయి ఉండాలి.'),
      options: [t('Precision', 'प्रिसिज़न', 'ప్రెసిషన్'), t('Recall', 'रिकॉल', 'రీకాల్'), t('Accuracy', 'सटीकता', 'ఖచ్చితత్వం')],
      answer: 0,
    },
  ],
  takeaways: [
    t('With rare cases, accuracy can look great while the model is useless.', 'दुर्लभ मामलों में सटीकता बढ़िया दिख सकती है जबकि मॉडल बेकार हो।', 'అరుదైన కేసుల్లో మోడల్ పనికిరాకపోయినా ఖచ్చితత్వం బాగా కనిపించవచ్చు.'),
    t('Recall: how many real cases you caught. Precision: how many alarms were right.', 'रिकॉल: कितने असली मामले पकड़े। प्रिसिज़न: कितने अलार्म सही थे।', 'రీకాల్: ఎన్ని నిజమైన కేసులు పట్టుకున్నారు. ప్రెసిషన్: ఎన్ని అలారాలు సరైనవి.'),
    t('The threshold trades recall against precision; pick it by the cost of each mistake.', 'थ्रेशोल्ड रिकॉल और प्रिसिज़न में संतुलन करता है; हर गलती की कीमत देखकर चुनो।', 'థ్రెషోల్డ్ రీకాల్, ప్రెసిషన్ మధ్య బేరం; ప్రతి తప్పు ఖరీదు చూసి ఎంచుకోండి.'),
  ],
};

export default s6;
