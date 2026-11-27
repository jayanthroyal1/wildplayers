import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Predictions are guesses with a chance attached, and can be wrong. */
const k5: Case = {
  id: 'k5-guessing-game',
  client: { name: t('Coach Salma', 'कोच सलमा', 'కోచ్ సల్మా'), color: '#ff7a45', kind: 'adult' },
  steps: [
    scene(
      'street',
      client('serious', 'The weather robot said “no rain” and we planned the school match. It poured!', 'मौसम रोबोट ने कहा “बारिश नहीं” और हमने स्कूल का मैच रखा। झमाझम बारिश हुई!', 'వాతావరణ రోబో “వాన పడదు” అంది, మేము స్కూల్ మ్యాచ్ పెట్టాం. కుండపోత వాన పడింది!'),
      clue('think', 'Did the robot lie?', 'क्या रोबोट ने झूठ बोला?', 'రోబో అబద్ధం చెప్పిందా?'),
      meera('happy', 'No. AI doesn’t know the future. It makes a guess from patterns, called a prediction, and guesses can be wrong.', 'नहीं। AI भविष्य नहीं जानता। वह पैटर्न से अंदाज़ा लगाता है, जिसे भविष्यवाणी कहते हैं, और अंदाज़े गलत हो सकते हैं।', 'లేదు. AIకి భవిష్యత్తు తెలియదు. అది నమూనాల నుండి ఒక ఊహ చేస్తుంది, దాన్ని అంచనా అంటారు, ఊహలు తప్పు కావచ్చు.'),
    ),
    {
      type: 'next',
      id: 'k5-weather',
      prompt: t('The robot shows its chances for tomorrow. What should it say?', 'रोबोट कल के लिए अपनी संभावनाएँ दिखाता है। उसे क्या कहना चाहिए?', 'రోబో రేపటికి తన అవకాశాలు చూపిస్తోంది. అది ఏం చెప్పాలి?'),
      hint: t('Pick the one with the biggest chance.', 'सबसे बड़ी संभावना वाला चुनो।', 'అత్యధిక అవకాశం ఉన్నదాన్ని ఎంచుకోండి.'),
      why: t(
        'A prediction picks the most likely answer. But a 60% chance of sun still means rain can happen 4 times out of 10.',
        'भविष्यवाणी सबसे संभावित जवाब चुनती है। पर 60% धूप की संभावना का मतलब है कि 10 में से 4 बार बारिश हो सकती है।',
        'అంచనా ఎక్కువ అవకాశం ఉన్న సమాధానాన్ని ఎంచుకుంటుంది. కానీ 60% ఎండ అవకాశం అంటే 10లో 4 సార్లు వాన పడవచ్చు.',
      ),
      context: t('Tomorrow the weather will be…', 'कल का मौसम होगा…', 'రేపటి వాతావరణం…'),
      options: [
        { word: t('sunny ☀️', 'धूप ☀️', 'ఎండ ☀️'), p: 0.6 },
        { word: t('rainy 🌧️', 'बारिश 🌧️', 'వాన 🌧️'), p: 0.35 },
        { word: t('snowy ❄️', 'बर्फ़ ❄️', 'మంచు ❄️'), p: 0.05 },
      ],
      answer: 0,
    },
    {
      type: 'choose',
      id: 'k5-chance',
      prompt: t('The robot says “70% chance of rain”. What does that mean?', 'रोबोट कहता है “70% बारिश की संभावना”। इसका क्या मतलब है?', 'రోబో “70% వాన అవకాశం” అంటోంది. దాని అర్థం ఏమిటి?'),
      hint: t('Think of 10 days that look just like tomorrow.', 'कल जैसे दिखने वाले 10 दिन सोचो।', 'రేపటిలాగే ఉండే 10 రోజులు ఆలోచించండి.'),
      why: t(
        'On days like this, it rained about 7 times out of 10. So rain is likely, but not certain. Take an umbrella and have a backup plan.',
        'ऐसे दिनों में लगभग 10 में से 7 बार बारिश हुई। तो बारिश की उम्मीद है, पर पक्का नहीं। छाता लो और दूसरा प्लान भी रखो।',
        'ఇలాంటి రోజుల్లో 10లో దాదాపు 7 సార్లు వాన పడింది. కాబట్టి వాన పడే అవకాశం ఎక్కువ, కానీ ఖచ్చితం కాదు. గొడుగు తీసుకెళ్ళి, ఇంకో ప్లాన్ కూడా ఉంచుకోండి.',
      ),
      options: [
        t('It will rain for sure', 'पक्का बारिश होगी', 'ఖచ్చితంగా వాన పడుతుంది'),
        t('On days like this, it rained about 7 times out of 10', 'ऐसे दिनों में लगभग 10 में से 7 बार बारिश हुई', 'ఇలాంటి రోజుల్లో 10లో దాదాపు 7 సార్లు వాన పడింది'),
        t('It will rain for 70 minutes', '70 मिनट बारिश होगी', '70 నిమిషాలు వాన పడుతుంది'),
      ],
      answer: 1,
    },
    {
      type: 'sort',
      id: 'k5-sort',
      prompt: t('Which are guesses (predictions) and which are facts?', 'कौन-से अंदाज़े (भविष्यवाणी) हैं और कौन-से तथ्य?', 'ఏవి ఊహలు (అంచనాలు), ఏవి వాస్తవాలు?'),
      hint: t('A fact already happened or is always true.', 'तथ्य हो चुका है या हमेशा सच है।', 'వాస్తవం ఇప్పటికే జరిగింది లేదా ఎప్పుడూ నిజం.'),
      why: t('AI is great at guesses about what might happen. Treat its guesses as helpful, not as promises.', 'AI यह अंदाज़ा लगाने में बहुत अच्छा है कि क्या हो सकता है। उसके अंदाज़ों को मददगार मानो, वादा नहीं।', 'ఏం జరగవచ్చో ఊహించటంలో AI చాలా బాగా పనిచేస్తుంది. దాని ఊహలను సహాయంగా చూడండి, వాగ్దానాలుగా కాదు.'),
      bins: [t('Guess', 'अंदाज़ा', 'ఊహ'), t('Fact', 'तथ्य', 'వాస్తవం')],
      cards: [
        { text: t('You will like this song', 'तुम्हें यह गाना पसंद आएगा', 'మీకు ఈ పాట నచ్చుతుంది'), bin: 0 },
        { text: t('Today is Monday', 'आज सोमवार है', 'ఈరోజు సోమవారం'), bin: 1 },
        { text: t('The bus will be 5 minutes late', 'बस 5 मिनट देर से आएगी', 'బస్సు 5 నిమిషాలు ఆలస్యంగా వస్తుంది'), bin: 0 },
        { text: t('Water boils when it is hot enough', 'पानी काफ़ी गर्म होने पर उबलता है', 'తగినంత వేడెక్కితే నీళ్ళు మరుగుతాయి'), bin: 1 },
      ],
    },
    scene(
      'street',
      client('happy', 'Next time I’ll check the chance, and keep the indoor hall ready just in case.', 'अगली बार मैं संभावना देखूँगी, और एहतियात के लिए इनडोर हॉल तैयार रखूँगी।', 'ఈసారి అవకాశం చూస్తాను, ఎందుకైనా మంచిదని ఇండోర్ హాల్ కూడా సిద్ధంగా ఉంచుతాను.'),
      clue('happy', 'Smart plan, coach! Guess, but be ready.', 'समझदार प्लान, कोच! अंदाज़ा लगाओ, पर तैयार रहो।', 'తెలివైన ప్లాన్, కోచ్! ఊహించు, కానీ సిద్ధంగా ఉండు.'),
    ),
  ],
  takeaways: [
    t('AI predictions are guesses from patterns, not promises.', 'AI की भविष्यवाणी पैटर्न से लगाया अंदाज़ा है, वादा नहीं।', 'AI అంచనాలు నమూనాల నుండి వచ్చిన ఊహలు, వాగ్దానాలు కావు.'),
    t('A chance like 70% means “likely”, not “certain”.', '70% जैसी संभावना का मतलब “शायद” है, “पक्का” नहीं।', '70% లాంటి అవకాశం అంటే “అవకాశం ఎక్కువ”, “ఖచ్చితం” కాదు.'),
    t('Use AI guesses to plan, and keep a backup.', 'योजना बनाने में AI के अंदाज़े इस्तेमाल करो, और दूसरा रास्ता भी रखो।', 'ప్లాన్ చేయటానికి AI ఊహలు వాడండి, ఇంకో మార్గం కూడా ఉంచుకోండి.'),
  ],
};

export default k5;
