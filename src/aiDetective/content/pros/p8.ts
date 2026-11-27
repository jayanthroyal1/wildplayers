import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** RAG: chunking, retrieval quality and grounded, cited answers. */
const p8: Case = {
  id: 'p8-rag',
  client: { name: t('Ms Menon, an HR director', 'मेनन मैडम, HR डायरेक्टर', 'మేనన్ గారు, HR డైరెక్టర్'), color: '#7a8f2f', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('serious', 'Our HR bot told an employee they get 30 days of paternity leave. Our policy says 15.', 'हमारे HR बॉट ने एक कर्मचारी को बताया कि उन्हें 30 दिन की पितृत्व छुट्टी मिलती है। हमारी नीति 15 कहती है।', 'మా HR బాట్ ఒక ఉద్యోగికి 30 రోజుల పితృత్వ సెలవు వస్తుందని చెప్పింది. మా పాలసీ 15 అంటోంది.'),
      meera('think', 'A RAG system has two halves: retrieval finds the passages, generation answers from them. Which half failed?', 'RAG सिस्टम के दो हिस्से होते हैं: रिट्रीवल अंश ढूँढता है, जेनरेशन उनसे जवाब देता है। कौन-सा हिस्सा फ़ेल हुआ?', 'RAG సిస్టమ్‌కి రెండు భాగాలు: రిట్రీవల్ భాగాలను కనుక్కుంటుంది, జనరేషన్ వాటి నుండి జవాబిస్తుంది. ఏ భాగం విఫలమైంది?'),
      clue('serious', 'The logs show it retrieved a chunk that ended mid-sentence: “Paternity leave is 15 days. Maternity leave is…” and the next chunk started “…30 days”.', 'लॉग दिखाते हैं इसने एक चंक लिया जो वाक्य के बीच खत्म हुआ: “पितृत्व छुट्टी 15 दिन है। मातृत्व छुट्टी…” और अगला चंक “…30 दिन” से शुरू हुआ।', 'లాగ్‌లు చూపిస్తున్నాయి అది వాక్యం మధ్యలో ముగిసిన చంక్ తెచ్చింది: “పితృత్వ సెలవు 15 రోజులు. ప్రసూతి సెలవు…” తర్వాతి చంక్ “…30 రోజులు”తో మొదలైంది.'),
    ),
    {
      type: 'choose',
      id: 'p8-chunk',
      prompt: t('What chunking change most directly prevents this?', 'चंकिंग में कौन-सा बदलाव इसे सबसे सीधे रोकता है?', 'చంకింగ్‌లో ఏ మార్పు దీన్ని అత్యంత నేరుగా నివారిస్తుంది?'),
      hint: t('Keep related sentences together and keep the context of where they came from.', 'जुड़े वाक्य साथ रखो और यह भी कि वे कहाँ से आए।', 'సంబంధిత వాక్యాలు కలిసి ఉంచి, అవి ఎక్కడి నుండి వచ్చాయో కూడా ఉంచండి.'),
      why: t('Splitting on structure (sections, headings, sentences) with some overlap, and prefixing each chunk with its section title, keeps facts attached to what they describe.', 'ढाँचे (सेक्शन, शीर्षक, वाक्य) पर थोड़े ओवरलैप के साथ बाँटना, और हर चंक के आगे उसका सेक्शन शीर्षक लगाना, तथ्यों को उनके विषय से जोड़े रखता है।', 'నిర్మాణం (విభాగాలు, శీర్షికలు, వాక్యాలు) ఆధారంగా కొంత అతివ్యాప్తితో విభజించటం, ప్రతి చంక్ ముందు దాని విభాగ శీర్షిక పెట్టటం వాస్తవాలను అవి వివరించేదానికి జోడించి ఉంచుతాయి.'),
      options: [
        t('Split on headings and sentences, add overlap and the section title to each chunk', 'शीर्षक और वाक्यों पर बाँटो, ओवरलैप और हर चंक में सेक्शन शीर्षक जोड़ो', 'శీర్షికలు, వాక్యాల వద్ద విభజించి, అతివ్యాప్తి, ప్రతి చంక్‌కి విభాగ శీర్షిక జోడించండి'),
        t('Use fixed 200-character chunks with no overlap', 'बिना ओवरलैप के तय 200-अक्षर चंक', 'అతివ్యాప్తి లేకుండా స్థిర 200-అక్షరాల చంక్‌లు'),
        t('Retrieve only the single top chunk', 'सिर्फ़ सबसे ऊपर का एक चंक लो', 'పైన ఉన్న ఒక్క చంక్ మాత్రమే తీసుకోండి'),
      ],
      answer: 0,
    },
    {
      type: 'order',
      id: 'p8-pipeline',
      prompt: t('Order a production RAG request.', 'प्रोडक्शन RAG अनुरोध को क्रम में लगाओ।', 'ప్రొడక్షన్ RAG అభ్యర్థనను క్రమంలో పెట్టండి.'),
      hint: t('You can’t rerank what you haven’t retrieved.', 'जो लाया नहीं उसे री-रैंक नहीं कर सकते।', 'తీసుకురానిదాన్ని రీర్యాంక్ చేయలేరు.'),
      why: t('Rewrite the question for search, retrieve broadly (hybrid), rerank to the best few, answer only from them with citations, then check the answer is supported before showing it.', 'खोज के लिए सवाल दोबारा लिखो, व्यापक रूप से लाओ (हाइब्रिड), सबसे अच्छे कुछ तक री-रैंक करो, सिर्फ़ उनसे उद्धरण के साथ जवाब दो, फिर दिखाने से पहले जाँचो कि जवाब समर्थित है।', 'సెర్చ్ కోసం ప్రశ్నను మళ్ళీ రాయండి, విస్తృతంగా తెచ్చి (హైబ్రిడ్), ఉత్తమమైన కొన్నిటికి రీర్యాంక్ చేసి, వాటి నుండి మాత్రమే ఉటంకింపులతో జవాబిచ్చి, చూపించే ముందు జవాబుకు ఆధారం ఉందో సరిచూడండి.'),
      steps: [
        t('Rewrite the user question into a search query', 'उपयोगकर्ता के सवाल को खोज क्वेरी में बदलो', 'వాడుకరి ప్రశ్నను సెర్చ్ క్వెరీగా మార్చండి'),
        t('Retrieve candidates (keyword + vector)', 'उम्मीदवार लाओ (कीवर्ड + वेक्टर)', 'అభ్యర్థులను తీసుకురండి (కీవర్డ్ + వెక్టర్)'),
        t('Rerank and keep the top few', 'री-रैंक करो और ऊपर के कुछ रखो', 'రీర్యాంక్ చేసి పైన ఉన్న కొన్ని ఉంచండి'),
        t('Generate an answer citing those passages', 'उन अंशों का हवाला देते हुए जवाब बनाओ', 'ఆ భాగాలను ఉటంకిస్తూ జవాబు తయారుచేయండి'),
        t('Check the answer is supported, else say “not found”', 'जाँचो कि जवाब समर्थित है, वरना “नहीं मिला” कहो', 'జవాబుకు ఆధారం ఉందో సరిచూడండి, లేకపోతే “దొరకలేదు” అనండి'),
      ],
    },
    scene(
      'office',
      client('think', 'How will I know it’s fixed for the next hundred questions, not just this one?', 'कैसे पता चलेगा कि अगले सौ सवालों के लिए ठीक हुआ, सिर्फ़ इसके लिए नहीं?', 'ఈ ఒక్కదానికే కాకుండా తర్వాతి వంద ప్రశ్నలకు సరైందని ఎలా తెలుస్తుంది?'),
      meera('happy', 'Evaluate the halves separately: did retrieval bring the right passage, and is the answer faithful to what was retrieved?', 'दोनों हिस्सों को अलग-अलग जाँचो: क्या रिट्रीवल सही अंश लाया, और क्या जवाब लाए गए अंश के प्रति सच्चा है?', 'రెండు భాగాలను వేర్వేరుగా మూల్యాంకనం చేయండి: రిట్రీవల్ సరైన భాగం తెచ్చిందా, తెచ్చినదానికి జవాబు నమ్మకంగా ఉందా?'),
    ),
    {
      type: 'sort',
      id: 'p8-failures',
      prompt: t('Retrieval failure or generation failure?', 'रिट्रीवल की गलती या जेनरेशन की गलती?', 'రిట్రీవల్ వైఫల్యమా, జనరేషన్ వైఫల్యమా?'),
      hint: t('Was the right passage in the context or not?', 'क्या सही अंश कॉन्टेक्स्ट में था या नहीं?', 'సరైన భాగం కాంటెక్స్ట్‌లో ఉందా లేదా?'),
      why: t('If the right passage never arrived, fix retrieval (chunking, hybrid search, reranking). If it arrived but the answer ignored or contradicted it, fix generation (instructions, grounding checks, model).', 'अगर सही अंश आया ही नहीं, तो रिट्रीवल ठीक करो (चंकिंग, हाइब्रिड सर्च, री-रैंकिंग)। अगर आया पर जवाब ने उसे नज़रअंदाज़ किया या उलटा कहा, तो जेनरेशन ठीक करो (निर्देश, आधार जाँच, मॉडल)।', 'సరైన భాగం అసలు రాకపోతే, రిట్రీవల్ సరిచేయండి (చంకింగ్, హైబ్రిడ్ సెర్చ్, రీర్యాంకింగ్). వచ్చినా జవాబు దాన్ని విస్మరిస్తే లేదా వ్యతిరేకిస్తే, జనరేషన్ సరిచేయండి (సూచనలు, ఆధార తనిఖీలు, మోడల్).'),
      bins: [t('Retrieval', 'रिट्रीवल', 'రిట్రీవల్'), t('Generation', 'जेनरेशन', 'జనరేషన్')],
      cards: [
        { text: t('The leave policy page was never in the top 10', 'छुट्टी नीति वाला पेज कभी टॉप 10 में नहीं था', 'సెలవు పాలసీ పేజీ ఎప్పుడూ టాప్ 10లో లేదు'), bin: 0 },
        { text: t('The right passage was given, but the bot answered from memory', 'सही अंश दिया गया, पर बॉट ने याद से जवाब दिया', 'సరైన భాగం ఇచ్చారు, కానీ బాట్ జ్ఞాపకం నుండి జవాబిచ్చింది'), bin: 1 },
        { text: t('An outdated 2019 policy outranked the 2024 one', '2019 की पुरानी नीति 2024 वाली से ऊपर आई', 'పాత 2019 పాలసీ 2024 దానికంటే పైకి వచ్చింది'), bin: 0 },
        { text: t('The answer cites a passage that says something else', 'जवाब ऐसे अंश का हवाला देता है जो कुछ और कहता है', 'జవాబు వేరే విషయం చెప్పే భాగాన్ని ఉటంకిస్తుంది'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('RAG quality depends on chunking: split on structure, overlap, and keep section context.', 'RAG की गुणवत्ता चंकिंग पर निर्भर है: ढाँचे पर बाँटो, ओवरलैप रखो, और सेक्शन का संदर्भ रखो।', 'RAG నాణ్యత చంకింగ్‌పై ఆధారపడుతుంది: నిర్మాణంపై విభజించి, అతివ్యాప్తి ఉంచి, విభాగ సందర్భం ఉంచండి.'),
    t('Retrieve broadly, rerank, answer only from cited passages, and allow “not found”.', 'व्यापक रूप से लाओ, री-रैंक करो, सिर्फ़ उद्धृत अंशों से जवाब दो, और “नहीं मिला” की छूट दो।', 'విస్తృతంగా తెచ్చి, రీర్యాంక్ చేసి, ఉటంకించిన భాగాల నుండి మాత్రమే జవాబిచ్చి, “దొరకలేదు”కి అవకాశం ఇవ్వండి.'),
    t('Evaluate retrieval and generation separately to know which half to fix.', 'रिट्रीवल और जेनरेशन को अलग-अलग जाँचो ताकि पता चले कौन-सा हिस्सा ठीक करना है।', 'ఏ భాగం సరిచేయాలో తెలియటానికి రిట్రీవల్, జనరేషన్‌ని వేర్వేరుగా మూల్యాంకనం చేయండి.'),
  ],
};

export default p8;
