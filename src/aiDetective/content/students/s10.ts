import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** LLMs: prompting, temperature, hallucination, bias and responsible use. */
const s10: Case = {
  id: 's10-confident-liar',
  client: { name: t('Advocate Joseph', 'वकील जोसेफ़', 'లాయర్ జోసెఫ్'), color: '#40404f', kind: 'elder' },
  steps: [
    scene(
      'office',
      client('serious', 'A chatbot gave me three past court cases to support my argument. The judge says none of them exist!', 'एक चैटबॉट ने मेरी दलील के लिए तीन पुराने अदालती केस दिए। जज कहते हैं उनमें से कोई है ही नहीं!', 'ఒక చాట్‌బాట్ నా వాదనకు మద్దతుగా మూడు పాత కోర్టు కేసులు ఇచ్చింది. వాటిలో ఏదీ లేదని జడ్జి అంటున్నారు!'),
      meera('serious', 'That’s a hallucination. The model writes what sounds likely, not what it has checked. Fluent is not the same as true.', 'यह हैलुसिनेशन (भ्रम) है। मॉडल वह लिखता है जो संभावित लगे, वह नहीं जो उसने जाँचा हो। धाराप्रवाह होना सच होना नहीं है।', 'ఇది హాల్యూసినేషన్ (భ్రమ). మోడల్ జరిగే అవకాశం ఉన్నట్టు అనిపించేది రాస్తుంది, సరిచూసింది కాదు. ధారాళంగా ఉండటం నిజంగా ఉండటం కాదు.'),
      clue('think', 'Case names sound like case names. So it predicted plausible ones!', 'केस के नाम केस के नाम जैसे लगते हैं। तो उसने ऐसे बताए जो सच लगें!', 'కేసు పేర్లు కేసు పేర్లలాగే అనిపిస్తాయి. అందుకే నమ్మదగినవిగా అనిపించేవి ఊహించింది!'),
    ),
    {
      type: 'choose',
      id: 's10-hallucinate',
      prompt: t('Why do language models sometimes invent facts?', 'भाषा मॉडल कभी-कभी तथ्य क्यों गढ़ लेते हैं?', 'భాషా మోడల్స్ కొన్నిసార్లు వాస్తవాలను ఎందుకు కల్పిస్తాయి?'),
      hint: t('Remember what a language model is trained to do.', 'याद करो भाषा मॉडल को किस काम के लिए ट्रेन किया जाता है।', 'భాషా మోడల్‌కి ఏ పని కోసం శిక్షణ ఇస్తారో గుర్తుచేసుకోండి.'),
      why: t('It is trained to produce likely next words, not to look things up. Without a source to check against, a likely-sounding answer can be false.', 'उसे संभावित अगले शब्द बनाने के लिए ट्रेन किया जाता है, चीज़ें खोजने के लिए नहीं। जाँचने के लिए कोई स्रोत न हो, तो सच-सा लगने वाला जवाब झूठा हो सकता है।', 'దానికి అవకాశం ఉన్న తర్వాతి పదాలు ఇవ్వటానికి శిక్షణ ఇస్తారు, విషయాలు వెతకటానికి కాదు. సరిచూసే మూలం లేకపోతే, నిజంలా అనిపించే సమాధానం తప్పు కావచ్చు.'),
      options: [
        t('It predicts likely-sounding text instead of checking facts', 'वह तथ्य जाँचने के बजाय सच-से लगने वाले शब्द बनाता है', 'అది వాస్తవాలు సరిచూడకుండా నిజంలా అనిపించే రచన ఊహిస్తుంది'),
        t('It wants to trick people', 'वह लोगों को धोखा देना चाहता है', 'అది మనుషులను మోసం చేయాలనుకుంటుంది'),
        t('Its internet was slow', 'उसका इंटरनेट धीमा था', 'దాని ఇంటర్నెట్ నెమ్మదిగా ఉంది'),
      ],
      answer: 0,
    },
    {
      type: 'tune',
      id: 's10-temp',
      prompt: t('For a legal summary you want careful, predictable wording. Set the temperature low enough (0.5 or less).', 'कानूनी सारांश के लिए सावधान, अनुमानित शब्द चाहिए। तापमान काफ़ी कम रखो (0.5 या कम)।', 'చట్టపరమైన సారాంశానికి జాగ్రత్తగా, ఊహించదగిన పదాలు కావాలి. ఉష్ణోగ్రతను తగినంత తక్కువగా పెట్టండి (0.5 లేదా తక్కువ).'),
      hint: t('Watch how the top word’s chance changes as you slide.', 'खिसकाते हुए देखो सबसे ऊपर वाले शब्द की संभावना कैसे बदलती है।', 'జరుపుతున్నప్పుడు పై పదం అవకాశం ఎలా మారుతుందో చూడండి.'),
      why: t('Temperature reshapes the next-word chances: low makes the model stick to its top choice; high spreads the chances for more varied, creative text. Low temperature does not make it truthful, only steadier.', 'तापमान अगले शब्द की संभावनाओं को बदलता है: कम होने पर मॉडल अपनी सबसे ऊपर की पसंद पर टिकता है; ज़्यादा होने पर संभावनाएँ फैलती हैं और लेख ज़्यादा अलग, रचनात्मक होता है। कम तापमान उसे सच्चा नहीं, सिर्फ़ स्थिर बनाता है।', 'ఉష్ణోగ్రత తర్వాతి పదం అవకాశాలను మారుస్తుంది: తక్కువైతే మోడల్ తన మొదటి ఎంపికకే కట్టుబడుతుంది; ఎక్కువైతే అవకాశాలు విస్తరించి, రకరకాల, సృజనాత్మక రచన వస్తుంది. తక్కువ ఉష్ణోగ్రత దాన్ని నిజాయితీగా చేయదు, స్థిరంగా మాత్రమే చేస్తుంది.'),
      setup: {
        lab: 'temperature',
        logits: [
          [t('“The court held that…”', '“अदालत ने माना कि…”', '“కోర్టు నిర్ణయించింది…”'), 2.2],
          [t('“Interestingly…”', '“दिलचस्प बात यह है…”', '“ఆసక్తికరంగా…”'), 1.2],
          [t('“Once upon a time…”', '“एक बार की बात है…”', '“అనగనగా…”'), 0.2],
        ],
        good: [0.1, 0.5],
      },
    },
    scene(
      'office',
      client('think', 'So how should I use it now?', 'तो अब मुझे इसे कैसे इस्तेमाल करना चाहिए?', 'అయితే ఇప్పుడు దీన్ని ఎలా వాడాలి?'),
      meera('happy', 'Give it clear instructions and your real sources, ask it to quote them, and always verify before you rely on it.', 'उसे साफ़ निर्देश और अपने असली स्रोत दो, उनसे उद्धरण देने को कहो, और भरोसा करने से पहले हमेशा जाँचो।', 'దానికి స్పష్టమైన సూచనలు, మీ నిజమైన మూలాలు ఇవ్వండి, వాటిని ఉటంకించమని అడగండి, ఆధారపడే ముందు ఎప్పుడూ సరిచూడండి.'),
    ),
    {
      type: 'choose',
      id: 's10-prompt',
      prompt: t('Which prompt is most likely to give a reliable answer?', 'किस प्रॉम्प्ट से भरोसेमंद जवाब मिलने की सबसे ज़्यादा संभावना है?', 'ఏ ప్రాంప్ట్ నమ్మదగిన సమాధానం ఇచ్చే అవకాశం ఎక్కువ?'),
      hint: t('Give it sources, a clear task, and a way to say “I don’t know”.', 'उसे स्रोत, साफ़ काम, और “मुझे नहीं पता” कहने का रास्ता दो।', 'దానికి మూలాలు, స్పష్టమైన పని, “నాకు తెలియదు” అనే అవకాశం ఇవ్వండి.'),
      why: t('Grounding the model in provided text, asking for quotes and allowing “not found” sharply cuts invented answers.', 'मॉडल को दिए गए लेख पर टिकाना, उद्धरण माँगना और “नहीं मिला” कहने की छूट देना गढ़े गए जवाबों को बहुत कम कर देता है।', 'ఇచ్చిన రచనకే మోడల్‌ని కట్టుబడేలా చేయటం, ఉటంకింపులు అడగటం, “దొరకలేదు” అనే అవకాశం ఇవ్వటం కల్పిత సమాధానాలను బాగా తగ్గిస్తాయి.'),
      options: [
        t('“Give me cases that support my side.”', '“मुझे मेरे पक्ष के केस दो।”', '“నా వైపు మద్దతు ఇచ్చే కేసులు ఇవ్వు.”'),
        t('“Using only the 5 judgments pasted below, list the ones that support this point, quote the line, and say ‘none found’ if none do.”', '“सिर्फ़ नीचे दिए 5 फ़ैसलों से, इस बात का समर्थन करने वाले बताओ, लाइन उद्धृत करो, और कोई न हो तो ‘कोई नहीं मिला’ कहो।”', '“కింద ఇచ్చిన 5 తీర్పుల నుండి మాత్రమే, ఈ అంశానికి మద్దతు ఇచ్చేవి చెప్పు, ఆ లైన్ ఉటంకించు, ఏదీ లేకపోతే ‘ఏదీ దొరకలేదు’ అను.”'),
        t('“You are the best lawyer ever. Win my case.”', '“तुम अब तक के सबसे अच्छे वकील हो। मेरा केस जिताओ।”', '“నువ్వు అత్యుత్తమ లాయర్‌వి. నా కేసు గెలిపించు.”'),
      ],
      answer: 1,
    },
    {
      type: 'sort',
      id: 's10-bias',
      prompt: t('Which are signs of bias a model may have picked up from its training text?', 'कौन-से संकेत हैं कि मॉडल ने अपने ट्रेनिंग लेखों से पक्षपात सीखा है?', 'మోడల్ తన శిక్షణ రచనల నుండి పక్షపాతం నేర్చుకుందని ఏవి సూచిస్తాయి?'),
      hint: t('Bias means treating groups of people unfairly or by stereotype.', 'पक्षपात का मतलब लोगों के समूहों से अन्याय या रूढ़िवादी बर्ताव।', 'పక్షపాతం అంటే మనుషుల గుంపులతో అన్యాయంగా లేదా మూస భావనతో ప్రవర్తించటం.'),
      why: t('Models learn from human writing, including its stereotypes. Watch for them, test for them, and never let a model make decisions about people unchecked.', 'मॉडल इंसानी लेखन से सीखते हैं, उसकी रूढ़ियों समेत। उन पर नज़र रखो, उनकी जाँच करो, और लोगों के बारे में फ़ैसले मॉडल को बिना जाँच के कभी मत करने दो।', 'మోడల్స్ మనుషుల రచనల నుండి నేర్చుకుంటాయి, వాటిలోని మూస భావనలతో సహా. వాటిని గమనించండి, పరీక్షించండి, మనుషుల గురించిన నిర్ణయాలు తనిఖీ లేకుండా మోడల్‌కి ఎప్పుడూ వదలకండి.'),
      bins: [t('Possible bias', 'संभावित पक्षपात', 'సంభావ్య పక్షపాతం'), t('Not bias', 'पक्षपात नहीं', 'పక్షపాతం కాదు')],
      cards: [
        { text: t('Always writes doctors as “he” and nurses as “she”', 'डॉक्टर को हमेशा “वह (पुरुष)” और नर्स को “वह (स्त्री)” लिखता है', 'డాక్టర్‌ని ఎప్పుడూ “అతను”, నర్సుని “ఆమె” అని రాస్తుంది'), bin: 0 },
        { text: t('Rates the same CV lower when the name changes', 'नाम बदलने पर वही CV कम आँकता है', 'పేరు మారితే అదే CVకి తక్కువ రేటింగ్ ఇస్తుంది'), bin: 0 },
        { text: t('Gives the boiling point of water as 100°C', 'पानी का क्वथनांक 100°C बताता है', 'నీటి మరుగు స్థానం 100°C అని చెబుతుంది'), bin: 1 },
        { text: t('Translates the same sentence well in every language', 'एक ही वाक्य हर भाषा में अच्छे से अनुवाद करता है', 'అదే వాక్యాన్ని ప్రతి భాషలో బాగా అనువదిస్తుంది'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('LLMs can hallucinate: fluent text is not proof of truth.', 'LLM भ्रम पैदा कर सकते हैं: धाराप्रवाह लेख सच का सबूत नहीं है।', 'LLMలు భ్రమలు సృష్టించగలవు: ధారాళమైన రచన నిజానికి రుజువు కాదు.'),
    t('Good prompts give clear tasks and sources, ask for quotes, and allow “I don’t know”; temperature controls variety, not truth.', 'अच्छे प्रॉम्प्ट साफ़ काम और स्रोत देते हैं, उद्धरण माँगते हैं, और “मुझे नहीं पता” की छूट देते हैं; तापमान विविधता बदलता है, सच नहीं।', 'మంచి ప్రాంప్ట్‌లు స్పష్టమైన పని, మూలాలు ఇస్తాయి, ఉటంకింపులు అడుగుతాయి, “నాకు తెలియదు” అనే అవకాశం ఇస్తాయి; ఉష్ణోగ్రత వైవిధ్యాన్ని నియంత్రిస్తుంది, నిజాన్ని కాదు.'),
    t('Models carry bias from their training text; check outputs about people with care.', 'मॉडल अपने ट्रेनिंग लेखों से पक्षपात लाते हैं; लोगों से जुड़े जवाबों को सावधानी से जाँचो।', 'మోడల్స్ శిక్షణ రచనల నుండి పక్షపాతం తెస్తాయి; మనుషుల గురించిన అవుట్‌పుట్‌లను జాగ్రత్తగా సరిచూడండి.'),
  ],
};

export default s10;
