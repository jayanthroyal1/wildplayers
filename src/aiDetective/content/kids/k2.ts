import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Learning from labelled examples: teach Clue cats and dogs. */
const k2: Case = {
  id: 'k2-cat-or-dog',
  client: { name: t('Ravi', 'रवि', 'రవి'), color: '#5bb4ff', kind: 'child' },
  steps: [
    scene(
      'home',
      client('surprised', 'Clue called my cat a dog! My cat is very upset.', 'क्लू ने मेरी बिल्ली को कुत्ता कह दिया! मेरी बिल्ली बहुत नाराज़ है।', 'క్లూ నా పిల్లిని కుక్క అంది! నా పిల్లి చాలా కోపంగా ఉంది.'),
      clue('serious', 'Sorry! Nobody ever showed me what a cat looks like.', 'माफ़ करना! किसी ने मुझे कभी नहीं दिखाया कि बिल्ली कैसी दिखती है।', 'క్షమించండి! పిల్లి ఎలా ఉంటుందో ఎవరూ నాకు ఎప్పుడూ చూపించలేదు.'),
      meera('happy', 'Then we teach you, the way AI really learns: with examples that have the right name on them.', 'तो हम तुम्हें सिखाएँगे, जैसे AI सच में सीखता है: सही नाम लिखे उदाहरणों से।', 'అయితే మేము నీకు నేర్పిస్తాం, AI నిజంగా నేర్చుకునే విధంగా: సరైన పేరు ఉన్న ఉదాహరణలతో.'),
    ),
    {
      type: 'train',
      id: 'k2-train',
      prompt: t('Label each picture as Cat or Dog, then test Clue on new pictures.', 'हर तस्वीर पर बिल्ली या कुत्ता लिखो, फिर नई तस्वीरों पर क्लू को परखो।', 'ప్రతి బొమ్మకు పిల్లి లేదా కుక్క అని పేరు పెట్టి, కొత్త బొమ్మలతో క్లూని పరీక్షించండి.'),
      hint: t('Tap a picture once for Cat and twice for Dog.', 'बिल्ली के लिए एक बार टैप करो, कुत्ते के लिए दो बार।', 'పిల్లి కోసం ఒకసారి, కుక్క కోసం రెండుసార్లు నొక్కండి.'),
      why: t(
        'Clue looked at your labelled pictures and found what cats share (pointy ears, small size) and what dogs share. Then it used that to sort pictures it had never seen.',
        'क्लू ने तुम्हारी नाम लिखी तस्वीरें देखीं और पता लगाया कि बिल्लियों में क्या एक जैसा है (नुकीले कान, छोटा आकार) और कुत्तों में क्या। फिर उसी से उसने वे तस्वीरें छाँटीं जो उसने कभी नहीं देखी थीं।',
        'క్లూ మీరు పేర్లు పెట్టిన బొమ్మలు చూసి, పిల్లుల్లో ఏది ఒకేలా ఉంటుందో (మొనదేలిన చెవులు, చిన్న పరిమాణం), కుక్కల్లో ఏది ఒకేలా ఉంటుందో కనుక్కుంది. దాంతో ఎప్పుడూ చూడని బొమ్మలను వేరు చేసింది.',
      ),
      classes: [t('Cat', 'बिल्ली', 'పిల్లి'), t('Dog', 'कुत्ता', 'కుక్క')],
      items: [
        { emoji: '🐱', f: [0.9, 0.2], label: 0 },
        { emoji: '🐶', f: [0.3, 0.6], label: 1 },
        { emoji: '🐈', f: [0.85, 0.3], label: 0 },
        { emoji: '🐕', f: [0.2, 0.8], label: 1 },
        { emoji: '🐈‍⬛', f: [0.9, 0.25], label: 0 },
        { emoji: '🦮', f: [0.25, 0.85], label: 1 },
      ],
      tests: [
        { emoji: '😺', f: [0.88, 0.22], label: 0 },
        { emoji: '🐩', f: [0.35, 0.55], label: 1 },
        { emoji: '😼', f: [0.8, 0.28], label: 0 },
        { emoji: '🐕‍🦺', f: [0.22, 0.75], label: 1 },
      ],
      goal: 1,
    },
    scene(
      'home',
      clue('happy', 'I got them all right! Your cat is a cat. Sorry, cat.', 'मैंने सब सही किए! तुम्हारी बिल्ली बिल्ली ही है। माफ़ करना, बिल्ली।', 'అన్నీ సరిగ్గా చెప్పాను! నీ పిల్లి పిల్లే. క్షమించు, పిల్లీ.'),
      meera('think', 'Good. But what if we had shown Clue only two pictures?', 'बढ़िया। पर अगर हम क्लू को सिर्फ़ दो तस्वीरें दिखाते तो?', 'బాగుంది. కానీ మనం క్లూకి రెండు బొమ్మలే చూపిస్తే?'),
    ),
    {
      type: 'choose',
      id: 'k2-more',
      prompt: t('Why does Clue need many examples, not just one or two?', 'क्लू को एक-दो नहीं, बहुत सारे उदाहरण क्यों चाहिए?', 'క్లూకి ఒకటి రెండు కాకుండా చాలా ఉదాహరణలు ఎందుకు కావాలి?'),
      hint: t('Cats come in many colours and sizes.', 'बिल्लियाँ कई रंगों और आकारों की होती हैं।', 'పిల్లులు చాలా రంగుల్లో, పరిమాణాల్లో ఉంటాయి.'),
      why: t(
        'With more examples, Clue sees how different cats can look and still be cats, so it guesses better on new ones.',
        'ज़्यादा उदाहरणों से क्लू देखता है कि बिल्लियाँ कितनी अलग दिख सकती हैं और फिर भी बिल्ली होती हैं, इसलिए वह नई तस्वीरों पर बेहतर अंदाज़ा लगाता है।',
        'ఎక్కువ ఉదాహరణలతో, పిల్లులు ఎంత వేరుగా కనిపించినా పిల్లులే అని క్లూ చూస్తుంది, అందుకే కొత్తవాటిపై బాగా ఊహిస్తుంది.',
      ),
      options: [
        t('So it can see all the different ways cats and dogs can look', 'ताकि वह देख सके कि बिल्लियाँ और कुत्ते कितनी तरह के दिख सकते हैं', 'పిల్లులు, కుక్కలు ఎన్ని రకాలుగా కనిపించవచ్చో చూడటానికి'),
        t('So its battery lasts longer', 'ताकि उसकी बैटरी ज़्यादा चले', 'దాని బ్యాటరీ ఎక్కువసేపు రావటానికి'),
        t('Because robots like pictures', 'क्योंकि रोबोट को तस्वीरें पसंद हैं', 'రోబోలకు బొమ్మలంటే ఇష్టం కాబట్టి'),
      ],
      answer: 0,
    },
    {
      type: 'order',
      id: 'k2-order',
      prompt: t('Put the steps of teaching an AI in order.', 'AI को सिखाने के कदम सही क्रम में लगाओ।', 'AIకి నేర్పించే అడుగులను క్రమంలో పెట్టండి.'),
      hint: t('You can’t test before you teach.', 'सिखाने से पहले परखा नहीं जा सकता।', 'నేర్పించక ముందు పరీక్షించలేం.'),
      why: t(
        'Collect examples, give each the right name, let the AI learn, then test it on new things it has never seen. That is how every AI is taught.',
        'उदाहरण इकट्ठे करो, हर एक को सही नाम दो, AI को सीखने दो, फिर उसे नई चीज़ों पर परखो जो उसने कभी नहीं देखीं। हर AI ऐसे ही सिखाया जाता है।',
        'ఉదాహరణలు సేకరించి, ప్రతిదానికీ సరైన పేరు పెట్టి, AIని నేర్చుకోనివ్వండి, తర్వాత అది ఎప్పుడూ చూడని కొత్తవాటితో పరీక్షించండి. ప్రతి AI ఇలాగే నేర్చుకుంటుంది.',
      ),
      steps: [
        t('Collect lots of pictures', 'ढेर सारी तस्वीरें इकट्ठी करो', 'చాలా బొమ్మలు సేకరించండి'),
        t('Name each one: cat or dog', 'हर एक का नाम लिखो: बिल्ली या कुत्ता', 'ప్రతిదానికీ పేరు పెట్టండి: పిల్లి లేదా కుక్క'),
        t('Let the AI learn from them', 'AI को उनसे सीखने दो', 'వాటి నుండి AIని నేర్చుకోనివ్వండి'),
        t('Test it on new pictures', 'नई तस्वीरों पर परखो', 'కొత్త బొమ్మలతో పరీక్షించండి'),
      ],
    },
  ],
  takeaways: [
    t('AI learns from examples that have the right name (a label) on them.', 'AI उन उदाहरणों से सीखता है जिन पर सही नाम (लेबल) लिखा हो।', 'సరైన పేరు (లేబుల్) ఉన్న ఉదాహరణల నుండి AI నేర్చుకుంటుంది.'),
    t('More, and more varied, examples make better guesses.', 'ज़्यादा और अलग-अलग उदाहरण बेहतर अंदाज़े देते हैं।', 'ఎక్కువ, రకరకాల ఉదాహరణలు మంచి ఊహలను ఇస్తాయి.'),
    t('We test an AI on new things it has never seen.', 'AI को हम उन नई चीज़ों पर परखते हैं जो उसने कभी नहीं देखीं।', 'AIని అది ఎప్పుడూ చూడని కొత్తవాటితో పరీక్షిస్తాం.'),
  ],
};

export default k2;
