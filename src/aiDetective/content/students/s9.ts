import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Tokens, embeddings, next-word prediction and attention. */
const s9: Case = {
  id: 's9-words-to-numbers',
  client: { name: t('Ananya, a college student', 'अनन्या, कॉलेज छात्रा', 'అనన్య, కాలేజీ విద్యార్థిని'), color: '#e84f9c', kind: 'adult' },
  steps: [
    scene(
      'lab',
      client('think', 'Computers only understand numbers. So how does a chatbot understand my words?', 'कंप्यूटर सिर्फ़ संख्याएँ समझते हैं। तो चैटबॉट मेरे शब्द कैसे समझता है?', 'కంప్యూటర్లకు సంఖ్యలు మాత్రమే అర్థమవుతాయి. అయితే చాట్‌బాట్‌కి నా మాటలు ఎలా అర్థమవుతాయి?'),
      meera('happy', 'Step one: cut the text into tokens: whole words or pieces of words. Each token gets an ID number.', 'पहला कदम: लेख को टोकन में काटो: पूरे शब्द या शब्दों के टुकड़े। हर टोकन को एक ID नंबर मिलता है।', 'మొదటి అడుగు: రచనను టోకెన్లుగా కత్తిరించండి: మొత్తం పదాలు లేదా పదాల ముక్కలు. ప్రతి టోకెన్‌కి ఒక ID నంబర్ వస్తుంది.'),
      meera('think', 'Step two: turn each token into an embedding, a list of numbers where similar meanings sit close together.', 'दूसरा कदम: हर टोकन को एम्बेडिंग में बदलो, संख्याओं की ऐसी सूची जहाँ मिलते-जुलते अर्थ पास-पास होते हैं।', 'రెండో అడుగు: ప్రతి టోకెన్‌ని ఎంబెడ్డింగ్‌గా మార్చండి, సారూప్య అర్థాలు దగ్గరగా ఉండే సంఖ్యల జాబితా.'),
    ),
    {
      type: 'choose',
      id: 's9-tokens',
      prompt: t('How might a tokenizer split the word “unbelievable”?', 'टोकनाइज़र “unbelievable” शब्द को कैसे बाँट सकता है?', 'టోకనైజర్ “unbelievable” పదాన్ని ఎలా విభజించవచ్చు?'),
      hint: t('Common pieces of words get their own tokens.', 'शब्दों के आम टुकड़ों के अपने टोकन होते हैं।', 'పదాల్లో తరచుగా వచ్చే ముక్కలకు సొంత టోకెన్లు ఉంటాయి.'),
      why: t('Tokenizers split rare words into common pieces, so a fixed vocabulary can spell any word. That is also why models sometimes struggle with spelling and counting letters.', 'टोकनाइज़र दुर्लभ शब्दों को आम टुकड़ों में बाँटते हैं, ताकि तय शब्दावली से कोई भी शब्द बन सके। इसीलिए मॉडल कभी-कभी स्पेलिंग और अक्षर गिनने में चूकते हैं।', 'టోకనైజర్లు అరుదైన పదాలను సాధారణ ముక్కలుగా విభజిస్తాయి, అందుకే స్థిర పదజాలంతో ఏ పదమైనా రాయవచ్చు. అందుకే మోడల్స్ కొన్నిసార్లు స్పెల్లింగ్, అక్షరాలు లెక్కించటంలో తడబడతాయి.'),
      options: [
        t('un · believ · able', 'un · believ · able (तीन टुकड़े)', 'un · believ · able (మూడు ముక్కలు)'),
        t('One token per letter, always', 'हमेशा हर अक्षर का एक टोकन', 'ఎప్పుడూ ఒక్కో అక్షరానికి ఒక టోకెన్'),
        t('It can’t: the word is too long', 'नहीं बाँट सकता: शब्द बहुत लंबा है', 'విభజించలేదు: పదం చాలా పొడవు'),
      ],
      answer: 0,
    },
    {
      type: 'sort',
      id: 's9-embed',
      prompt: t('In embedding space, which words would sit close to “king”?', 'एम्बेडिंग स्पेस में “राजा” के पास कौन-से शब्द होंगे?', 'ఎంబెడ్డింగ్ స్పేస్‌లో “రాజు”కి దగ్గరగా ఏ పదాలు ఉంటాయి?'),
      hint: t('Close means used in similar ways.', 'पास का मतलब मिलते-जुलते तरीके से इस्तेमाल।', 'దగ్గర అంటే ఒకేలాంటి విధంగా వాడటం.'),
      why: t('Embeddings place words used in similar contexts near each other, so the model can reason with meanings, not just spellings.', 'एम्बेडिंग मिलते-जुलते संदर्भों में इस्तेमाल होने वाले शब्दों को पास रखती है, ताकि मॉडल सिर्फ़ वर्तनी नहीं, अर्थों से सोच सके।', 'ఎంబెడ్డింగ్‌లు ఒకేలాంటి సందర్భాల్లో వాడే పదాలను దగ్గరగా ఉంచుతాయి, అందుకే మోడల్ స్పెల్లింగ్‌తో కాకుండా అర్థాలతో ఆలోచించగలదు.'),
      bins: [t('Close to “king”', '“राजा” के पास', '“రాజు”కి దగ్గర'), t('Far away', 'दूर', 'దూరం')],
      cards: [
        { text: t('queen', 'रानी', 'రాణి'), bin: 0 },
        { text: t('prince', 'राजकुमार', 'రాకుమారుడు'), bin: 0 },
        { text: t('throne', 'सिंहासन', 'సింహాసనం'), bin: 0 },
        { text: t('cabbage', 'पत्तागोभी', 'క్యాబేజీ'), bin: 1 },
        { text: t('spanner', 'पाना', 'స్పానర్'), bin: 1 },
      ],
    },
    scene(
      'lab',
      clue('think', 'In “The animal didn’t cross the road because it was tired”, how do I know “it” means the animal?', '“जानवर ने सड़क पार नहीं की क्योंकि वह थका था” में मुझे कैसे पता चले कि “वह” का मतलब जानवर है?', '“జంతువు రోడ్డు దాటలేదు ఎందుకంటే అది అలసిపోయింది”లో “అది” అంటే జంతువు అని నాకెలా తెలుస్తుంది?'),
      meera('happy', 'Attention. Each word looks at every other word and decides which ones matter for its meaning. “Tired” pulls “it” toward “animal”.', 'अटेंशन। हर शब्द बाकी सब शब्दों को देखता है और तय करता है कि उसके अर्थ के लिए कौन ज़रूरी हैं। “थका” “वह” को “जानवर” की तरफ़ खींचता है।', 'అటెన్షన్. ప్రతి పదం మిగతా అన్ని పదాలను చూసి, తన అర్థానికి ఏవి ముఖ్యమో నిర్ణయిస్తుంది. “అలసిపోయింది” “అది”ని “జంతువు” వైపు లాగుతుంది.'),
    ),
    {
      type: 'next',
      id: 's9-next',
      prompt: t('A model has read the sentence below. Using attention on the earlier words, which next word is most likely?', 'मॉडल ने नीचे का वाक्य पढ़ा है। पहले के शब्दों पर अटेंशन से, अगला कौन-सा शब्द सबसे संभावित है?', 'మోడల్ కింది వాక్యం చదివింది. ముందు పదాలపై అటెన్షన్‌తో, తర్వాత ఏ పదం ఎక్కువ అవకాశం?'),
      hint: t('Which word earlier in the sentence tells you what is being described?', 'वाक्य में पहले कौन-सा शब्द बताता है किसका वर्णन है?', 'వాక్యంలో ముందు ఏ పదం దేని గురించి చెబుతుందో తెలుపుతుంది?'),
      why: t('“Cricket … bat … ball” all point to the sport, so attention makes “six” far more likely than words that only fit grammatically.', '“क्रिकेट … बल्ला … गेंद” सब खेल की तरफ़ इशारा करते हैं, इसलिए अटेंशन “छक्का” को उन शब्दों से कहीं ज़्यादा संभावित बनाता है जो सिर्फ़ व्याकरण में फ़िट हों।', '“క్రికెట్ … బ్యాట్ … బంతి” అన్నీ ఆటనే సూచిస్తాయి, అందుకే వ్యాకరణంలో మాత్రమే సరిపోయే పదాల కంటే అటెన్షన్ “సిక్సర్”ని చాలా ఎక్కువ అవకాశంగా చేస్తుంది.'),
      context: t('In the cricket final she swung the bat and hit the ball for a', 'क्रिकेट फ़ाइनल में उसने बल्ला घुमाया और गेंद पर मारा एक', 'క్రికెట్ ఫైనల్‌లో ఆమె బ్యాట్ ఊపి బంతిని కొట్టింది ఒక'),
      options: [
        { word: t('six', 'छक्का', 'సిక్సర్'), p: 0.71 },
        { word: t('walk', 'सैर', 'నడక'), p: 0.04 },
        { word: t('boundary', 'चौका', 'ఫోర్'), p: 0.22 },
        { word: t('song', 'गाना', 'పాట'), p: 0.03 },
      ],
      answer: 0,
    },
    {
      type: 'order',
      id: 's9-pipeline',
      prompt: t('Order how a language model turns your text into its next word.', 'भाषा मॉडल तुम्हारे लेख को अगले शब्द में कैसे बदलता है, क्रम में लगाओ।', 'భాషా మోడల్ మీ రచనను తర్వాతి పదంగా ఎలా మారుస్తుందో క్రమంలో పెట్టండి.'),
      hint: t('Text must become numbers before anything else.', 'किसी भी चीज़ से पहले लेख को संख्या बनना होगा।', 'ఏదైనా చేసే ముందు రచన సంఖ్యలుగా మారాలి.'),
      why: t('Tokens → embeddings → many attention layers → a probability for every possible next token → pick one. Repeat for every word you read from a chatbot.', 'टोकन → एम्बेडिंग → कई अटेंशन परतें → हर संभव अगले टोकन की संभावना → एक चुनो। चैटबॉट के हर शब्द के लिए यही दोहराओ।', 'టోకెన్లు → ఎంబెడ్డింగ్‌లు → చాలా అటెన్షన్ పొరలు → ప్రతి సాధ్యమైన తర్వాతి టోకెన్‌కి అవకాశం → ఒకటి ఎంచుకోవటం. చాట్‌బాట్ ప్రతి పదానికీ ఇదే పునరావృతం.'),
      steps: [
        t('Split the text into tokens', 'लेख को टोकन में बाँटो', 'రచనను టోకెన్లుగా విభజించండి'),
        t('Turn tokens into embeddings', 'टोकन को एम्बेडिंग में बदलो', 'టోకెన్లను ఎంబెడ్డింగ్‌లుగా మార్చండి'),
        t('Mix context with attention layers', 'अटेंशन परतों से संदर्भ मिलाओ', 'అటెన్షన్ పొరలతో సందర్భం కలపండి'),
        t('Score every possible next token', 'हर संभव अगले टोकन को अंक दो', 'సాధ్యమైన ప్రతి తర్వాతి టోకెన్‌కి స్కోర్ ఇవ్వండి'),
        t('Pick one and repeat', 'एक चुनो और दोहराओ', 'ఒకటి ఎంచుకుని పునరావృతం చేయండి'),
      ],
    },
  ],
  takeaways: [
    t('Text is split into tokens, and each token becomes an embedding: numbers that carry meaning.', 'लेख टोकन में बँटता है, और हर टोकन एम्बेडिंग बनता है: अर्थ वाली संख्याएँ।', 'రచన టోకెన్లుగా విభజించబడుతుంది, ప్రతి టోకెన్ ఎంబెడ్డింగ్ అవుతుంది: అర్థాన్ని మోసే సంఖ్యలు.'),
    t('Attention lets each word use the other words that matter to it.', 'अटेंशन हर शब्द को उसके लिए ज़रूरी दूसरे शब्दों का इस्तेमाल करने देता है।', 'అటెన్షన్ ప్రతి పదం తనకు ముఖ్యమైన ఇతర పదాలను వాడుకునేలా చేస్తుంది.'),
    t('A language model writes by scoring every next token and picking one, over and over.', 'भाषा मॉडल हर अगले टोकन को अंक देकर और एक चुनकर, बार-बार लिखता है।', 'భాషా మోడల్ ప్రతి తర్వాతి టోకెన్‌కి స్కోర్ ఇచ్చి ఒకటి ఎంచుకుంటూ, మళ్ళీ మళ్ళీ రాస్తుంది.'),
  ],
};

export default s9;
