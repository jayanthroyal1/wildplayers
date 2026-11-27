import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Features, labels and cleaning data. */
const s2: Case = {
  id: 's2-data-evidence',
  client: { name: t('Mr Iyer, a shop owner', 'अय्यर जी, दुकानदार', 'అయ్యర్ గారు, షాప్ యజమాని'), color: '#d9a21b', kind: 'elder' },
  steps: [
    scene(
      'market',
      client('serious', 'I want AI to predict which customers will come back. Here is my sales sheet… it’s a bit messy.', 'मैं चाहता हूँ AI बताए कौन-से ग्राहक वापस आएँगे। यह रही मेरी बिक्री की शीट… थोड़ी गड़बड़ है।', 'ఏ కస్టమర్లు మళ్ళీ వస్తారో AI చెప్పాలని కోరుకుంటున్నాను. ఇదిగో నా సేల్స్ షీట్… కొంచెం గందరగోళంగా ఉంది.'),
      meera('think', 'In ML, each row is an example. The columns we learn from are features. The answer we want to predict is the label.', 'ML में हर पंक्ति एक उदाहरण है। जिन कॉलमों से सीखते हैं वे फ़ीचर हैं। जो जवाब बताना है वह लेबल है।', 'MLలో ప్రతి వరుస ఒక ఉదాహరణ. మనం నేర్చుకునే కాలమ్‌లు ఫీచర్లు. మనం అంచనా వేయాలనుకునే సమాధానం లేబుల్.'),
      clue('serious', 'And messy evidence gives wrong answers. Garbage in, garbage out!', 'और गड़बड़ सबूत गलत जवाब देता है। कचरा अंदर, कचरा बाहर!', 'గందరగోళ సాక్ష్యం తప్పు సమాధానాలు ఇస్తుంది. చెత్త లోపలికి, చెత్త బయటికి!'),
    ),
    {
      type: 'sort',
      id: 's2-features',
      prompt: t('To predict “Will this customer come back?”, which columns are features and which is the label?', '“क्या यह ग्राहक वापस आएगा?” बताने के लिए कौन-से कॉलम फ़ीचर हैं और कौन-सा लेबल?', '“ఈ కస్టమర్ మళ్ళీ వస్తారా?” అని అంచనా వేయటానికి ఏ కాలమ్‌లు ఫీచర్లు, ఏది లేబుల్?'),
      hint: t('The label is the thing you want to predict.', 'लेबल वह है जो तुम्हें बताना है।', 'లేబుల్ అంటే మీరు అంచనా వేయాలనుకునేది.'),
      why: t('Features are the clues the model can see; the label is the answer it learns to predict from them.', 'फ़ीचर वे सुराग हैं जो मॉडल देख सकता है; लेबल वह जवाब है जो वह उनसे बताना सीखता है।', 'ఫీచర్లు మోడల్ చూడగలిగే ఆధారాలు; లేబుల్ అనేది వాటి నుండి అంచనా వేయటం నేర్చుకునే సమాధానం.'),
      bins: [t('Feature', 'फ़ीचर', 'ఫీచర్'), t('Label', 'लेबल', 'లేబుల్')],
      cards: [
        { text: t('Visits last month', 'पिछले महीने कितनी बार आए', 'గత నెల సందర్శనలు'), bin: 0 },
        { text: t('Amount spent', 'कितना खर्च किया', 'ఖర్చు చేసిన మొత్తం'), bin: 0 },
        { text: t('Came back next month? (yes/no)', 'अगले महीने वापस आए? (हाँ/नहीं)', 'తర్వాతి నెల మళ్ళీ వచ్చారా? (అవును/కాదు)'), bin: 1 },
        { text: t('Distance from shop', 'दुकान से दूरी', 'షాప్ నుండి దూరం'), bin: 0 },
      ],
    },
    {
      type: 'sort',
      id: 's2-clean',
      prompt: t('Which rows need cleaning before training?', 'ट्रेनिंग से पहले किन पंक्तियों को साफ़ करना होगा?', 'ట్రైనింగ్‌కి ముందు ఏ వరుసలను శుభ్రం చేయాలి?'),
      hint: t('Look for impossible numbers, blanks and copies.', 'नामुमकिन संख्याएँ, खाली जगहें और दोहराव ढूँढो।', 'అసాధ్యమైన సంఖ్యలు, ఖాళీలు, నకళ్ళు వెతకండి.'),
      why: t('Real data has typos, missing values, duplicates and impossible values. Fixing or removing them is often most of the work in ML.', 'असली डेटा में टाइपो, खाली मान, दोहराव और नामुमकिन मान होते हैं। उन्हें ठीक करना या हटाना अक्सर ML का सबसे बड़ा काम है।', 'నిజమైన డేటాలో అక్షర దోషాలు, లేని విలువలు, నకళ్ళు, అసాధ్యమైన విలువలు ఉంటాయి. వాటిని సరిచేయటం లేదా తీసేయటం తరచుగా MLలో ఎక్కువ పని.'),
      bins: [t('Clean', 'ठीक है', 'సరిగ్గా ఉంది'), t('Needs fixing', 'ठीक करना है', 'సరిచేయాలి')],
      cards: [
        { text: t('Age 34, spent ₹1,200', 'उम्र 34, खर्च ₹1,200', 'వయసు 34, ఖర్చు ₹1,200'), bin: 0 },
        { text: t('Age 340, spent ₹900', 'उम्र 340, खर्च ₹900', 'వయసు 340, ఖర్చు ₹900'), bin: 1 },
        { text: t('Age blank, spent ₹500', 'उम्र खाली, खर्च ₹500', 'వయసు ఖాళీ, ఖర్చు ₹500'), bin: 1 },
        { text: t('Same customer listed twice', 'एक ही ग्राहक दो बार', 'అదే కస్టమర్ రెండుసార్లు'), bin: 1 },
        { text: t('Age 61, spent ₹300', 'उम्र 61, खर्च ₹300', 'వయసు 61, ఖర్చు ₹300'), bin: 0 },
      ],
    },
    scene(
      'market',
      clue('think', 'Mr Iyer’s sheet has 950 customers who never came back and 50 who did.', 'अय्यर जी की शीट में 950 ग्राहक हैं जो वापस नहीं आए और 50 जो आए।', 'అయ్యర్ గారి షీట్‌లో మళ్ళీ రాని 950 మంది, వచ్చిన 50 మంది ఉన్నారు.'),
      meera('serious', 'That’s an imbalanced dataset. Keep it in mind: we’ll meet it again.', 'यह असंतुलित डेटासेट है। ध्यान रखना: हम इससे फिर मिलेंगे।', 'ఇది అసమతుల్య డేటాసెట్. గుర్తుంచుకోండి: మళ్ళీ దీన్ని కలుస్తాం.'),
    ),
    {
      type: 'choose',
      id: 's2-split',
      prompt: t('Before training, Meera keeps 20% of the rows aside and never shows them to the model. Why?', 'ट्रेनिंग से पहले मीरा 20% पंक्तियाँ अलग रख देती है और मॉडल को कभी नहीं दिखाती। क्यों?', 'ట్రైనింగ్‌కి ముందు మీరా 20% వరుసలను పక్కన పెట్టి మోడల్‌కి ఎప్పుడూ చూపించదు. ఎందుకు?'),
      hint: t('How do you know a student learned, not memorised?', 'कैसे पता चले कि छात्र ने सीखा, रटा नहीं?', 'విద్యార్థి నేర్చుకున్నాడా, బట్టీ పట్టాడా ఎలా తెలుస్తుంది?'),
      why: t('A held-out test set checks the model on examples it has never seen, the only honest way to know how it will do on new customers.', 'अलग रखा टेस्ट सेट मॉडल को उन उदाहरणों पर जाँचता है जो उसने कभी नहीं देखे, नए ग्राहकों पर उसके प्रदर्शन को जानने का यही ईमानदार तरीका है।', 'పక్కన పెట్టిన టెస్ట్ సెట్ మోడల్‌ని అది ఎప్పుడూ చూడని ఉదాహరణలతో పరీక్షిస్తుంది, కొత్త కస్టమర్లపై అది ఎలా పనిచేస్తుందో తెలుసుకోవటానికి ఇదే నిజాయితీ మార్గం.'),
      options: [
        t('To save memory', 'मेमोरी बचाने के लिए', 'మెమరీ ఆదా చేయటానికి'),
        t('To test the model on data it has never seen', 'मॉडल को उस डेटा पर परखने के लिए जो उसने कभी नहीं देखा', 'మోడల్ ఎప్పుడూ చూడని డేటాతో దాన్ని పరీక్షించటానికి'),
        t('Because those rows are wrong', 'क्योंकि वे पंक्तियाँ गलत हैं', 'ఆ వరుసలు తప్పు కాబట్టి'),
      ],
      answer: 1,
    },
  ],
  takeaways: [
    t('Each row is an example; features are the clues; the label is the answer to predict.', 'हर पंक्ति एक उदाहरण है; फ़ीचर सुराग हैं; लेबल वह जवाब है जो बताना है।', 'ప్రతి వరుస ఒక ఉదాహరణ; ఫీచర్లు ఆధారాలు; లేబుల్ అంచనా వేయాల్సిన సమాధానం.'),
    t('Cleaning data (typos, blanks, duplicates, impossible values) comes before any training.', 'किसी भी ट्रेनिंग से पहले डेटा साफ़ करना (टाइपो, खाली, दोहराव, नामुमकिन मान) आता है।', 'ఏ ట్రైనింగ్ కంటే ముందు డేటా శుభ్రం చేయటం (దోషాలు, ఖాళీలు, నకళ్ళు, అసాధ్యమైన విలువలు) వస్తుంది.'),
    t('Keep a test set aside to check the model honestly.', 'मॉडल को ईमानदारी से जाँचने के लिए टेस्ट सेट अलग रखो।', 'మోడల్‌ని నిజాయితీగా పరీక్షించటానికి టెస్ట్ సెట్ పక్కన పెట్టండి.'),
  ],
};

export default s2;
