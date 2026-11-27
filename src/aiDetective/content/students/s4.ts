import type { Case } from '../../types';
import { clue, meera, note, scene, t } from '../helpers';

/** Gradient descent and the learning rate. */
const s4: Case = {
  id: 's4-down-the-hill',
  client: { name: t('Coach Bala', 'कोच बाला', 'కోచ్ బాల'), color: '#3fae5a', kind: 'adult' },
  steps: [
    scene(
      'lab',
      clue('think', 'Last case you moved the line by hand. But a model has millions of settings. Who moves those?', 'पिछले केस में तुमने रेखा हाथ से हिलाई। पर मॉडल की लाखों सेटिंग्स होती हैं। उन्हें कौन हिलाता है?', 'గత కేసులో మీరు రేఖను చేతితో జరిపారు. కానీ మోడల్‌కి లక్షల సెట్టింగ్‌లు ఉంటాయి. వాటిని ఎవరు జరుపుతారు?'),
      meera('happy', 'Gradient descent. Picture the loss as a hill in fog. You can’t see the bottom, but you can feel which way is downhill.', 'ग्रेडिएंट डिसेंट। लॉस को कोहरे में एक पहाड़ी समझो। तुम्हें तल नहीं दिखता, पर तुम महसूस कर सकते हो कि ढलान किधर है।', 'గ్రేడియెంట్ డిసెంట్. లాస్‌ని పొగమంచులో ఒక కొండగా ఊహించండి. అడుగు కనిపించదు, కానీ ఏ వైపు దిగువకు ఉందో తెలుస్తుంది.'),
      meera('think', 'Take a step downhill, feel again, step again. The size of each step is the learning rate.', 'ढलान की तरफ़ एक कदम लो, फिर महसूस करो, फिर कदम लो। हर कदम का आकार लर्निंग रेट है।', 'దిగువకు ఒక అడుగు వేయండి, మళ్ళీ తెలుసుకోండి, మళ్ళీ అడుగు వేయండి. ప్రతి అడుగు పరిమాణమే లెర్నింగ్ రేట్.'),
      note('The gradient is the slope of the hill under your feet: it tells which way, and how steep.', 'ग्रेडिएंट पैरों के नीचे पहाड़ी की ढलान है: यह बताता है किधर, और कितनी तीखी।', 'గ్రేడియెంట్ అంటే మీ పాదాల కింద కొండ వాలు: ఏ వైపు, ఎంత నిటారుగా అని చెబుతుంది.'),
    ),
    {
      type: 'tune',
      id: 's4-rate',
      prompt: t('Pick a learning rate that reaches the bottom of the hill in 8 steps. Try a tiny one and a huge one too.', 'ऐसा लर्निंग रेट चुनो जो 8 कदमों में पहाड़ी के तल तक पहुँचे। बहुत छोटा और बहुत बड़ा भी आज़माओ।', '8 అడుగుల్లో కొండ అడుగుకు చేరే లెర్నింగ్ రేట్ ఎంచుకోండి. చాలా చిన్నదీ, చాలా పెద్దదీ ప్రయత్నించండి.'),
      hint: t('Somewhere between 0.2 and 0.7 works. Above 1 it flies off.', '0.2 और 0.7 के बीच कहीं काम करता है। 1 से ऊपर उड़ जाता है।', '0.2, 0.7 మధ్యలో ఎక్కడైనా పనిచేస్తుంది. 1 పైన ఎగిరిపోతుంది.'),
      why: t(
        'Too small and training crawls; too big and it overshoots, bounces, or blows up. Choosing the learning rate is one of the most important settings in deep learning.',
        'बहुत छोटा तो ट्रेनिंग रेंगती है; बहुत बड़ा तो आगे निकल जाती है, उछलती है, या बिगड़ जाती है। लर्निंग रेट चुनना डीप लर्निंग की सबसे ज़रूरी सेटिंग्स में से एक है।',
        'చాలా చిన్నదైతే ట్రైనింగ్ పాకుతుంది; చాలా పెద్దదైతే దాటిపోతుంది, ఎగురుతుంది, లేదా పాడవుతుంది. లెర్నింగ్ రేట్ ఎంచుకోవటం డీప్ లెర్నింగ్‌లో అత్యంత ముఖ్యమైన సెట్టింగ్‌లలో ఒకటి.',
      ),
      setup: { lab: 'rate', steps: 8 },
    },
    {
      type: 'order',
      id: 's4-loop',
      prompt: t('Put one round of training in order.', 'ट्रेनिंग के एक चक्र को क्रम में लगाओ।', 'ట్రైనింగ్ యొక్క ఒక చక్రాన్ని క్రమంలో పెట్టండి.'),
      hint: t('You need a prediction before you can measure its error.', 'त्रुटि मापने से पहले भविष्यवाणी चाहिए।', 'లోపం కొలవాలంటే ముందు అంచనా కావాలి.'),
      why: t('This loop, repeated thousands of times over the data, is how almost every neural network learns.', 'यह चक्र, डेटा पर हज़ारों बार दोहराया गया, लगभग हर न्यूरल नेटवर्क के सीखने का तरीका है।', 'డేటాపై వేల సార్లు తిరిగే ఈ చక్రమే దాదాపు ప్రతి న్యూరల్ నెట్‌వర్క్ నేర్చుకునే విధానం.'),
      steps: [
        t('Make predictions with the current settings', 'मौजूदा सेटिंग्स से भविष्यवाणी करो', 'ప్రస్తుత సెట్టింగ్‌లతో అంచనాలు వేయండి'),
        t('Measure the loss', 'लॉस मापो', 'లాస్ కొలవండి'),
        t('Work out the gradient (which way is downhill)', 'ग्रेडिएंट निकालो (ढलान किधर है)', 'గ్రేడియెంట్ లెక్కించండి (దిగువ ఏ వైపు)'),
        t('Step the settings a little downhill', 'सेटिंग्स को थोड़ा ढलान की तरफ़ बदलो', 'సెట్టింగ్‌లను కొంచెం దిగువకు మార్చండి'),
      ],
    },
    scene(
      'lab',
      clue('surprised', 'What if the hill has a small dip before the real bottom?', 'अगर पहाड़ी में असली तल से पहले एक छोटा गड्ढा हो तो?', 'అసలు అడుగుకు ముందు కొండలో చిన్న గుంట ఉంటే?'),
      meera('happy', 'Good question. That’s a local minimum. Tricks like momentum help roll through small dips.', 'अच्छा सवाल। वह लोकल मिनिमम है। मोमेंटम जैसी तरकीबें छोटे गड्ढों से निकलने में मदद करती हैं।', 'మంచి ప్రశ్న. అది లోకల్ మినిమమ్. మొమెంటమ్ వంటి ఉపాయాలు చిన్న గుంటలను దాటటానికి సహాయపడతాయి.'),
    ),
    {
      type: 'choose',
      id: 's4-symptom',
      prompt: t('The loss jumps up and down wildly and never settles. What is the most likely fix?', 'लॉस बुरी तरह ऊपर-नीचे होता है और कभी नहीं रुकता। सबसे संभावित हल क्या है?', 'లాస్ బాగా పైకీ కిందికీ ఎగురుతూ ఎప్పుడూ స్థిరపడటం లేదు. అత్యంత సంభావ్య పరిష్కారం ఏమిటి?'),
      hint: t('Think back to the ball that bounced across the hill.', 'पहाड़ी पर उछलती गेंद याद करो।', 'కొండ మీద ఎగిరిన బంతిని గుర్తుచేసుకోండి.'),
      why: t('Wild jumps mean the steps are too big and keep overshooting. A smaller learning rate lets the model settle.', 'बुरी तरह उछलने का मतलब है कदम बहुत बड़े हैं और बार-बार आगे निकल जाते हैं। छोटा लर्निंग रेट मॉडल को टिकने देता है।', 'బాగా ఎగరటం అంటే అడుగులు చాలా పెద్దవి, మళ్ళీ మళ్ళీ దాటిపోతున్నాయి. చిన్న లెర్నింగ్ రేట్ మోడల్ స్థిరపడేలా చేస్తుంది.'),
      options: [t('Lower the learning rate', 'लर्निंग रेट कम करो', 'లెర్నింగ్ రేట్ తగ్గించండి'), t('Raise the learning rate', 'लर्निंग रेट बढ़ाओ', 'లెర్నింగ్ రేట్ పెంచండి'), t('Delete half the data', 'आधा डेटा मिटा दो', 'సగం డేటా తొలగించండి')],
      answer: 0,
    },
  ],
  takeaways: [
    t('Gradient descent lowers the loss by stepping “downhill” again and again.', 'ग्रेडिएंट डिसेंट बार-बार “ढलान की ओर” कदम लेकर लॉस घटाता है।', 'గ్రేడియెంట్ డిసెంట్ మళ్ళీ మళ్ళీ “దిగువకు” అడుగులు వేసి లాస్ తగ్గిస్తుంది.'),
    t('The learning rate is the step size: too small is slow, too big overshoots.', 'लर्निंग रेट कदम का आकार है: बहुत छोटा धीमा, बहुत बड़ा आगे निकल जाता है।', 'లెర్నింగ్ రేట్ అడుగు పరిమాణం: చాలా చిన్నది నెమ్మది, చాలా పెద్దది దాటిపోతుంది.'),
    t('Training is a loop: predict, measure the loss, find the gradient, update.', 'ट्रेनिंग एक चक्र है: भविष्यवाणी, लॉस मापना, ग्रेडिएंट, अपडेट।', 'ట్రైనింగ్ ఒక చక్రం: అంచనా, లాస్ కొలవటం, గ్రేడియెంట్, అప్‌డేట్.'),
  ],
};

export default s4;
