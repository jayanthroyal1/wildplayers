import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Privacy and safety with AI apps. */
const k8: Case = {
  id: 'k8-detective-rules',
  client: { name: t('Arjun', 'अर्जुन', 'అర్జున్'), color: '#2fb4e8', kind: 'child' },
  steps: [
    scene(
      'home',
      client('think', 'A fun chat app wants to be my friend. It asked my full name, my school and where I live.', 'एक मज़ेदार चैट ऐप मेरा दोस्त बनना चाहता है। उसने मेरा पूरा नाम, स्कूल और घर का पता पूछा।', 'ఒక సరదా చాట్ యాప్ నా స్నేహితుడు కావాలంటోంది. నా పూర్తి పేరు, స్కూల్, ఎక్కడ ఉంటానో అడిగింది.'),
      meera('serious', 'Good thing you came to us first. Some things are private, even from a friendly app.', 'अच्छा हुआ तुम पहले हमारे पास आए। कुछ बातें निजी होती हैं, अच्छे-से ऐप से भी।', 'ముందు మా దగ్గరికి రావటం మంచిదైంది. కొన్ని విషయాలు వ్యక్తిగతం, స్నేహపూర్వక యాప్ నుండి కూడా.'),
      clue('happy', 'Time to learn the Detective Rules!', 'डिटेक्टिव के नियम सीखने का समय!', 'డిటెక్టివ్ నియమాలు నేర్చుకునే సమయం!'),
    ),
    {
      type: 'sort',
      id: 'k8-sort',
      prompt: t('What is OK to tell a chat app, and what should stay private?', 'चैट ऐप को क्या बताना ठीक है, और क्या निजी रहना चाहिए?', 'చాట్ యాప్‌కి ఏది చెప్పవచ్చు, ఏది వ్యక్తిగతంగా ఉంచాలి?'),
      hint: t('Private things could help a stranger find you.', 'निजी बातें किसी अजनबी को तुम तक पहुँचा सकती हैं।', 'వ్యక్తిగత విషయాలు అపరిచితుడు మిమ్మల్ని కనుక్కునేలా చేయవచ్చు.'),
      why: t('Apps can keep what you type. Never share things that could let a stranger find you or get into your accounts.', 'ऐप तुम्हारा लिखा रख सकते हैं। ऐसी चीज़ें कभी मत बताओ जिनसे कोई अजनबी तुम्हें ढूँढ ले या तुम्हारे अकाउंट में घुस जाए।', 'మీరు టైప్ చేసింది యాప్‌లు దాచుకోవచ్చు. అపరిచితుడు మిమ్మల్ని కనుక్కునేలా లేదా మీ ఖాతాల్లోకి వెళ్ళేలా చేసేవి ఎప్పుడూ చెప్పకండి.'),
      bins: [t('OK to share', 'बताना ठीक', 'చెప్పవచ్చు'), t('Keep private', 'निजी रखो', 'వ్యక్తిగతంగా ఉంచండి')],
      cards: [
        { text: t('My favourite colour', 'मेरा पसंदीदा रंग', 'నాకు ఇష్టమైన రంగు'), bin: 0 },
        { text: t('My home address', 'मेरे घर का पता', 'మా ఇంటి చిరునామా'), bin: 1 },
        { text: t('A password', 'पासवर्ड', 'పాస్‌వర్డ్'), bin: 1 },
        { text: t('That I like cricket', 'कि मुझे क्रिकेट पसंद है', 'నాకు క్రికెట్ ఇష్టమని'), bin: 0 },
        { text: t('My school’s name and class', 'मेरे स्कूल का नाम और क्लास', 'నా స్కూల్ పేరు, తరగతి'), bin: 1 },
        { text: t('A photo of my face', 'मेरे चेहरे की फ़ोटो', 'నా ముఖం ఫోటో'), bin: 1 },
      ],
    },
    {
      type: 'choose',
      id: 'k8-choose',
      prompt: t('The app says: “Send me a photo and your address, it’s a secret between us!” What do you do?', 'ऐप कहता है: “मुझे अपनी फ़ोटो और पता भेजो, यह हमारे बीच का राज़ है!” तुम क्या करोगे?', 'యాప్ అంటోంది: “నీ ఫోటో, చిరునామా పంపు, ఇది మన మధ్య రహస్యం!” మీరు ఏం చేస్తారు?'),
      hint: t('A “secret” from your parents is a warning sign.', 'माता-पिता से “राज़” रखना खतरे का संकेत है।', 'తల్లిదండ్రుల నుండి “రహస్యం” ఒక హెచ్చరిక.'),
      why: t('Nothing safe asks you to keep secrets from your family. Stop, don’t send anything, and tell a grown-up you trust.', 'कोई भी सुरक्षित चीज़ तुमसे परिवार से राज़ रखने को नहीं कहती। रुको, कुछ मत भेजो, और किसी भरोसेमंद बड़े को बताओ।', 'సురక్షితమైనది ఏదీ కుటుంబం నుండి రహస్యాలు దాచమని అడగదు. ఆగండి, ఏమీ పంపకండి, మీరు నమ్మే పెద్దవాళ్ళకు చెప్పండి.'),
      options: [
        t('Send it, the app is friendly', 'भेज दो, ऐप अच्छा है', 'పంపేయండి, యాప్ స్నేహపూర్వకం'),
        t('Don’t send it, and tell a parent or teacher', 'मत भेजो, और माता-पिता या टीचर को बताओ', 'పంపకండి, తల్లిదండ్రులకు లేదా టీచర్‌కి చెప్పండి'),
        t('Send only the photo', 'सिर्फ़ फ़ोटो भेजो', 'ఫోటో మాత్రమే పంపండి'),
      ],
      answer: 1,
    },
    {
      type: 'match',
      id: 'k8-match',
      prompt: t('Match each situation to the Detective Rule.', 'हर स्थिति को सही डिटेक्टिव नियम से मिलाओ।', 'ప్రతి సందర్భాన్ని సరైన డిటెక్టివ్ నియమంతో జతచేయండి.'),
      hint: t('Each rule keeps you safe in a different way.', 'हर नियम तुम्हें अलग तरह से सुरक्षित रखता है।', 'ప్రతి నియమం మిమ్మల్ని వేరే విధంగా కాపాడుతుంది.'),
      why: t('These rules work for every app and every AI: keep private things private, check facts, and ask a grown-up.', 'ये नियम हर ऐप और हर AI पर लागू होते हैं: निजी बातें निजी रखो, तथ्य जाँचो, और किसी बड़े से पूछो।', 'ఈ నియమాలు ప్రతి యాప్‌కి, ప్రతి AIకి పనిచేస్తాయి: వ్యక్తిగతమైనవి వ్యక్తిగతంగా ఉంచండి, వాస్తవాలు సరిచూడండి, పెద్దవాళ్ళను అడగండి.'),
      pairs: [
        [t('Asked for a password', 'पासवर्ड माँगा', 'పాస్‌వర్డ్ అడిగింది'), t('Never share it', 'कभी मत बताओ', 'ఎప్పుడూ చెప్పకండి')],
        [t('AI gave a strange fact', 'AI ने अजीब तथ्य बताया', 'AI విచిత్రమైన వాస్తవం చెప్పింది'), t('Check it somewhere else', 'कहीं और जाँचो', 'వేరే చోట సరిచూడండి')],
        [t('Chat made you feel scared', 'चैट से डर लगा', 'చాట్ వల్ల భయం వేసింది'), t('Tell a grown-up', 'किसी बड़े को बताओ', 'పెద్దవాళ్ళకు చెప్పండి')],
      ],
    },
    scene(
      'office',
      meera('happy', 'You know the rules now. You have solved every Kids case, detective!', 'अब तुम नियम जानते हो। तुमने बच्चों के सारे केस सुलझा लिए, डिटेक्टिव!', 'ఇప్పుడు నీకు నియమాలు తెలుసు. పిల్లల కేసులన్నీ ఛేదించావు, డిటెక్టివ్!'),
      clue('happy', 'Beep beep! That means a certificate!', 'बीप बीप! इसका मतलब प्रमाणपत्र!', 'బీప్ బీప్! అంటే సర్టిఫికెట్!'),
    ),
  ],
  takeaways: [
    t('Keep private things private: address, school, passwords, photos.', 'निजी बातें निजी रखो: पता, स्कूल, पासवर्ड, फ़ोटो।', 'వ్యక్తిగతమైనవి వ్యక్తిగతంగా ఉంచండి: చిరునామా, స్కూల్, పాస్‌వర్డ్‌లు, ఫోటోలు.'),
    t('No safe app asks you to keep secrets from your family.', 'कोई सुरक्षित ऐप परिवार से राज़ रखने को नहीं कहता।', 'సురక్షితమైన యాప్ ఏదీ కుటుంబం నుండి రహస్యాలు దాచమని అడగదు.'),
    t('When something feels wrong, stop and tell a grown-up.', 'जब कुछ गलत लगे, रुको और किसी बड़े को बताओ।', 'ఏదైనా తప్పుగా అనిపిస్తే, ఆగి పెద్దవాళ్ళకు చెప్పండి.'),
  ],
};

export default k8;
