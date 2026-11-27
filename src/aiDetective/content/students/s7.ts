import type { Case } from '../../types';
import { clue, meera, note, scene, t } from '../helpers';

/** The artificial neuron: weights, bias, activation; layers make a network. */
const s7: Case = {
  id: 's7-the-neuron',
  client: { name: t('Clue', 'क्लू', 'క్లూ'), color: '#8f6bff', kind: 'adult' },
  steps: [
    scene(
      'lab',
      clue('think', 'Detective, what am I actually made of? I want to see inside my own head.', 'डिटेक्टिव, मैं असल में किससे बना हूँ? मैं अपने दिमाग के अंदर देखना चाहता हूँ।', 'డిటెక్టివ్, నేను నిజంగా దేనితో తయారయ్యాను? నా తల లోపల చూడాలనుంది.'),
      meera('happy', 'Neurons. Each one takes some numbers in, multiplies each by a weight, adds them up with a bias, and passes the total through a switch called an activation.', 'न्यूरॉन। हर एक कुछ संख्याएँ लेता है, हर एक को एक वज़न से गुणा करता है, बायस के साथ जोड़ता है, और कुल को एक स्विच से गुज़ारता है जिसे एक्टिवेशन कहते हैं।', 'న్యూరాన్లు. ప్రతిదీ కొన్ని సంఖ్యలు తీసుకుని, ప్రతిదాన్ని ఒక బరువుతో గుణించి, బయాస్‌తో కలిపి, మొత్తాన్ని యాక్టివేషన్ అనే స్విచ్ ద్వారా పంపుతుంది.'),
      note('output = activation(w₁·x₁ + w₂·x₂ + b)', 'आउटपुट = एक्टिवेशन(w₁·x₁ + w₂·x₂ + b)', 'అవుట్‌పుట్ = యాక్టివేషన్(w₁·x₁ + w₂·x₂ + b)'),
    ),
    {
      type: 'order',
      id: 's7-order',
      prompt: t('Put what one neuron does in order.', 'एक न्यूरॉन जो करता है उसे क्रम में लगाओ।', 'ఒక న్యూరాన్ చేసేదాన్ని క్రమంలో పెట్టండి.'),
      hint: t('Multiply first, switch last.', 'पहले गुणा, आखिर में स्विच।', 'ముందు గుణకారం, చివర స్విచ్.'),
      why: t('Weights say how much each input matters, the bias shifts the total, and the activation decides how strongly the neuron “fires”.', 'वज़न बताते हैं हर इनपुट कितना मायने रखता है, बायस कुल को खिसकाता है, और एक्टिवेशन तय करता है न्यूरॉन कितनी ज़ोर से “फ़ायर” करे।', 'బరువులు ప్రతి ఇన్‌పుట్ ఎంత ముఖ్యమో చెబుతాయి, బయాస్ మొత్తాన్ని జరుపుతుంది, యాక్టివేషన్ న్యూరాన్ ఎంత బలంగా “ఫైర్” అవ్వాలో నిర్ణయిస్తుంది.'),
      steps: [
        t('Take the inputs', 'इनपुट लो', 'ఇన్‌పుట్‌లు తీసుకోండి'),
        t('Multiply each by its weight', 'हर एक को उसके वज़न से गुणा करो', 'ప్రతిదాన్ని దాని బరువుతో గుణించండి'),
        t('Add them up, plus the bias', 'सबको जोड़ो, और बायस भी', 'అన్నీ కలిపి, బయాస్ కూడా కలపండి'),
        t('Pass the sum through the activation', 'योग को एक्टिवेशन से गुज़ारो', 'మొత్తాన్ని యాక్టివేషన్ ద్వారా పంపండి'),
      ],
    },
    {
      type: 'choose',
      id: 's7-calc',
      prompt: t('Inputs 2 and 3, weights 0.5 and 1, bias −1, activation ReLU (negative → 0). What comes out?', 'इनपुट 2 और 3, वज़न 0.5 और 1, बायस −1, एक्टिवेशन ReLU (नेगेटिव → 0)। क्या निकलेगा?', 'ఇన్‌పుట్‌లు 2, 3, బరువులు 0.5, 1, బయాస్ −1, యాక్టివేషన్ ReLU (నెగెటివ్ → 0). ఏం వస్తుంది?'),
      hint: t('2×0.5 + 3×1 − 1 = ?', '2×0.5 + 3×1 − 1 = ?', '2×0.5 + 3×1 − 1 = ?'),
      why: t('1 + 3 − 1 = 3, and ReLU keeps positive numbers as they are. That’s one neuron. A network is thousands of these in layers.', '1 + 3 − 1 = 3, और ReLU पॉज़िटिव संख्या को वैसे ही रखता है। यह एक न्यूरॉन है। नेटवर्क में परतों में ऐसे हज़ारों होते हैं।', '1 + 3 − 1 = 3, ReLU పాజిటివ్ సంఖ్యలను అలాగే ఉంచుతుంది. అది ఒక న్యూరాన్. నెట్‌వర్క్‌లో పొరలుగా ఇలాంటివి వేలు ఉంటాయి.'),
      options: [t('3', '3', '3'), t('5', '5', '5'), t('0', '0', '0'), t('−1', '−1', '−1')],
      answer: 0,
    },
    {
      type: 'train',
      id: 's7-train',
      prompt: t('A single neuron can learn a straight boundary. Train it to tell ripe (red) from unripe (blue) mangoes by colour and softness.', 'एक अकेला न्यूरॉन सीधी सीमा सीख सकता है। उसे रंग और नरमी से पके (लाल) और कच्चे (नीले) आम पहचानना सिखाओ।', 'ఒక్క న్యూరాన్ సరళ సరిహద్దు నేర్చుకోగలదు. రంగు, మెత్తదనం ఆధారంగా పండిన (ఎరుపు), పచ్చి (నీలం) మామిడిపండ్లను గుర్తించేలా దానికి శిక్షణ ఇవ్వండి.'),
      hint: t('Keep training; each mistake moves the weights.', 'ट्रेन करते रहो; हर गलती वज़न बदलती है।', 'శిక్షణ ఇస్తూనే ఉండండి; ప్రతి తప్పు బరువులను మారుస్తుంది.'),
      why: t('Training adjusted the weights and bias, which moved and turned the boundary line. A neuron with a step activation is exactly a perceptron.', 'ट्रेनिंग ने वज़न और बायस बदले, जिससे सीमा रेखा खिसकी और घूमी। स्टेप एक्टिवेशन वाला न्यूरॉन ठीक एक परसेप्ट्रॉन है।', 'ట్రైనింగ్ బరువులు, బయాస్‌ను సరిచేసింది, దాంతో సరిహద్దు రేఖ జరిగింది, తిరిగింది. స్టెప్ యాక్టివేషన్ ఉన్న న్యూరాన్ సరిగ్గా పర్సెప్ట్రాన్.'),
      classes: [t('Unripe', 'कच्चा', 'పచ్చి'), t('Ripe', 'पका', 'పండినది')],
      points: [
        [0.15, 0.1, 0],
        [0.25, 0.3, 0],
        [0.1, 0.45, 0],
        [0.4, 0.15, 0],
        [0.3, 0.55, 0],
        [0.75, 0.6, 1],
        [0.6, 0.85, 1],
        [0.9, 0.4, 1],
        [0.85, 0.85, 1],
        [0.55, 0.7, 1],
      ],
      goal: 1,
    },
    scene(
      'lab',
      clue('surprised', 'But what about a pattern no straight line can split, like a ring of dots inside another ring?', 'पर ऐसे पैटर्न का क्या जिसे कोई सीधी रेखा नहीं बाँट सकती, जैसे बिंदुओं का एक घेरा दूसरे घेरे के अंदर?', 'కానీ ఏ సరళ రేఖా విభజించలేని నమూనా సంగతేంటి, ఒక చుక్కల వలయం ఇంకో వలయం లోపల ఉన్నట్టు?'),
      meera('happy', 'Stack neurons in layers. Each layer bends the space a little, so together they can draw curves. That depth is what “deep” learning means.', 'न्यूरॉन को परतों में रखो। हर परत जगह को थोड़ा मोड़ती है, तो मिलकर वे वक्र बना सकते हैं। यही गहराई “डीप” लर्निंग का मतलब है।', 'న్యూరాన్లను పొరలుగా పేర్చండి. ప్రతి పొర స్థలాన్ని కొంచెం వంచుతుంది, కలిసి అవి వంపులు గీయగలవు. ఆ లోతే “డీప్” లెర్నింగ్ అంటే.'),
    ),
    {
      type: 'match',
      id: 's7-match',
      prompt: t('Match each part of a neural network to its job.', 'न्यूरल नेटवर्क के हर हिस्से को उसके काम से मिलाओ।', 'న్యూరల్ నెట్‌వర్క్ ప్రతి భాగాన్ని దాని పనితో జతచేయండి.'),
      hint: t('Without activations, many layers act like one straight line.', 'एक्टिवेशन के बिना कई परतें एक सीधी रेखा की तरह काम करती हैं।', 'యాక్టివేషన్లు లేకుండా చాలా పొరలు ఒకే సరళ రేఖలా పనిచేస్తాయి.'),
      why: t('Weights store what was learned, hidden layers build features step by step, and non-linear activations let the network bend its decisions.', 'वज़न सीखी चीज़ें रखते हैं, छिपी परतें कदम-दर-कदम फ़ीचर बनाती हैं, और नॉन-लीनियर एक्टिवेशन नेटवर्क को फ़ैसले मोड़ने देते हैं।', 'బరువులు నేర్చుకున్నది దాచుకుంటాయి, హిడెన్ పొరలు అడుగడుగునా ఫీచర్లు నిర్మిస్తాయి, నాన్-లీనియర్ యాక్టివేషన్లు నెట్‌వర్క్ నిర్ణయాలను వంచనిస్తాయి.'),
      pairs: [
        [t('Weights', 'वज़न', 'బరువులు'), t('Store what the network learned', 'नेटवर्क की सीखी चीज़ें रखते हैं', 'నెట్‌వర్క్ నేర్చుకున్నది దాచుకుంటాయి')],
        [t('Hidden layers', 'छिपी परतें', 'హిడెన్ పొరలు'), t('Build features from simpler ones', 'सरल फ़ीचर से नए फ़ीचर बनाती हैं', 'సులభమైనవాటి నుండి ఫీచర్లు నిర్మిస్తాయి')],
        [t('Activation (like ReLU)', 'एक्टिवेशन (जैसे ReLU)', 'యాక్టివేషన్ (ReLU లాంటివి)'), t('Lets the network draw curves', 'नेटवर्क को वक्र बनाने देता है', 'నెట్‌వర్క్ వంపులు గీసేలా చేస్తుంది')],
      ],
    },
  ],
  takeaways: [
    t('A neuron multiplies inputs by weights, adds a bias, and applies an activation.', 'न्यूरॉन इनपुट को वज़न से गुणा करता है, बायस जोड़ता है, और एक्टिवेशन लगाता है।', 'న్యూరాన్ ఇన్‌పుట్‌లను బరువులతో గుణించి, బయాస్ కలిపి, యాక్టివేషన్ వర్తింపజేస్తుంది.'),
    t('Training changes the weights and bias to reduce the loss.', 'ट्रेनिंग लॉस घटाने के लिए वज़न और बायस बदलती है।', 'లాస్ తగ్గించటానికి ట్రైనింగ్ బరువులు, బయాస్‌ను మారుస్తుంది.'),
    t('Layers of neurons with non-linear activations can learn curved, complex patterns.', 'नॉन-लीनियर एक्टिवेशन वाली न्यूरॉन की परतें घुमावदार, जटिल पैटर्न सीख सकती हैं।', 'నాన్-లీనియర్ యాక్టివేషన్లతో ఉన్న న్యూరాన్ పొరలు వంపులున్న, సంక్లిష్ట నమూనాలు నేర్చుకోగలవు.'),
  ],
};

export default s7;
