import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Imbalanced classes, PR curves and cost-based thresholds. */
const p3: Case = {
  id: 'p3-imbalance',
  client: { name: t('Mr Shah, a payments risk head', 'शाह जी, पेमेंट रिस्क हेड', 'షా గారు, పేమెంట్స్ రిస్క్ హెడ్'), color: '#1f8a4c', kind: 'elder' },
  steps: [
    scene(
      'server',
      client('serious', 'One transaction in a thousand is fraud. Blocking a good customer costs us goodwill; missing fraud costs us money.', 'हज़ार में एक लेन-देन धोखाधड़ी है। अच्छे ग्राहक को रोकने से साख जाती है; धोखाधड़ी छूटने से पैसा।', 'వెయ్యిలో ఒక లావాదేవీ మోసం. మంచి కస్టమర్‌ని ఆపితే మంచిపేరు పోతుంది; మోసం వదిలేస్తే డబ్బు పోతుంది.'),
      meera('think', 'Then accuracy is meaningless here. We need precision, recall, and a threshold set by those two costs.', 'तो यहाँ सटीकता बेमानी है। हमें प्रिसिज़न, रिकॉल, और इन दोनों कीमतों से तय थ्रेशोल्ड चाहिए।', 'అయితే ఇక్కడ ఖచ్చితత్వానికి అర్థం లేదు. మనకు ప్రెసిషన్, రీకాల్, ఈ రెండు ఖర్చులతో నిర్ణయించిన థ్రెషోల్డ్ కావాలి.'),
    ),
    {
      type: 'choose',
      id: 'p3-metric',
      prompt: t('Which offline metric best summarises a fraud model at 0.1% prevalence?', '0.1% प्रचलन पर धोखाधड़ी मॉडल का सबसे अच्छा ऑफ़लाइन सारांश कौन-सा मेट्रिक देता है?', '0.1% ప్రాబల్యం వద్ద మోసం మోడల్‌ని ఉత్తమంగా సంగ్రహించే ఆఫ్‌లైన్ మెట్రిక్ ఏది?'),
      hint: t('ROC AUC can look great when negatives vastly outnumber positives.', 'जब नेगेटिव पॉज़िटिव से बहुत ज़्यादा हों तो ROC AUC बढ़िया दिख सकता है।', 'నెగెటివ్‌లు పాజిటివ్‌ల కంటే చాలా ఎక్కువగా ఉన్నప్పుడు ROC AUC బాగా కనిపించవచ్చు.'),
      why: t('PR AUC (average precision) focuses on the rare positive class, so it reflects how useful alerts will be. ROC AUC is inflated by the huge number of easy negatives.', 'PR AUC (एवरेज प्रिसिज़न) दुर्लभ पॉज़िटिव वर्ग पर ध्यान देता है, इसलिए बताता है अलर्ट कितने काम के होंगे। ROC AUC आसान नेगेटिव की भारी संख्या से फूल जाता है।', 'PR AUC (యావరేజ్ ప్రెసిషన్) అరుదైన పాజిటివ్ వర్గంపై దృష్టి పెడుతుంది, అందుకే అలర్ట్‌లు ఎంత ఉపయోగకరమో చూపిస్తుంది. సులభమైన నెగెటివ్‌ల భారీ సంఖ్య వల్ల ROC AUC పెరిగిపోతుంది.'),
      options: [t('Accuracy', 'सटीकता', 'ఖచ్చితత్వం'), t('ROC AUC', 'ROC AUC (केवल)', 'ROC AUC (మాత్రమే)'), t('Precision-recall AUC', 'प्रिसिज़न-रिकॉल AUC', 'ప్రెసిషన్-రీకాల్ AUC')],
      answer: 2,
    },
    {
      type: 'tune',
      id: 'p3-threshold',
      prompt: t('Ops can review the alerts. Set a threshold that catches at least 75% of fraud with at least 60% of alerts being real fraud.', 'ऑप्स अलर्ट देख सकते हैं। ऐसा थ्रेशोल्ड चुनो जो कम से कम 75% धोखाधड़ी पकड़े और कम से कम 60% अलर्ट असली धोखाधड़ी हों।', 'ఆప్స్ అలర్ట్‌లను సమీక్షించగలరు. కనీసం 75% మోసాన్ని పట్టుకుని, కనీసం 60% అలర్ట్‌లు నిజమైన మోసం అయ్యే థ్రెషోల్డ్ పెట్టండి.'),
      hint: t('There is a narrow window. Start high and come down until you catch enough.', 'एक संकरी खिड़की है। ऊपर से शुरू करो और नीचे आओ जब तक काफ़ी न पकड़ लो।', 'ఇరుకైన కిటికీ ఉంది. పైనుండి మొదలుపెట్టి, సరిపడా పట్టుకునేదాకా కిందికి రండి.'),
      why: t('In production you would pick this from expected costs: cost(missed fraud) × FN + cost(blocked customer) × FP, minimised on a recent validation set, and revisited as fraud patterns change.', 'प्रोडक्शन में इसे अपेक्षित लागत से चुना जाता: लागत(छूटी धोखाधड़ी) × FN + लागत(रोका गया ग्राहक) × FP, हाल के वैलिडेशन सेट पर न्यूनतम, और धोखाधड़ी के बदलते पैटर्न के साथ दोबारा देखा जाता।', 'ప్రొడక్షన్‌లో దీన్ని ఆశించిన ఖర్చుల నుండి ఎంచుకుంటారు: ఖర్చు(వదిలేసిన మోసం) × FN + ఖర్చు(ఆపిన కస్టమర్) × FP, ఇటీవలి వ్యాలిడేషన్ సెట్‌పై కనిష్టం చేసి, మోసం నమూనాలు మారినప్పుడు మళ్ళీ చూస్తారు.'),
      setup: {
        lab: 'threshold',
        scores: [
          [0.97, 1],
          [0.93, 1],
          [0.9, 0],
          [0.86, 1],
          [0.8, 1],
          [0.74, 0],
          [0.69, 1],
          [0.63, 0],
          [0.57, 0],
          [0.5, 1],
          [0.44, 0],
          [0.38, 0],
          [0.3, 0],
          [0.21, 0],
          [0.12, 0],
          [0.06, 0],
        ],
        minRecall: 0.75,
        minPrecision: 0.6,
      },
    },
    scene(
      'server',
      clue('think', 'Could we just oversample the fraud rows during training?', 'क्या हम ट्रेनिंग में धोखाधड़ी वाली पंक्तियों को ज़्यादा बार दिखा दें?', 'ట్రైనింగ్‌లో మోసం వరుసలను ఎక్కువసార్లు చూపించవచ్చా?'),
      meera('serious', 'You can, or weight them. But then the scores are no longer true probabilities, so recalibrate before choosing thresholds.', 'कर सकते हो, या उन्हें वज़न दो। पर तब स्कोर असली संभावनाएँ नहीं रहते, इसलिए थ्रेशोल्ड चुनने से पहले फिर से कैलिब्रेट करो।', 'చేయవచ్చు, లేదా వాటికి బరువు ఇవ్వొచ్చు. కానీ అప్పుడు స్కోర్‌లు నిజమైన సంభావ్యతలు కావు, కాబట్టి థ్రెషోల్డ్ ఎంచుకునే ముందు మళ్ళీ కాలిబ్రేట్ చేయండి.'),
    ),
    {
      type: 'code',
      id: 'p3-code',
      prompt: t('Tap the line that will make this fraud model’s evaluation misleading.', 'उस लाइन पर टैप करो जो इस धोखाधड़ी मॉडल के मूल्यांकन को भ्रामक बनाएगी।', 'ఈ మోసం మోడల్ మూల్యాంకనాన్ని తప్పుదారి పట్టించే లైన్‌ని నొక్కండి.'),
      hint: t('Which data should look like the real world?', 'किस डेटा को असली दुनिया जैसा दिखना चाहिए?', 'ఏ డేటా నిజ ప్రపంచంలా కనిపించాలి?'),
      why: t('Resample only the training set. Balancing the test set changes the prevalence, so precision on it says nothing about precision in production.', 'सिर्फ़ ट्रेनिंग सेट को दोबारा सैंपल करो। टेस्ट सेट को संतुलित करने से प्रचलन बदलता है, तो उस पर प्रिसिज़न प्रोडक्शन के प्रिसिज़न के बारे में कुछ नहीं बताता।', 'ట్రైనింగ్ సెట్‌ని మాత్రమే రీశాంపుల్ చేయండి. టెస్ట్ సెట్‌ని సమతుల్యం చేస్తే ప్రాబల్యం మారుతుంది, దానిపై ప్రెసిషన్ ప్రొడక్షన్ ప్రెసిషన్ గురించి ఏమీ చెప్పదు.'),
      code: [
        'train, test = time_split(tx, cutoff="2024-09-01")',
        'train_bal = oversample(train, label="is_fraud", ratio=1.0)',
        'test_bal = oversample(test, label="is_fraud", ratio=1.0)',
        'model.fit(train_bal[X], train_bal.is_fraud)',
        'print(average_precision_score(test_bal.is_fraud, model.predict_proba(test_bal[X])[:, 1]))',
      ],
      answer: 2,
    },
  ],
  takeaways: [
    t('For rare events, report precision, recall and PR AUC, not accuracy.', 'दुर्लभ घटनाओं के लिए सटीकता नहीं, प्रिसिज़न, रिकॉल और PR AUC बताओ।', 'అరుదైన సంఘటనలకు ఖచ్చితత్వం కాదు, ప్రెసిషన్, రీకాల్, PR AUC చెప్పండి.'),
    t('Choose thresholds from the real costs of false positives and false negatives.', 'थ्रेशोल्ड फ़ॉल्स पॉज़िटिव और फ़ॉल्स नेगेटिव की असली कीमत से चुनो।', 'ఫాల్స్ పాజిటివ్, ఫాల్స్ నెగెటివ్‌ల నిజమైన ఖర్చుల నుండి థ్రెషోల్డ్ ఎంచుకోండి.'),
    t('Resample or weight training data only; keep test data at real prevalence and recalibrate.', 'सिर्फ़ ट्रेनिंग डेटा को रीसैंपल या वज़न दो; टेस्ट डेटा असली प्रचलन पर रखो और फिर से कैलिब्रेट करो।', 'ట్రైనింగ్ డేటాను మాత్రమే రీశాంపుల్ లేదా బరువు చేయండి; టెస్ట్ డేటాను నిజమైన ప్రాబల్యంలో ఉంచి మళ్ళీ కాలిబ్రేట్ చేయండి.'),
  ],
};

export default p3;
