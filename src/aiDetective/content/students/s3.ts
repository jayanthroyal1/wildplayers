import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Linear regression and loss: fit a line, measure the error. */
const s3: Case = {
  id: 's3-finding-the-line',
  client: { name: t('Ms Fernandes, a property agent', 'फ़र्नांडिस मैडम, प्रॉपर्टी एजेंट', 'ఫెర్నాండెస్ గారు, ప్రాపర్టీ ఏజెంట్'), color: '#7a5cff', kind: 'adult' },
  steps: [
    scene(
      'school',
      client('think', 'I guess flat prices by feel. Can a machine do it better from my past sales?', 'मैं फ़्लैट की कीमत अंदाज़े से बताती हूँ। क्या मशीन मेरी पुरानी बिक्री से बेहतर बता सकती है?', 'నేను ఫ్లాట్ ధరలను అంచనాతో చెబుతాను. నా పాత అమ్మకాల నుండి యంత్రం బాగా చెప్పగలదా?'),
      meera('happy', 'The simplest model is a straight line: price = slope × size + start. Learning means finding the best slope and start.', 'सबसे सरल मॉडल एक सीधी रेखा है: कीमत = ढलान × आकार + शुरुआत। सीखने का मतलब है सबसे अच्छी ढलान और शुरुआत ढूँढना।', 'అతి సులభమైన మోడల్ ఒక సరళ రేఖ: ధర = వాలు × పరిమాణం + మొదలు. నేర్చుకోవటం అంటే ఉత్తమ వాలు, మొదలు కనుక్కోవటం.'),
      clue('think', 'But how do we know which line is “best”?', 'पर कैसे पता चले कौन-सी रेखा “सबसे अच्छी” है?', 'కానీ ఏ రేఖ “ఉత్తమమైనది” అని ఎలా తెలుస్తుంది?'),
      meera('serious', 'We measure the error: how far each real price is from the line. That number is called the loss. Lower is better.', 'हम त्रुटि मापते हैं: हर असली कीमत रेखा से कितनी दूर है। उस संख्या को लॉस कहते हैं। जितना कम, उतना अच्छा।', 'మనం లోపాన్ని కొలుస్తాం: ప్రతి నిజమైన ధర రేఖ నుండి ఎంత దూరంలో ఉందో. ఆ సంఖ్యను లాస్ అంటారు. ఎంత తక్కువైతే అంత మంచిది.'),
    ),
    {
      type: 'tune',
      id: 's3-fit',
      prompt: t('Move the line until the error is small enough. Size is in hundreds of sq ft, price in lakhs.', 'रेखा को तब तक हिलाओ जब तक त्रुटि काफ़ी कम न हो जाए। आकार सौ वर्ग फ़ुट में, कीमत लाख में।', 'లోపం తగినంత తగ్గేవరకు రేఖను జరపండి. పరిమాణం వందల చదరపు అడుగుల్లో, ధర లక్షల్లో.'),
      hint: t('First get the tilt right, then slide it up or down. The red lines show each mistake.', 'पहले झुकाव ठीक करो, फिर ऊपर-नीचे खिसकाओ। लाल रेखाएँ हर गलती दिखाती हैं।', 'ముందు వంపు సరిచేసి, తర్వాత పైకి కిందికి జరపండి. ఎరుపు గీతలు ప్రతి తప్పును చూపిస్తాయి.'),
      why: t(
        'The error here is the mean squared error: square each red gap and average them. Training a model is a search for the settings that make this number as small as possible.',
        'यहाँ त्रुटि मीन स्क्वेयर्ड एरर है: हर लाल दूरी का वर्ग करके औसत निकालो। मॉडल को ट्रेन करना उन सेटिंग्स की खोज है जो इस संख्या को सबसे छोटा कर दें।',
        'ఇక్కడ లోపం మీన్ స్క్వేర్డ్ ఎర్రర్: ప్రతి ఎరుపు దూరాన్ని వర్గం చేసి సగటు తీయండి. మోడల్ ట్రైనింగ్ అంటే ఈ సంఖ్యను అతి చిన్నదిగా చేసే సెట్టింగ్‌ల కోసం వెతుకులాట.',
      ),
      setup: {
        lab: 'line',
        points: [
          [5, 32],
          [7, 41],
          [8, 47],
          [10, 58],
          [12, 66],
          [14, 79],
          [16, 88],
        ],
        maxError: 12,
      },
    },
    {
      type: 'choose',
      id: 's3-predict',
      prompt: t('Your line is about price = 5.4 × size + 5. What does it predict for a 20 (2,000 sq ft) flat?', 'तुम्हारी रेखा लगभग कीमत = 5.4 × आकार + 5 है। 20 (2,000 वर्ग फ़ुट) के फ़्लैट की कीमत क्या बताएगी?', 'మీ రేఖ సుమారు ధర = 5.4 × పరిమాణం + 5. 20 (2,000 చ. అ.) ఫ్లాట్‌కి అది ఏం అంచనా వేస్తుంది?'),
      hint: t('5.4 × 20 = 108, then add the start.', '5.4 × 20 = 108, फिर शुरुआत जोड़ो।', '5.4 × 20 = 108, తర్వాత మొదలు కలపండి.'),
      why: t('A model predicts by plugging new features into what it learned. But 2,000 sq ft is bigger than any flat it saw, so this guess is less safe.', 'मॉडल नए फ़ीचर को अपनी सीखी चीज़ में डालकर बताता है। पर 2,000 वर्ग फ़ुट उसके देखे किसी भी फ़्लैट से बड़ा है, इसलिए यह अंदाज़ा कम भरोसेमंद है।', 'మోడల్ కొత్త ఫీచర్లను తాను నేర్చుకున్నదానిలో పెట్టి అంచనా వేస్తుంది. కానీ 2,000 చ. అ. అది చూసిన ఏ ఫ్లాట్ కంటే పెద్దది, అందుకే ఈ ఊహ తక్కువ సురక్షితం.'),
      options: [t('About ₹113 lakh', 'लगभग ₹113 लाख', 'సుమారు ₹113 లక్షలు'), t('About ₹54 lakh', 'लगभग ₹54 लाख', 'సుమారు ₹54 లక్షలు'), t('About ₹25 lakh', 'लगभग ₹25 लाख', 'సుమారు ₹25 లక్షలు')],
      answer: 0,
    },
    scene(
      'school',
      clue('surprised', 'Wait, what about a flat with a sea view? The line only knows size!', 'रुको, समुद्र के नज़ारे वाले फ़्लैट का क्या? रेखा तो सिर्फ़ आकार जानती है!', 'ఆగండి, సముద్రం కనిపించే ఫ్లాట్ సంగతేంటి? రేఖకు పరిమాణం మాత్రమే తెలుసు!'),
      meera('happy', 'Exactly. Real models use many features: location, floor, age. The idea stays the same.', 'बिल्कुल। असली मॉडल कई फ़ीचर इस्तेमाल करते हैं: जगह, मंज़िल, उम्र। विचार वही रहता है।', 'సరిగ్గా. నిజమైన మోడల్స్ చాలా ఫీచర్లు వాడతాయి: ప్రాంతం, అంతస్తు, వయసు. ఆలోచన అదే ఉంటుంది.'),
    ),
    {
      type: 'match',
      id: 's3-match',
      prompt: t('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।', 'ప్రతి పదాన్ని దాని అర్థంతో జతచేయండి.'),
      hint: t('The loss is a single number that says how wrong the model is.', 'लॉस एक संख्या है जो बताती है मॉडल कितना गलत है।', 'లాస్ అనేది మోడల్ ఎంత తప్పుగా ఉందో చెప్పే ఒక్క సంఖ్య.'),
      why: t('Parameters are what the model learns; the loss scores them; prediction uses them on new data.', 'पैरामीटर वह है जो मॉडल सीखता है; लॉस उन्हें अंक देता है; भविष्यवाणी उन्हें नए डेटा पर लगाती है।', 'పారామీటర్లు మోడల్ నేర్చుకునేవి; లాస్ వాటికి స్కోర్ ఇస్తుంది; అంచనా వాటిని కొత్త డేటాపై వాడుతుంది.'),
      pairs: [
        [t('Parameters', 'पैरामीटर', 'పారామీటర్లు'), t('The slope and start the model learns', 'मॉडल जो ढलान और शुरुआत सीखता है', 'మోడల్ నేర్చుకునే వాలు, మొదలు')],
        [t('Loss', 'लॉस', 'లాస్'), t('One number for how wrong it is', 'वह संख्या जो बताए कितना गलत है', 'ఎంత తప్పో చెప్పే ఒక్క సంఖ్య')],
        [t('Prediction', 'भविष्यवाणी', 'అంచనా'), t('The answer for a new example', 'नए उदाहरण का जवाब', 'కొత్త ఉదాహరణకు సమాధానం')],
      ],
    },
  ],
  takeaways: [
    t('Linear regression fits a line: prediction = slope × feature + start.', 'लीनियर रिग्रेशन एक रेखा फ़िट करता है: भविष्यवाणी = ढलान × फ़ीचर + शुरुआत।', 'లీనియర్ రిగ్రెషన్ ఒక రేఖను అమరుస్తుంది: అంచనా = వాలు × ఫీచర్ + మొదలు.'),
    t('The loss measures how wrong the model is; training makes it as small as possible.', 'लॉस मापता है मॉडल कितना गलत है; ट्रेनिंग उसे जितना हो सके छोटा करती है।', 'లాస్ మోడల్ ఎంత తప్పో కొలుస్తుంది; ట్రైనింగ్ దాన్ని వీలైనంత చిన్నదిగా చేస్తుంది.'),
    t('Predictions far outside the data the model saw are less reliable.', 'मॉडल के देखे डेटा से बहुत बाहर की भविष्यवाणी कम भरोसेमंद होती है।', 'మోడల్ చూసిన డేటాకు చాలా బయట ఉన్న అంచనాలు తక్కువ నమ్మదగినవి.'),
  ],
};

export default s3;
