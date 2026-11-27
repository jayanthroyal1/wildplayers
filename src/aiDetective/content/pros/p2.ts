import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Data leakage, train/serve skew and drift. */
const p2: Case = {
  id: 'p2-leakage',
  client: { name: t('Sana, an ML lead', 'सना, ML लीड', 'సనా, ML లీడ్'), color: '#b04fd1', kind: 'adult' },
  steps: [
    scene(
      'server',
      client('serious', 'Our churn model scored 0.98 AUC offline. In production it’s barely better than a coin flip.', 'हमारे चर्न मॉडल ने ऑफ़लाइन 0.98 AUC पाया। प्रोडक्शन में वह मुश्किल से सिक्का उछालने से बेहतर है।', 'మా చర్న్ మోడల్ ఆఫ్‌లైన్‌లో 0.98 AUC తెచ్చుకుంది. ప్రొడక్షన్‌లో నాణెం ఎగరేయటం కంటే కొంచెమే మెరుగు.'),
      meera('think', 'A score that good is itself a clue. Something in the features knew the answer.', 'इतना अच्छा स्कोर खुद एक सुराग है। फ़ीचर में किसी चीज़ को जवाब पता था।', 'అంత మంచి స్కోర్ స్వయంగా ఒక ఆధారం. ఫీచర్లలో ఏదో సమాధానం తెలుసుకుంది.'),
      clue('serious', 'Leakage: information at training time that won’t exist when we actually predict.', 'लीकेज: ट्रेनिंग के समय की ऐसी जानकारी जो असल भविष्यवाणी के समय मौजूद नहीं होगी।', 'లీకేజ్: మనం నిజంగా అంచనా వేసేటప్పుడు లేని సమాచారం శిక్షణ సమయంలో ఉండటం.'),
    ),
    {
      type: 'sort',
      id: 'p2-features',
      prompt: t('Predicting on day 1 of the month whether a customer cancels that month: which features leak?', 'महीने के पहले दिन बताना है कि ग्राहक उस महीने रद्द करेगा या नहीं: कौन-से फ़ीचर लीक करते हैं?', 'నెల మొదటి రోజున కస్టమర్ ఆ నెల రద్దు చేస్తారా అని అంచనా వేయాలి: ఏ ఫీచర్లు లీక్ చేస్తాయి?'),
      hint: t('Would you know this value on day 1?', 'क्या यह मान तुम्हें पहले दिन पता होगा?', 'ఈ విలువ మీకు మొదటి రోజున తెలుస్తుందా?'),
      why: t('Anything recorded after the prediction moment, or caused by the outcome itself, leaks the label. Build features “as of” the prediction time.', 'भविष्यवाणी के पल के बाद दर्ज कोई भी चीज़, या खुद नतीजे से पैदा हुई चीज़, लेबल लीक करती है। फ़ीचर भविष्यवाणी के समय “तक” के डेटा से बनाओ।', 'అంచనా క్షణం తర్వాత నమోదైనది, లేదా ఫలితం వల్లే ఏర్పడినది ఏదైనా లేబుల్‌ని లీక్ చేస్తుంది. ఫీచర్లను అంచనా సమయం “వరకు” ఉన్న డేటాతో నిర్మించండి.'),
      bins: [t('Safe', 'सुरक्षित', 'సురక్షితం'), t('Leaks the label', 'लेबल लीक करता है', 'లేబుల్‌ని లీక్ చేస్తుంది')],
      cards: [
        { text: t('Logins in the last 30 days', 'पिछले 30 दिनों के लॉगिन', 'గత 30 రోజుల లాగిన్‌లు'), bin: 0 },
        { text: t('“Cancellation reason” field', '“रद्द करने का कारण” फ़ील्ड', '“రద్దు కారణం” ఫీల్డ్'), bin: 1 },
        { text: t('Support tickets this month (full month)', 'इस महीने के सपोर्ट टिकट (पूरा महीना)', 'ఈ నెల సపోర్ట్ టికెట్లు (మొత్తం నెల)'), bin: 1 },
        { text: t('Plan price', 'प्लान की कीमत', 'ప్లాన్ ధర'), bin: 0 },
        { text: t('Refund issued (yes/no)', 'रिफ़ंड दिया गया (हाँ/नहीं)', 'రీఫండ్ ఇచ్చారా (అవును/కాదు)'), bin: 1 },
      ],
    },
    {
      type: 'code',
      id: 'p2-scaler',
      prompt: t('Another leak, a subtle one. Tap the line where test information gets into training.', 'एक और लीक, बारीक वाला। उस लाइन पर टैप करो जहाँ टेस्ट की जानकारी ट्रेनिंग में घुसती है।', 'ఇంకో లీక్, సూక్ష్మమైనది. టెస్ట్ సమాచారం ట్రైనింగ్‌లోకి వెళ్ళే లైన్‌ని నొక్కండి.'),
      hint: t('The scaler learns a mean and standard deviation. From which rows?', 'स्केलर एक औसत और मानक विचलन सीखता है। किन पंक्तियों से?', 'స్కేలర్ సగటు, ప్రామాణిక విచలనం నేర్చుకుంటుంది. ఏ వరుసల నుండి?'),
      why: t('Fitting the scaler on all rows lets test statistics shape training. Split first, fit preprocessing on train only (a Pipeline does this for you), then transform test.', 'स्केलर को सब पंक्तियों पर फ़िट करने से टेस्ट के आँकड़े ट्रेनिंग पर असर डालते हैं। पहले बाँटो, प्रीप्रोसेसिंग सिर्फ़ ट्रेन पर फ़िट करो (Pipeline यह कर देता है), फिर टेस्ट को बदलो।', 'స్కేలర్‌ని అన్ని వరుసలపై అమర్చితే టెస్ట్ గణాంకాలు ట్రైనింగ్‌ని ప్రభావితం చేస్తాయి. ముందు విభజించి, ప్రీప్రాసెసింగ్‌ని ట్రైన్‌పై మాత్రమే అమర్చండి (Pipeline ఇది చేస్తుంది), తర్వాత టెస్ట్‌ని మార్చండి.'),
      code: [
        'X = df[features]; y = df["churned"]',
        'X_scaled = StandardScaler().fit_transform(X)',
        'X_tr, X_te, y_tr, y_te = train_test_split(X_scaled, y, test_size=0.2)',
        'model = LogisticRegression().fit(X_tr, y_tr)',
        'print(roc_auc_score(y_te, model.predict_proba(X_te)[:, 1]))',
      ],
      answer: 1,
    },
    scene(
      'server',
      client('think', 'We fixed the leaks. It held up for three months, then slowly got worse.', 'हमने लीक ठीक कर दिए। तीन महीने चला, फिर धीरे-धीरे खराब होने लगा।', 'మేము లీక్‌లు సరిచేశాం. మూడు నెలలు బాగుంది, తర్వాత నెమ్మదిగా దిగజారింది.'),
      meera('serious', 'The world moved: new plans, a competitor, a festive season. That’s drift. Monitor inputs and outcomes, and retrain on fresh data.', 'दुनिया बदल गई: नए प्लान, एक प्रतियोगी, त्योहारों का मौसम। यह ड्रिफ़्ट है। इनपुट और नतीजों पर नज़र रखो, और ताज़ा डेटा पर फिर से ट्रेन करो।', 'ప్రపంచం మారింది: కొత్త ప్లాన్లు, ఒక పోటీదారు, పండుగ సీజన్. అదే డ్రిఫ్ట్. ఇన్‌పుట్‌లు, ఫలితాలను గమనించి, తాజా డేటాతో మళ్ళీ ట్రైన్ చేయండి.'),
    ),
    {
      type: 'match',
      id: 'p2-match',
      prompt: t('Match each failure to its name.', 'हर विफलता को उसके नाम से मिलाओ।', 'ప్రతి వైఫల్యాన్ని దాని పేరుతో జతచేయండి.'),
      hint: t('One is about the past, one about two code paths, one about time.', 'एक अतीत के बारे में, एक दो कोड रास्तों के बारे में, एक समय के बारे में।', 'ఒకటి గతం గురించి, ఒకటి రెండు కోడ్ మార్గాల గురించి, ఒకటి సమయం గురించి.'),
      why: t('Leakage inflates offline scores; train/serve skew means production computes features differently; drift means the data itself changes over time.', 'लीकेज ऑफ़लाइन स्कोर फुलाता है; ट्रेन/सर्व स्क्यू का मतलब प्रोडक्शन फ़ीचर अलग तरह से निकालता है; ड्रिफ़्ट का मतलब डेटा समय के साथ खुद बदलता है।', 'లీకేజ్ ఆఫ్‌లైన్ స్కోర్‌లను పెంచుతుంది; ట్రైన్/సర్వ్ స్క్యూ అంటే ప్రొడక్షన్ ఫీచర్లను వేరుగా లెక్కిస్తుంది; డ్రిఫ్ట్ అంటే డేటా కాలంతో పాటు మారుతుంది.'),
      pairs: [
        [t('Feature only known after the outcome', 'फ़ीचर जो नतीजे के बाद ही पता चले', 'ఫలితం తర్వాతే తెలిసే ఫీచర్'), t('Leakage', 'लीकेज', 'లీకేజ్')],
        [t('Training uses SQL, serving re-implements it in Java', 'ट्रेनिंग SQL में, सर्विंग Java में दोबारा लिखी', 'ట్రైనింగ్ SQLలో, సర్వింగ్ Javaలో మళ్ళీ రాశారు'), t('Train/serve skew', 'ट्रेन/सर्व स्क्यू', 'ట్రైన్/సర్వ్ స్క్యూ')],
        [t('Customer habits change after a price hike', 'कीमत बढ़ने के बाद ग्राहकों की आदतें बदलीं', 'ధర పెంపు తర్వాత కస్టమర్ల అలవాట్లు మారాయి'), t('Drift', 'ड्रिफ़्ट', 'డ్రిఫ్ట్')],
      ],
    },
  ],
  takeaways: [
    t('Suspiciously high offline scores usually mean leakage; build features as of prediction time.', 'संदिग्ध रूप से ऊँचे ऑफ़लाइन स्कोर का मतलब अक्सर लीकेज; फ़ीचर भविष्यवाणी के समय तक के डेटा से बनाओ।', 'అనుమానాస్పదంగా ఎక్కువ ఆఫ్‌లైన్ స్కోర్‌లు సాధారణంగా లీకేజ్; ఫీచర్లను అంచనా సమయం వరకు ఉన్న డేటాతో నిర్మించండి.'),
    t('Split first; fit every preprocessing step on training data only.', 'पहले बाँटो; हर प्रीप्रोसेसिंग कदम सिर्फ़ ट्रेनिंग डेटा पर फ़िट करो।', 'ముందు విభజించండి; ప్రతి ప్రీప్రాసెసింగ్ అడుగును ట్రైనింగ్ డేటాపై మాత్రమే అమర్చండి.'),
    t('Production fails through skew and drift too: share feature code and monitor over time.', 'प्रोडक्शन स्क्यू और ड्रिफ़्ट से भी फ़ेल होता है: फ़ीचर कोड साझा करो और समय के साथ निगरानी रखो।', 'ప్రొడక్షన్ స్క్యూ, డ్రిఫ్ట్ వల్ల కూడా విఫలమవుతుంది: ఫీచర్ కోడ్ పంచుకుని, కాలక్రమేణా గమనించండి.'),
  ],
};

export default p2;
