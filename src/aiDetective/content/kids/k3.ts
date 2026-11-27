import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Features and patterns: sorting the market's fruit. */
const k3: Case = {
  id: 'k3-fruit-basket',
  client: { name: t('Lakshmi aunty', 'लक्ष्मी आंटी', 'లక్ష్మి ఆంటీ'), color: '#3fae5a', kind: 'elder' },
  steps: [
    scene(
      'market',
      client('surprised', 'A goat knocked over my stall and all the fruit is mixed up! My sorting robot is confused.', 'एक बकरी ने मेरा ठेला गिरा दिया और सारे फल मिल गए! मेरा छाँटने वाला रोबोट उलझ गया है।', 'ఒక మేక నా బండిని పడేసింది, పండ్లన్నీ కలిసిపోయాయి! నా వేరు చేసే రోబో అయోమయంలో ఉంది.'),
      meera('think', 'To sort things, an AI looks at clues called features: colour, shape, size.', 'चीज़ें छाँटने के लिए AI सुरागों को देखता है जिन्हें फ़ीचर कहते हैं: रंग, आकार, साइज़।', 'వస్తువులను వేరు చేయటానికి AI ఫీచర్లు అనే ఆధారాలు చూస్తుంది: రంగు, ఆకారం, పరిమాణం.'),
      clue('happy', 'Features! Like how a banana is long and yellow.', 'फ़ीचर! जैसे केला लंबा और पीला होता है।', 'ఫీచర్లు! అరటిపండు పొడవుగా, పసుపుగా ఉన్నట్టు.'),
    ),
    {
      type: 'sort',
      id: 'k3-sort',
      prompt: t('Sort the fruit by its colour.', 'फलों को रंग के हिसाब से छाँटो।', 'పండ్లను రంగు ప్రకారం వేరు చేయండి.'),
      hint: t('Think of the colour when the fruit is ripe.', 'पके फल का रंग सोचो।', 'పండిన పండు రంగు ఆలోచించండి.'),
      why: t(
        'You used one feature, colour, to put things in groups. AI does the same, but it can use many features at once.',
        'तुमने एक फ़ीचर, रंग, से चीज़ों को समूहों में बाँटा। AI भी यही करता है, पर वह एक साथ कई फ़ीचर इस्तेमाल कर सकता है।',
        'మీరు ఒకే ఫీచర్, రంగు, వాడి వస్తువులను గుంపులుగా చేశారు. AI కూడా అదే చేస్తుంది, కానీ ఒకేసారి చాలా ఫీచర్లు వాడగలదు.',
      ),
      bins: [t('Red', 'लाल', 'ఎరుపు'), t('Yellow', 'पीला', 'పసుపు'), t('Green', 'हरा', 'ఆకుపచ్చ')],
      cards: [
        { text: t('🍓 Strawberry', '🍓 स्ट्रॉबेरी', '🍓 స్ట్రాబెర్రీ'), bin: 0 },
        { text: t('🍌 Banana', '🍌 केला', '🍌 అరటిపండు'), bin: 1 },
        { text: t('🍉 Watermelon skin', '🍉 तरबूज़ का छिलका', '🍉 పుచ్చకాయ తొక్క'), bin: 2 },
        { text: t('🍒 Cherry', '🍒 चेरी', '🍒 చెర్రీ'), bin: 0 },
        { text: t('🍋 Lemon', '🍋 नींबू', '🍋 నిమ్మకాయ'), bin: 1 },
        { text: t('🍐 Pear', '🍐 नाशपाती', '🍐 బేరిపండు'), bin: 2 },
      ],
    },
    scene(
      'market',
      clue('think', 'But a red apple and a red tomato have the same colour. How do I tell them apart?', 'पर लाल सेब और लाल टमाटर का रंग एक है। मैं उन्हें अलग कैसे करूँ?', 'కానీ ఎర్ర యాపిల్, ఎర్ర టమాటా ఒకే రంగు. వాటిని ఎలా వేరు చేయాలి?'),
      meera('happy', 'Use another feature. One clue is rarely enough.', 'कोई और फ़ीचर इस्तेमाल करो। एक सुराग अक्सर काफ़ी नहीं होता।', 'ఇంకో ఫీచర్ వాడు. ఒక్క ఆధారం సాధారణంగా సరిపోదు.'),
    ),
    {
      type: 'choose',
      id: 'k3-feature',
      prompt: t('Which feature best tells a red apple from a red tomato?', 'लाल सेब और लाल टमाटर में फ़र्क करने का सबसे अच्छा फ़ीचर कौन-सा है?', 'ఎర్ర యాపిల్‌ని ఎర్ర టమాటా నుండి వేరు చేయటానికి ఉత్తమ ఫీచర్ ఏది?'),
      hint: t('Colour is the same, so it can’t be colour.', 'रंग एक है, तो रंग नहीं हो सकता।', 'రంగు ఒకటే, కాబట్టి రంగు కాదు.'),
      why: t(
        'When one feature is the same, AI needs a different one. Feeling hard or soft inside splits apples from tomatoes.',
        'जब एक फ़ीचर एक जैसा हो, तो AI को दूसरा चाहिए। अंदर से सख़्त या नरम होना सेब और टमाटर को अलग कर देता है।',
        'ఒక ఫీచర్ ఒకేలా ఉంటే, AIకి వేరేది కావాలి. లోపల గట్టిగా ఉందా మెత్తగా ఉందా అనేది యాపిల్‌ని టమాటా నుండి వేరు చేస్తుంది.',
      ),
      options: [
        t('Colour', 'रंग', 'రంగు'),
        t('Hard or soft inside', 'अंदर से सख़्त या नरम', 'లోపల గట్టిగానా మెత్తగానా'),
        t('Which shop it came from', 'किस दुकान से आया', 'ఏ కొట్టు నుండి వచ్చింది'),
      ],
      answer: 1,
    },
    {
      type: 'match',
      id: 'k3-match',
      prompt: t('Match each fruit to the feature that gives it away.', 'हर फल को उस फ़ीचर से मिलाओ जो उसे पहचानने में मदद करे।', 'ప్రతి పండును దాన్ని గుర్తుపట్టించే ఫీచర్‌తో జతచేయండి.'),
      hint: t('Think of the one thing you notice first.', 'वह एक चीज़ सोचो जो सबसे पहले दिखती है।', 'మొదట గమనించే ఒక్క విషయం ఆలోచించండి.'),
      why: t('Good features make sorting easy. Choosing them well is a big part of building AI.', 'अच्छे फ़ीचर छाँटना आसान बनाते हैं। उन्हें अच्छे से चुनना AI बनाने का बड़ा हिस्सा है।', 'మంచి ఫీచర్లు వేరు చేయటాన్ని సులభం చేస్తాయి. వాటిని బాగా ఎంచుకోవటం AI తయారీలో పెద్ద భాగం.'),
      pairs: [
        [t('🍍 Pineapple', '🍍 अनानास', '🍍 అనాస'), t('Spiky skin', 'काँटेदार छिलका', 'ముళ్ళ తొక్క')],
        [t('🍇 Grapes', '🍇 अंगूर', '🍇 ద్రాక్ష'), t('Grow in bunches', 'गुच्छों में उगते हैं', 'గుత్తులుగా పెరుగుతాయి')],
        [t('🥥 Coconut', '🥥 नारियल', '🥥 కొబ్బరికాయ'), t('Hairy and very hard', 'रेशेदार और बहुत सख़्त', 'పీచుగా, చాలా గట్టిగా')],
      ],
    },
    scene(
      'market',
      client('happy', 'My stall is sorted again. Thank you, detectives!', 'मेरा ठेला फिर से सज गया। धन्यवाद, डिटेक्टिव!', 'నా బండి మళ్ళీ సర్దుకుంది. ధన్యవాదాలు, డిటెక్టివ్‌లూ!'),
      clue('happy', 'Features are my favourite clues now.', 'अब फ़ीचर मेरे पसंदीदा सुराग हैं।', 'ఇప్పుడు ఫీచర్లే నాకు ఇష్టమైన ఆధారాలు.'),
    ),
  ],
  takeaways: [
    t('AI sorts things by looking at features like colour, shape and size.', 'AI रंग, आकार और साइज़ जैसे फ़ीचर देखकर चीज़ें छाँटता है।', 'AI రంగు, ఆకారం, పరిమాణం వంటి ఫీచర్లు చూసి వస్తువులను వేరు చేస్తుంది.'),
    t('One feature is often not enough; AI uses several together.', 'एक फ़ीचर अक्सर काफ़ी नहीं होता; AI कई एक साथ इस्तेमाल करता है।', 'ఒక్క ఫీచర్ తరచుగా సరిపోదు; AI చాలావాటిని కలిపి వాడుతుంది.'),
    t('Finding patterns in features is how AI makes groups.', 'फ़ीचर में पैटर्न ढूँढकर ही AI समूह बनाता है।', 'ఫీచర్లలో నమూనాలు కనుక్కోవటం ద్వారానే AI గుంపులు చేస్తుంది.'),
  ],
};

export default k3;
