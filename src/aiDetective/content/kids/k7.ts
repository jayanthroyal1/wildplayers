import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** AI can make pictures; check before you believe or share. */
const k7: Case = {
  id: 'k7-fake-photo',
  client: { name: t('Priya', 'प्रिया', 'ప్రియ'), color: '#ff5a8a', kind: 'child' },
  steps: [
    scene(
      'school',
      client('surprised', 'Everyone is sharing a photo of an elephant flying over our school! Is it real?', 'सब हमारे स्कूल के ऊपर उड़ते हाथी की फ़ोटो भेज रहे हैं! क्या यह असली है?', 'అందరూ మా స్కూల్ మీద ఎగురుతున్న ఏనుగు ఫోటో పంపుతున్నారు! అది నిజమా?'),
      meera('think', 'Some AI can make pictures that never happened. Let’s look for clues.', 'कुछ AI ऐसी तस्वीरें बना सकते हैं जो कभी हुईं ही नहीं। चलो सुराग ढूँढें।', 'కొన్ని AIలు ఎప్పుడూ జరగని బొమ్మలు తయారు చేయగలవు. ఆధారాలు వెతుకుదాం.'),
      clue('serious', 'I spotted something odd: the elephant has six legs.', 'मुझे कुछ अजीब दिखा: हाथी के छह पैर हैं।', 'నాకు ఏదో విచిత్రంగా కనిపించింది: ఏనుగుకు ఆరు కాళ్ళు ఉన్నాయి.'),
    ),
    {
      type: 'sort',
      id: 'k7-sort',
      prompt: t('Which clues suggest a picture might be made by AI?', 'कौन-से सुराग बताते हैं कि तस्वीर शायद AI ने बनाई है?', 'బొమ్మను AI తయారు చేసి ఉండవచ్చని ఏ ఆధారాలు చెబుతాయి?'),
      hint: t('AI often gets hands, legs and writing wrong.', 'AI अक्सर हाथ, पैर और लिखावट में गलती करता है।', 'AI తరచుగా చేతులు, కాళ్ళు, రాతలో తప్పులు చేస్తుంది.'),
      why: t('AI-made pictures often have small mistakes: extra fingers or legs, messy writing, or impossible things. Real photos usually come from a trusted source.', 'AI की बनाई तस्वीरों में अक्सर छोटी गलतियाँ होती हैं: ज़्यादा उँगलियाँ या पैर, उलटी-सीधी लिखावट, या नामुमकिन चीज़ें। असली फ़ोटो आमतौर पर किसी भरोसेमंद जगह से आती हैं।', 'AI తయారుచేసిన బొమ్మల్లో తరచుగా చిన్న తప్పులు ఉంటాయి: ఎక్కువ వేళ్ళు లేదా కాళ్ళు, అస్తవ్యస్తమైన రాత, అసాధ్యమైన విషయాలు. నిజమైన ఫోటోలు సాధారణంగా నమ్మదగిన చోట నుండి వస్తాయి.'),
      bins: [t('Suspicious', 'शक वाला', 'అనుమానాస్పదం'), t('Looks normal', 'सामान्य', 'మామూలుగా ఉంది')],
      cards: [
        { text: t('Six legs on an elephant', 'हाथी के छह पैर', 'ఏనుగుకు ఆరు కాళ్ళు'), bin: 0 },
        { text: t('Signboard letters are jumbled', 'बोर्ड के अक्षर उलटे-पुलटे हैं', 'బోర్డు మీద అక్షరాలు గజిబిజిగా ఉన్నాయి'), bin: 0 },
        { text: t('A news channel you trust posted it', 'भरोसेमंद न्यूज़ चैनल ने डाली', 'మీరు నమ్మే వార్తా ఛానెల్ పెట్టింది'), bin: 1 },
        { text: t('Shadows point different ways', 'परछाइयाँ अलग-अलग दिशा में', 'నీడలు వేర్వేరు వైపులకు ఉన్నాయి'), bin: 0 },
        { text: t('Many people saw it and took photos', 'कई लोगों ने देखा और फ़ोटो लीं', 'చాలామంది చూసి ఫోటోలు తీశారు'), bin: 1 },
      ],
    },
    {
      type: 'order',
      id: 'k7-order',
      prompt: t('Put the steps for checking a surprising picture in order.', 'चौंकाने वाली तस्वीर जाँचने के कदम क्रम में लगाओ।', 'ఆశ్చర్యపరిచే బొమ్మను సరిచూసే అడుగులను క్రమంలో పెట్టండి.'),
      hint: t('Stop first. Share last, and only if it’s true.', 'पहले रुको। सबसे आखिर में शेयर करो, वह भी तभी जब सच हो।', 'ముందు ఆగండి. చివరగా, నిజమైతేనే షేర్ చేయండి.'),
      why: t('Stopping and checking before sharing stops a fake from spreading. Ask an adult when you are not sure.', 'शेयर करने से पहले रुककर जाँचने से नकली चीज़ फैलने से रुकती है। पक्का न हो तो किसी बड़े से पूछो।', 'షేర్ చేసే ముందు ఆగి సరిచూస్తే నకిలీ వ్యాపించదు. ఖచ్చితంగా తెలియకపోతే పెద్దవాళ్ళను అడగండి.'),
      steps: [
        t('Stop: don’t share yet', 'रुको: अभी शेयर मत करो', 'ఆగండి: ఇప్పుడే షేర్ చేయకండి'),
        t('Look for strange details', 'अजीब बातें ढूँढो', 'విచిత్రమైన వివరాలు వెతకండి'),
        t('Ask an adult or check the news', 'किसी बड़े से पूछो या खबर देखो', 'పెద్దవాళ్ళను అడగండి లేదా వార్తలు చూడండి'),
        t('Share only if it is true', 'सच हो तभी शेयर करो', 'నిజమైతేనే షేర్ చేయండి'),
      ],
    },
    {
      type: 'choose',
      id: 'k7-choose',
      prompt: t('Your friend made a funny AI picture of the teacher as a superhero. What is kind and fair?', 'तुम्हारे दोस्त ने टीचर को सुपरहीरो दिखाती मज़ेदार AI तस्वीर बनाई। क्या करना अच्छा और सही है?', 'మీ స్నేహితుడు టీచర్‌ని సూపర్‌హీరోగా చూపించే సరదా AI బొమ్మ తయారుచేశాడు. ఏది మంచిది, న్యాయం?'),
      hint: t('Would the teacher be happy about it?', 'क्या टीचर इससे खुश होंगी?', 'దీనికి టీచర్ సంతోషిస్తారా?'),
      why: t('Making pictures of real people can hurt them. Ask first, and always say clearly when a picture was made by AI.', 'असली लोगों की तस्वीरें बनाना उन्हें दुख पहुँचा सकता है। पहले पूछो, और हमेशा साफ़ बताओ कि तस्वीर AI ने बनाई है।', 'నిజమైన మనుషుల బొమ్మలు తయారుచేయటం వాళ్ళను బాధపెట్టవచ్చు. ముందు అడగండి, బొమ్మ AI తయారుచేసిందని ఎప్పుడూ స్పష్టంగా చెప్పండి.'),
      options: [
        t('Post it online as if it were real', 'उसे ऑनलाइन असली बताकर डालो', 'నిజమైనదిలా ఆన్‌లైన్‌లో పెట్టండి'),
        t('Ask the teacher first and say it is AI-made', 'पहले टीचर से पूछो और बताओ कि यह AI से बनी है', 'ముందు టీచర్‌ని అడిగి, ఇది AI తయారుచేసినదని చెప్పండి'),
        t('Send it to the whole school quietly', 'चुपचाप पूरे स्कूल को भेज दो', 'నిశ్శబ్దంగా స్కూల్ అంతటికీ పంపండి'),
      ],
      answer: 1,
    },
    scene(
      'school',
      client('happy', 'I told my class the elephant was made by AI. Nobody shares it now.', 'मैंने क्लास को बताया कि हाथी AI ने बनाया था। अब कोई उसे शेयर नहीं करता।', 'ఏనుగును AI తయారుచేసిందని నా క్లాస్‌కి చెప్పాను. ఇప్పుడు ఎవరూ దాన్ని షేర్ చేయటం లేదు.'),
      clue('happy', 'You stopped a fake today, detective!', 'आज तुमने एक नकली चीज़ को रोका, डिटेक्टिव!', 'ఈరోజు నువ్వు ఒక నకిలీని ఆపావు, డిటెక్టివ్!'),
    ),
  ],
  takeaways: [
    t('AI can make pictures, voices and videos of things that never happened.', 'AI ऐसी चीज़ों की तस्वीरें, आवाज़ें और वीडियो बना सकता है जो कभी हुईं ही नहीं।', 'ఎప్పుడూ జరగని వాటి బొమ్మలు, గొంతులు, వీడియోలు AI తయారు చేయగలదు.'),
    t('Look for strange details and check before you share.', 'अजीब बातें ढूँढो और शेयर करने से पहले जाँचो।', 'విచిత్రమైన వివరాలు వెతికి, షేర్ చేసే ముందు సరిచూడండి.'),
    t('Be kind: ask before making pictures of real people, and say when it is AI.', 'अच्छे बनो: असली लोगों की तस्वीर बनाने से पहले पूछो, और बताओ कि वह AI है।', 'మంచిగా ఉండండి: నిజమైన మనుషుల బొమ్మలు చేసే ముందు అడగండి, అది AI అని చెప్పండి.'),
  ],
};

export default k7;
