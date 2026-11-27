import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Chatbots guess the next word, again and again. */
const k6: Case = {
  id: 'k6-chatty-parrot',
  client: { name: t('Kiran', 'किरण', 'కిరణ్'), color: '#9b6bff', kind: 'child' },
  steps: [
    scene(
      'school',
      client('surprised', 'The class chatbot writes whole stories! Is there a tiny person inside?', 'क्लास का चैटबॉट पूरी कहानियाँ लिख देता है! क्या उसके अंदर कोई छोटा आदमी है?', 'క్లాస్ చాట్‌బాట్ మొత్తం కథలు రాసేస్తుంది! దాని లోపల ఎవరైనా చిన్న మనిషి ఉన్నారా?'),
      meera('happy', 'No tiny person. It plays a guessing game: what word comes next?', 'कोई छोटा आदमी नहीं। वह अंदाज़े का खेल खेलता है: अगला शब्द क्या होगा?', 'చిన్న మనిషి ఎవరూ లేరు. అది ఒక ఊహల ఆట ఆడుతుంది: తర్వాతి పదం ఏమిటి?'),
      clue('happy', 'Like a parrot that read millions of books!', 'जैसे एक तोता जिसने करोड़ों किताबें पढ़ी हों!', 'కోట్ల పుస్తకాలు చదివిన చిలుకలా!'),
    ),
    {
      type: 'next',
      id: 'k6-next1',
      prompt: t('Be the chatbot. Which word most likely comes next?', 'चैटबॉट बनो। अगला शब्द सबसे ज़्यादा कौन-सा होगा?', 'చాట్‌బాట్‌లా ఆలోచించండి. తర్వాత ఎక్కువగా వచ్చే పదం ఏది?'),
      hint: t('Which word have you heard after these words the most?', 'इन शब्दों के बाद तुमने सबसे ज़्यादा कौन-सा शब्द सुना है?', 'ఈ పదాల తర్వాత మీరు ఎక్కువగా విన్న పదం ఏది?'),
      why: t(
        'The chatbot learned from lots of text that “Once upon a…” is almost always followed by “time”. It picks the likely word.',
        'चैटबॉट ने ढेर सारे लेखों से सीखा कि “एक बार की…” के बाद लगभग हमेशा “बात है” आता है। वह संभावित शब्द चुनता है।',
        '“అనగనగా ఒక…” తర్వాత దాదాపు ఎప్పుడూ “ఊరిలో” వస్తుందని చాట్‌బాట్ చాలా రచనల నుండి నేర్చుకుంది. అది అవకాశం ఉన్న పదాన్ని ఎంచుకుంటుంది.',
      ),
      context: t('Once upon a…', 'एक बार की…', 'అనగనగా ఒక…'),
      options: [
        { word: t('time', 'बात है', 'ఊరిలో'), p: 0.92 },
        { word: t('banana', 'केला', 'అరటిపండు'), p: 0.01 },
        { word: t('Tuesday', 'मंगलवार', 'మంగళవారం'), p: 0.07 },
      ],
      answer: 0,
    },
    {
      type: 'order',
      id: 'k6-order',
      prompt: t('A chatbot builds a sentence one word at a time. Put it together.', 'चैटबॉट एक-एक शब्द से वाक्य बनाता है। उसे जोड़ो।', 'చాట్‌బాట్ ఒక్కో పదంతో వాక్యం కడుతుంది. దాన్ని కలపండి.'),
      hint: t('Start with who the sentence is about.', 'उससे शुरू करो जिसके बारे में वाक्य है।', 'వాక్యం ఎవరి గురించో దానితో మొదలుపెట్టండి.'),
      why: t('Each new word is a guess based on all the words before it. Many small guesses make a whole story.', 'हर नया शब्द पिछले सारे शब्दों पर आधारित अंदाज़ा है। कई छोटे अंदाज़े मिलकर पूरी कहानी बनाते हैं।', 'ప్రతి కొత్త పదం ముందున్న అన్ని పదాల ఆధారంగా చేసిన ఊహ. చాలా చిన్న ఊహలు కలిసి మొత్తం కథ అవుతుంది.'),
      steps: [t('The', 'छोटी', 'చిన్న'), t('little', 'चिड़िया', 'పిట్ట'), t('bird', 'आसमान में', 'ఆకాశంలో'), t('sang', 'गाने लगी', 'పాట పాడింది')],
    },
    scene(
      'school',
      client('think', 'So does the chatbot understand the story?', 'तो क्या चैटबॉट कहानी समझता है?', 'అయితే చాట్‌బాట్‌కి కథ అర్థమవుతుందా?'),
      meera('serious', 'Not like you do. It is very good at guessing words, so it can sound sure even when it is wrong.', 'तुम्हारी तरह नहीं। वह शब्दों का अंदाज़ा लगाने में बहुत अच्छा है, इसलिए गलत होने पर भी पक्का लग सकता है।', 'మీలాగా కాదు. పదాలు ఊహించటంలో అది చాలా బాగుంటుంది, అందుకే తప్పుగా ఉన్నా ఖచ్చితంగా ఉన్నట్టు అనిపించవచ్చు.'),
    ),
    {
      type: 'choose',
      id: 'k6-check',
      prompt: t('The chatbot says the moon is made of cheese. What should you do?', 'चैटबॉट कहता है चाँद पनीर से बना है। तुम्हें क्या करना चाहिए?', 'చంద్రుడు జున్నుతో చేశారని చాట్‌బాట్ అంటోంది. మీరు ఏం చేయాలి?'),
      hint: t('Who else could you ask?', 'और किससे पूछ सकते हो?', 'ఇంకెవరిని అడగవచ్చు?'),
      why: t('Chatbots can make mistakes that sound true. Check important things with a teacher, a book or a trusted website.', 'चैटबॉट ऐसी गलतियाँ कर सकते हैं जो सच लगें। ज़रूरी बातें टीचर, किताब या भरोसेमंद वेबसाइट से जाँचो।', 'చాట్‌బాట్‌లు నిజం లాగా అనిపించే తప్పులు చేయవచ్చు. ముఖ్యమైన విషయాలను టీచర్, పుస్తకం లేదా నమ్మదగిన వెబ్‌సైట్‌తో సరిచూడండి.'),
      options: [
        t('Believe it: computers are always right', 'मान लो: कंप्यूटर हमेशा सही होते हैं', 'నమ్మేయండి: కంప్యూటర్లు ఎప్పుడూ సరైనవే'),
        t('Check with a teacher or a book', 'टीचर या किताब से जाँचो', 'టీచర్ లేదా పుస్తకంతో సరిచూడండి'),
        t('Tell everyone the moon is cheese', 'सबको बताओ कि चाँद पनीर है', 'చంద్రుడు జున్ను అని అందరికీ చెప్పండి'),
      ],
      answer: 1,
    },
  ],
  takeaways: [
    t('A chatbot writes by guessing the next word, again and again.', 'चैटबॉट बार-बार अगला शब्द अंदाज़ा लगाकर लिखता है।', 'చాట్‌బాట్ మళ్ళీ మళ్ళీ తర్వాతి పదాన్ని ఊహిస్తూ రాస్తుంది.'),
    t('It learned which words go together from lots of text.', 'उसने ढेर सारे लेखों से सीखा कि कौन-से शब्द साथ आते हैं।', 'ఏ పదాలు కలిసి వస్తాయో అది చాలా రచనల నుండి నేర్చుకుంది.'),
    t('It can sound sure and still be wrong, so check important things.', 'वह पक्का लग सकता है और फिर भी गलत हो सकता है, इसलिए ज़रूरी बातें जाँचो।', 'అది ఖచ్చితంగా అనిపించినా తప్పు కావచ్చు, అందుకే ముఖ్యమైనవి సరిచూడండి.'),
  ],
};

export default k6;
