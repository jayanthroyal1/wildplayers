import type { Case } from '../../types';
import { client, clue, meera, note, scene, t } from '../helpers';

/** What is AI, and what isn't: a toy that only plays recordings. */
const k1: Case = {
  id: 'k1-talking-toy',
  client: { name: t('Anu', 'अनु', 'అను'), color: '#ff8fb1', kind: 'child' },
  steps: [
    scene(
      'office',
      note('A rainy evening at the AI Detective Agency.', 'AI डिटेक्टिव एजेंसी में बारिश वाली शाम।', 'AI డిటెక్టివ్ ఏజెన్సీలో వర్షపు సాయంత్రం.'),
      client('surprised', 'My new robot toy says it is “super smart AI”. But it says the same thing every time!', 'मेरा नया रोबोट खिलौना कहता है कि वह “सुपर स्मार्ट AI” है। पर वह हर बार एक ही बात बोलता है!', 'నా కొత్త రోబో బొమ్మ తాను “సూపర్ స్మార్ట్ AI” అంటుంది. కానీ ప్రతిసారీ అదే మాట చెబుతుంది!'),
      meera('think', 'Interesting. A smart machine learns from what it sees and changes what it does. Let’s check.', 'दिलचस्प। समझदार मशीन जो देखती है उससे सीखती है और अपना काम बदलती है। चलो जाँचें।', 'ఆసక్తికరం. తెలివైన యంత్రం తాను చూసిన దాని నుండి నేర్చుకుని, చేసే పని మార్చుకుంటుంది. చూద్దాం.'),
      clue('happy', 'I am Clue! I learn new things every day. Beep!', 'मैं क्लू हूँ! मैं हर दिन नई चीज़ें सीखता हूँ। बीप!', 'నేను క్లూ! రోజూ కొత్త విషయాలు నేర్చుకుంటాను. బీప్!'),
    ),
    {
      type: 'sort',
      id: 'k1-sort',
      prompt: t('Which of these learn from examples, and which only follow fixed steps?', 'इनमें से कौन उदाहरणों से सीखता है, और कौन सिर्फ़ तय कदम मानता है?', 'వీటిలో ఏవి ఉదాహరణల నుండి నేర్చుకుంటాయి, ఏవి స్థిరమైన అడుగులు మాత్రమే పాటిస్తాయి?'),
      hint: t('Ask: does it get better after seeing more?', 'पूछो: क्या ज़्यादा देखने के बाद यह बेहतर होता है?', 'అడగండి: ఎక్కువ చూసాక ఇది మెరుగవుతుందా?'),
      why: t(
        'AI learns patterns from examples, so it can handle new things. A calculator or a music box just repeats the same steps.',
        'AI उदाहरणों से पैटर्न सीखता है, इसलिए नई चीज़ें संभाल पाता है। कैलकुलेटर या म्यूज़िक बॉक्स बस वही कदम दोहराते हैं।',
        'AI ఉదాహరణల నుండి నమూనాలు నేర్చుకుంటుంది, అందుకే కొత్తవి కూడా చేయగలదు. కాలిక్యులేటర్, మ్యూజిక్ బాక్స్ ఒకే అడుగులు మళ్ళీ మళ్ళీ చేస్తాయి.',
      ),
      bins: [t('Learns (AI)', 'सीखता है (AI)', 'నేర్చుకుంటుంది (AI)'), t('Fixed steps', 'तय कदम', 'స్థిర అడుగులు')],
      cards: [
        { text: t('Phone that unlocks with your face', 'चेहरे से खुलने वाला फ़ोन', 'ముఖంతో తెరుచుకునే ఫోన్'), bin: 0 },
        { text: t('Music box', 'म्यूज़िक बॉक्स', 'మ్యూజిక్ బాక్స్'), bin: 1 },
        { text: t('App that suggests cartoons you like', 'तुम्हारी पसंद के कार्टून बताने वाला ऐप', 'మీకు నచ్చే కార్టూన్లు సూచించే యాప్'), bin: 0 },
        { text: t('Calculator', 'कैलकुलेटर', 'కాలిక్యులేటర్'), bin: 1 },
        { text: t('Voice helper that understands you', 'तुम्हारी बात समझने वाला वॉइस हेल्पर', 'మీ మాట అర్థం చేసుకునే వాయిస్ హెల్పర్'), bin: 0 },
        { text: t('Traffic light on a timer', 'टाइमर वाली ट्रैफ़िक लाइट', 'టైమర్‌తో పనిచేసే ట్రాఫిక్ లైట్'), bin: 1 },
      ],
    },
    scene(
      'office',
      meera('serious', 'Now the toy. Anu, what happens when you ask it a new question?', 'अब खिलौना। अनु, जब तुम उससे नया सवाल पूछती हो तो क्या होता है?', 'ఇప్పుడు బొమ్మ. అనూ, దాన్ని కొత్త ప్రశ్న అడిగితే ఏమవుతుంది?'),
      client('think', 'It says “I love you!” Even when I ask what two plus two is.', 'वह कहता है “आई लव यू!” तब भी जब मैं पूछती हूँ दो और दो कितने होते हैं।', 'అది “ఐ లవ్ యూ!” అంటుంది. రెండు ప్లస్ రెండు ఎంత అని అడిగినా కూడా.'),
      clue('surprised', 'Same answer for every question? That sounds like a recording, not learning!', 'हर सवाल का एक ही जवाब? यह तो रिकॉर्डिंग लगती है, सीखना नहीं!', 'ప్రతి ప్రశ్నకీ ఒకే సమాధానమా? ఇది రికార్డింగ్‌లా ఉంది, నేర్చుకోవటం కాదు!'),
    ),
    {
      type: 'choose',
      id: 'k1-choose',
      prompt: t('What is the best clue that the toy is NOT really AI?', 'सबसे अच्छा सुराग क्या है कि खिलौना असल में AI नहीं है?', 'బొమ్మ నిజంగా AI కాదనటానికి ఉత్తమ ఆధారం ఏది?'),
      hint: t('Think about what the toy does when something new happens.', 'सोचो, कुछ नया होने पर खिलौना क्या करता है।', 'కొత్తది జరిగినప్పుడు బొమ్మ ఏం చేస్తుందో ఆలోచించండి.'),
      why: t(
        'Saying “AI” on the box doesn’t make it AI. If it never changes what it does, no matter what you show or tell it, it isn’t learning.',
        'डिब्बे पर “AI” लिखने से कुछ AI नहीं बनता। अगर तुम कुछ भी दिखाओ या कहो, वह अपना काम कभी नहीं बदलता, तो वह सीख नहीं रहा।',
        'పెట్టె మీద “AI” అని రాస్తే అది AI అవ్వదు. మీరు ఏం చూపినా, చెప్పినా అది చేసేది ఎప్పుడూ మారకపోతే, అది నేర్చుకోవటం లేదు.',
      ),
      options: [
        t('It is shiny and has lights', 'वह चमकदार है और उसमें लाइटें हैं', 'అది మెరుస్తుంది, లైట్లు ఉన్నాయి'),
        t('It gives the same answer to every question', 'वह हर सवाल का एक ही जवाब देता है', 'ప్రతి ప్రశ్నకీ ఒకే సమాధానం ఇస్తుంది'),
        t('It runs on batteries', 'वह बैटरी से चलता है', 'అది బ్యాటరీలతో నడుస్తుంది'),
        t('The box says “AI”', 'डिब्बे पर “AI” लिखा है', 'పెట్టె మీద “AI” అని ఉంది'),
      ],
      answer: 1,
    },
    {
      type: 'match',
      id: 'k1-match',
      prompt: t('Match each helper to what it learned from.', 'हर हेल्पर को उससे मिलाओ जिससे उसने सीखा।', 'ప్రతి హెల్పర్‌ని అది దేని నుండి నేర్చుకుందో దానితో జతచేయండి.'),
      hint: t('Each helper learned from lots of examples of the thing it does.', 'हर हेल्पर ने अपने काम के ढेर सारे उदाहरणों से सीखा।', 'ప్రతి హెల్పర్ తాను చేసే పని యొక్క చాలా ఉదాహరణల నుండి నేర్చుకుంది.'),
      why: t(
        'Every AI is only as good as the examples it learned from: photos to see, voices to listen, songs to suggest music.',
        'हर AI उतना ही अच्छा होता है जितने उसके उदाहरण: देखने के लिए फ़ोटो, सुनने के लिए आवाज़ें, संगीत सुझाने के लिए गाने।',
        'ప్రతి AI తాను నేర్చుకున్న ఉదాహరణలంత మంచిది మాత్రమే: చూడటానికి ఫోటోలు, వినటానికి గొంతులు, సంగీతం సూచించటానికి పాటలు.',
      ),
      pairs: [
        [t('Face unlock', 'फ़ेस अनलॉक', 'ఫేస్ అన్‌లాక్'), t('Many photos of faces', 'चेहरों की ढेर सारी फ़ोटो', 'ముఖాల చాలా ఫోటోలు')],
        [t('Voice helper', 'वॉइस हेल्पर', 'వాయిస్ హెల్పర్'), t('Many recordings of people talking', 'लोगों के बोलने की ढेर सारी रिकॉर्डिंग', 'మాట్లాడే మనుషుల చాలా రికార్డింగ్‌లు')],
        [t('Song suggester', 'गाने सुझाने वाला', 'పాటలు సూచించేది'), t('Songs people played and skipped', 'लोगों ने जो गाने बजाए और छोड़े', 'మనుషులు ప్లే చేసిన, దాటేసిన పాటలు')],
      ],
    },
    scene(
      'office',
      meera('happy', 'Case solved. Your toy is a fun toy, Anu, but it is a recording, not AI.', 'केस सुलझ गया। अनु, तुम्हारा खिलौना मज़ेदार है, पर वह रिकॉर्डिंग है, AI नहीं।', 'కేసు ఛేదించాం. అనూ, నీ బొమ్మ సరదాది, కానీ అది రికార్డింగ్, AI కాదు.'),
      client('happy', 'I still love it. But now I know the difference!', 'मुझे वह अब भी पसंद है। पर अब मुझे फ़र्क पता है!', 'నాకు అది ఇంకా ఇష్టమే. కానీ ఇప్పుడు తేడా తెలిసింది!'),
      clue('happy', 'And I am real AI. I will keep learning with you, detective!', 'और मैं असली AI हूँ। मैं तुम्हारे साथ सीखता रहूँगा, डिटेक्टिव!', 'నేను నిజమైన AIని. నీతో కలిసి నేర్చుకుంటూనే ఉంటాను, డిటెక్టివ్!'),
    ),
  ],
  takeaways: [
    t('AI is a machine that learns patterns from examples.', 'AI एक मशीन है जो उदाहरणों से पैटर्न सीखती है।', 'AI అనేది ఉదాహరణల నుండి నమూనాలు నేర్చుకునే యంత్రం.'),
    t('A machine that always does the same fixed thing is not AI.', 'जो मशीन हमेशा एक ही तय काम करे, वह AI नहीं है।', 'ఎప్పుడూ ఒకే స్థిరమైన పని చేసే యంత్రం AI కాదు.'),
    t('An AI is only as good as the examples it learned from.', 'AI उतना ही अच्छा है जितने उसके उदाहरण।', 'AI తాను నేర్చుకున్న ఉదాహరణలంత మంచిది మాత్రమే.'),
  ],
};

export default k1;
