import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Missing data makes unfair guesses: a robot that only saw red apples. */
const k4: Case = {
  id: 'k4-red-apples',
  client: { name: t('Farmer Gopal', 'किसान गोपाल', 'రైతు గోపాల్'), color: '#c98a3a', kind: 'elder' },
  steps: [
    scene(
      'market',
      client('serious', 'My picking robot throws away all my green apples! It says they are not apples.', 'मेरा तोड़ने वाला रोबोट मेरे सारे हरे सेब फेंक देता है! कहता है ये सेब नहीं हैं।', 'నా కోసే రోబో నా పచ్చ యాపిల్స్ అన్నీ పారేస్తోంది! అవి యాపిల్స్ కావంటోంది.'),
      meera('think', 'What pictures did it learn from?', 'उसने किन तस्वीरों से सीखा था?', 'అది ఏ బొమ్మల నుండి నేర్చుకుంది?'),
      client('think', 'Pictures from my neighbour’s farm. He only grows red apples.', 'मेरे पड़ोसी के खेत की तस्वीरों से। वह सिर्फ़ लाल सेब उगाता है।', 'మా పొరుగువాడి పొలం బొమ్మల నుండి. అతను ఎర్ర యాపిల్స్ మాత్రమే పెంచుతాడు.'),
      clue('surprised', 'So the robot thinks apples must be red. Nobody showed it a green one!', 'तो रोबोट सोचता है सेब लाल ही होना चाहिए। किसी ने उसे हरा सेब दिखाया ही नहीं!', 'అంటే యాపిల్ ఎర్రగానే ఉండాలని రోబో అనుకుంటోంది. ఎవరూ దానికి పచ్చది చూపించలేదు!'),
    ),
    {
      type: 'choose',
      id: 'k4-why',
      prompt: t('Why does the robot get green apples wrong?', 'रोबोट हरे सेब पर गलती क्यों करता है?', 'పచ్చ యాపిల్స్ విషయంలో రోబో ఎందుకు తప్పు చేస్తోంది?'),
      hint: t('Look at what was missing from its pictures.', 'देखो उसकी तस्वीरों में क्या नहीं था।', 'దాని బొమ్మల్లో ఏం లేదో చూడండి.'),
      why: t(
        'An AI can only know what its examples show it. If a kind of thing is missing, the AI treats it unfairly.',
        'AI वही जानता है जो उसके उदाहरण उसे दिखाते हैं। अगर किसी तरह की चीज़ छूट जाए, तो AI उसके साथ गलत करता है।',
        'AIకి దాని ఉదాహరణలు చూపించేది మాత్రమే తెలుస్తుంది. ఒక రకం వస్తువు లేకపోతే, AI దానితో అన్యాయంగా ప్రవర్తిస్తుంది.',
      ),
      options: [
        t('Green apples are not real apples', 'हरे सेब असली सेब नहीं हैं', 'పచ్చ యాపిల్స్ నిజమైన యాపిల్స్ కావు'),
        t('It never saw a green apple while learning', 'सीखते समय उसने कभी हरा सेब नहीं देखा', 'నేర్చుకునేటప్పుడు అది ఎప్పుడూ పచ్చ యాపిల్ చూడలేదు'),
        t('The robot is in a bad mood', 'रोबोट का मूड खराब है', 'రోబో మూడ్ బాగోలేదు'),
      ],
      answer: 1,
    },
    {
      type: 'train',
      id: 'k4-train',
      prompt: t('Fix the robot: label every picture, including the green apples, then test it.', 'रोबोट ठीक करो: हर तस्वीर पर नाम लिखो, हरे सेब भी, फिर परखो।', 'రోబోని సరిచేయండి: పచ్చ యాపిల్స్‌తో సహా ప్రతి బొమ్మకు పేరు పెట్టి, పరీక్షించండి.'),
      hint: t('A green apple is still an apple. A red ball is not.', 'हरा सेब भी सेब है। लाल गेंद सेब नहीं है।', 'పచ్చ యాపిల్ కూడా యాపిలే. ఎర్ర బంతి యాపిల్ కాదు.'),
      why: t(
        'Once the robot saw green apples labelled as apples, it learned that colour isn’t what makes an apple. Its guesses became fair.',
        'जब रोबोट ने हरे सेबों को “सेब” नाम के साथ देखा, तो उसने सीखा कि रंग से सेब नहीं बनता। उसके अंदाज़े सही हो गए।',
        'పచ్చ యాపిల్స్‌ని “యాపిల్” అనే పేరుతో చూశాక, రంగు వల్ల యాపిల్ కాదని రోబో నేర్చుకుంది. దాని ఊహలు న్యాయంగా మారాయి.',
      ),
      classes: [t('Not an apple', 'सेब नहीं', 'యాపిల్ కాదు'), t('Apple', 'सेब', 'యాపిల్')],
      items: [
        { emoji: '🍎', f: [1, 1], label: 1 },
        { emoji: '🍏', f: [0, 1], label: 1 },
        { emoji: '🔴', f: [1, 0], label: 0 },
        { emoji: '🍎', f: [0.9, 0.9], label: 1 },
        { emoji: '🍏', f: [0.1, 0.9], label: 1 },
        { emoji: '🎾', f: [0.2, 0], label: 0 },
      ],
      tests: [
        { emoji: '🍏', f: [0.05, 0.95], label: 1 },
        { emoji: '🔴', f: [0.9, 0.05], label: 0 },
        { emoji: '🍎', f: [1, 0.95], label: 1 },
      ],
      goal: 1,
    },
    {
      type: 'sort',
      id: 'k4-fair',
      prompt: t('Which picture sets would teach a fair fruit robot?', 'कौन-से तस्वीरों के सेट एक निष्पक्ष फल-रोबोट सिखाएँगे?', 'ఏ బొమ్మల సెట్లు న్యాయమైన పండ్ల రోబోని నేర్పిస్తాయి?'),
      hint: t('Fair means every kind is included.', 'निष्पक्ष का मतलब हर तरह शामिल है।', 'న్యాయం అంటే ప్రతి రకం ఉండటం.'),
      why: t('A fair set of examples includes every kind of thing the AI will meet. Missing kinds lead to unfair mistakes.', 'निष्पक्ष उदाहरणों में हर वह तरह की चीज़ होती है जिससे AI मिलेगा। छूटी हुई तरह गलत फ़ैसलों की वजह बनती है।', 'న్యాయమైన ఉదాహరణల్లో AI ఎదుర్కొనే ప్రతి రకం ఉంటుంది. లేని రకాలు అన్యాయమైన తప్పులకు దారితీస్తాయి.'),
      bins: [t('Fair', 'निष्पक्ष', 'న్యాయం'), t('Missing something', 'कुछ छूटा है', 'ఏదో లేదు')],
      cards: [
        { text: t('Red, green and yellow apples', 'लाल, हरे और पीले सेब', 'ఎరుపు, ఆకుపచ్చ, పసుపు యాపిల్స్'), bin: 0 },
        { text: t('Only big apples', 'सिर्फ़ बड़े सेब', 'పెద్ద యాపిల్స్ మాత్రమే'), bin: 1 },
        { text: t('Apples in sun, rain and shade', 'धूप, बारिश और छाँव में सेब', 'ఎండ, వాన, నీడలో యాపిల్స్'), bin: 0 },
        { text: t('Only photos taken at noon', 'सिर्फ़ दोपहर में ली गई फ़ोटो', 'మధ్యాహ్నం తీసిన ఫోటోలు మాత్రమే'), bin: 1 },
      ],
    },
    scene(
      'market',
      client('happy', 'It kept every apple today, green and red. My basket is full!', 'आज उसने हर सेब रखा, हरा भी लाल भी। मेरी टोकरी भर गई!', 'ఈరోజు అది ప్రతి యాపిల్‌ని ఉంచింది, పచ్చది ఎర్రది కూడా. నా బుట్ట నిండిపోయింది!'),
      meera('serious', 'Remember: an AI is fair only when its examples are fair.', 'याद रखो: AI तभी निष्पक्ष है जब उसके उदाहरण निष्पक्ष हों।', 'గుర్తుంచుకోండి: ఉదాహరణలు న్యాయంగా ఉన్నప్పుడే AI న్యాయంగా ఉంటుంది.'),
    ),
  ],
  takeaways: [
    t('An AI only knows what its examples show it.', 'AI वही जानता है जो उसके उदाहरण दिखाते हैं।', 'ఉదాహరణలు చూపించేది మాత్రమే AIకి తెలుస్తుంది.'),
    t('If some kinds are missing, the AI makes unfair mistakes. This is called bias.', 'अगर कुछ तरह छूट जाएँ, तो AI गलत फ़ैसले करता है। इसे पक्षपात (बायस) कहते हैं।', 'కొన్ని రకాలు లేకపోతే, AI అన్యాయమైన తప్పులు చేస్తుంది. దీన్ని పక్షపాతం (బయాస్) అంటారు.'),
    t('Fix it by adding fair examples of every kind.', 'हर तरह के निष्पक्ष उदाहरण जोड़कर इसे ठीक करो।', 'ప్రతి రకం న్యాయమైన ఉదాహరణలు జోడించి దీన్ని సరిచేయండి.'),
  ],
};

export default k4;
