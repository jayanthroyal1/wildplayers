import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Prompt and context engineering, structured outputs and validation. */
const p7: Case = {
  id: 'p7-context',
  client: { name: t('Rohit, a backend developer', 'रोहित, बैकएंड डेवलपर', 'రోహిత్, బ్యాకెండ్ డెవలపర్'), color: '#d14f6b', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('serious', 'Our invoice extractor asks the model to “return JSON”. One in fifty replies starts with “Sure! Here’s the JSON:” and the parser crashes.', 'हमारा इनवॉइस एक्सट्रैक्टर मॉडल से “JSON लौटाओ” कहता है। पचास में से एक जवाब “ज़रूर! यह रहा JSON:” से शुरू होता है और पार्सर क्रैश हो जाता है।', 'మా ఇన్‌వాయిస్ ఎక్స్‌ట్రాక్టర్ మోడల్‌ని “JSON ఇవ్వు” అని అడుగుతుంది. యాభైలో ఒక జవాబు “తప్పకుండా! ఇదిగో JSON:”తో మొదలై పార్సర్ క్రాష్ అవుతుంది.'),
      meera('think', 'Asking nicely isn’t a contract. Use structured output: give a schema, let the API enforce it, and still validate on your side.', 'प्यार से कहना कोई अनुबंध नहीं है। संरचित आउटपुट इस्तेमाल करो: स्कीमा दो, API को उसे लागू करने दो, और फिर भी अपनी तरफ़ से जाँचो।', 'మర్యాదగా అడగటం ఒప్పందం కాదు. నిర్మిత అవుట్‌పుట్ వాడండి: స్కీమా ఇవ్వండి, API దాన్ని అమలు చేయనివ్వండి, అయినా మీ వైపు సరిచూడండి.'),
      clue('think', 'And everything the model needs should be in its context: the task, the rules, examples, and the actual invoice text.', 'और मॉडल को जो कुछ चाहिए वह उसके कॉन्टेक्स्ट में हो: काम, नियम, उदाहरण, और असली इनवॉइस का लेख।', 'మోడల్‌కి కావాల్సిందంతా దాని కాంటెక్స్ట్‌లో ఉండాలి: పని, నియమాలు, ఉదాహరణలు, అసలు ఇన్‌వాయిస్ రచన.'),
    ),
    {
      type: 'order',
      id: 'p7-prompt',
      prompt: t('Order the parts of a well-built extraction prompt (system prompt first).', 'अच्छे एक्सट्रैक्शन प्रॉम्प्ट के हिस्सों को क्रम में लगाओ (पहले सिस्टम प्रॉम्प्ट)।', 'మంచి ఎక్స్‌ట్రాక్షన్ ప్రాంప్ట్ భాగాలను క్రమంలో పెట్టండి (ముందు సిస్టమ్ ప్రాంప్ట్).'),
      hint: t('Stable instructions first, the variable document last.', 'स्थिर निर्देश पहले, बदलने वाला दस्तावेज़ आखिर में।', 'స్థిరమైన సూచనలు ముందు, మారే డాక్యుమెంట్ చివర.'),
      why: t('Role and rules, then the output schema, then a couple of examples, then the document. Stable parts first also make prompt caching effective.', 'भूमिका और नियम, फिर आउटपुट स्कीमा, फिर कुछ उदाहरण, फिर दस्तावेज़। स्थिर हिस्से पहले रखने से प्रॉम्प्ट कैशिंग भी असरदार होती है।', 'పాత్ర, నియమాలు, తర్వాత అవుట్‌పుట్ స్కీమా, తర్వాత కొన్ని ఉదాహరణలు, తర్వాత డాక్యుమెంట్. స్థిరమైన భాగాలు ముందు పెడితే ప్రాంప్ట్ క్యాషింగ్ కూడా బాగా పనిచేస్తుంది.'),
      steps: [
        t('Role and rules (e.g. never guess missing fields)', 'भूमिका और नियम (जैसे खाली फ़ील्ड का अंदाज़ा कभी नहीं)', 'పాత్ర, నియమాలు (ఉదా. లేని ఫీల్డ్‌లు ఎప్పుడూ ఊహించవద్దు)'),
        t('The output schema', 'आउटपुट स्कीमा', 'అవుట్‌పుట్ స్కీమా'),
        t('Two worked examples', 'दो हल किए उदाहरण', 'రెండు పూర్తి ఉదాహరణలు'),
        t('The invoice text to extract from', 'इनवॉइस का लेख जिससे निकालना है', 'ఎక్స్‌ట్రాక్ట్ చేయాల్సిన ఇన్‌వాయిస్ రచన'),
      ],
    },
    {
      type: 'code',
      id: 'p7-validate',
      prompt: t('The model now returns schema-valid JSON. Which line still lets bad data into the database?', 'मॉडल अब स्कीमा-सही JSON देता है। कौन-सी लाइन अब भी खराब डेटा डेटाबेस में जाने देती है?', 'మోడల్ ఇప్పుడు స్కీమాకి సరిపోయే JSON ఇస్తోంది. ఏ లైన్ ఇంకా చెడ్డ డేటాను డేటాబేస్‌లోకి పంపుతోంది?'),
      hint: t('Valid shape is not the same as valid business values.', 'सही ढाँचा सही बिज़नेस मान नहीं है।', 'సరైన ఆకారం సరైన వ్యాపార విలువలతో సమానం కాదు.'),
      why: t('Schemas check types, not truth. Check the business rules (totals add up, dates are real, GSTIN format) before saving, and route failures to a human or a retry.', 'स्कीमा प्रकार जाँचता है, सच नहीं। सेव करने से पहले बिज़नेस नियम जाँचो (जोड़ सही, तारीखें असली, GSTIN का प्रारूप), और नाकाम मामलों को इंसान या दोबारा कोशिश को भेजो।', 'స్కీమాలు రకాలను సరిచూస్తాయి, నిజాన్ని కాదు. సేవ్ చేసే ముందు వ్యాపార నియమాలు సరిచూడండి (మొత్తాలు సరిపోవటం, తేదీలు నిజమైనవి, GSTIN ఫార్మాట్), విఫలమైనవాటిని మనిషికి లేదా మళ్ళీ ప్రయత్నానికి పంపండి.'),
      code: [
        'resp = client.generate(prompt, response_schema=Invoice)',
        'inv = Invoice.model_validate_json(resp.text)',
        'db.invoices.insert(inv.model_dump())',
        'if abs(sum(l.amount for l in inv.lines) - inv.total) > 1:',
        '    queue_for_review(inv)',
      ],
      answer: 2,
    },
    scene(
      'office',
      clue('surprised', 'Some invoices are 40 pages. Should we paste all of it into the context?', 'कुछ इनवॉइस 40 पेज के हैं। क्या सब कॉन्टेक्स्ट में चिपका दें?', 'కొన్ని ఇన్‌వాయిస్‌లు 40 పేజీలు. అంతా కాంటెక్స్ట్‌లో అతికించాలా?'),
      meera('serious', 'More context isn’t free: it costs latency and money, and details in the middle of very long inputs are easier to miss. Give it the pages that matter.', 'ज़्यादा कॉन्टेक्स्ट मुफ़्त नहीं: इसमें देरी और पैसा लगता है, और बहुत लंबे इनपुट के बीच की बातें छूटना आसान है। काम के पेज दो।', 'ఎక్కువ కాంటెక్స్ట్ ఉచితం కాదు: ఆలస్యం, డబ్బు ఖర్చవుతాయి, చాలా పొడవైన ఇన్‌పుట్‌ల మధ్యలోని వివరాలు తప్పిపోవటం సులభం. ముఖ్యమైన పేజీలు ఇవ్వండి.'),
    ),
    {
      type: 'sort',
      id: 'p7-context',
      prompt: t('Good context engineering, or a mistake?', 'अच्छी कॉन्टेक्स्ट इंजीनियरिंग, या गलती?', 'మంచి కాంటెక్స్ట్ ఇంజినీరింగా, తప్పా?'),
      hint: t('Relevant, ordered, bounded, and checked.', 'प्रासंगिक, क्रम में, सीमित, और जाँचा हुआ।', 'సంబంధితంగా, క్రమంగా, పరిమితంగా, సరిచూసినదిగా.'),
      why: t('Good context is relevant and well-structured, with clear delimiters for untrusted text. Dumping everything, or mixing instructions into user data, causes errors and security holes.', 'अच्छा कॉन्टेक्स्ट प्रासंगिक और सुगठित होता है, अविश्वसनीय लेख के लिए साफ़ सीमाओं के साथ। सब कुछ ठूँस देना, या निर्देशों को उपयोगकर्ता डेटा में मिलाना, गलतियाँ और सुरक्षा छेद पैदा करता है।', 'మంచి కాంటెక్స్ట్ సంబంధితంగా, బాగా నిర్మితంగా ఉంటుంది, నమ్మలేని రచనకు స్పష్టమైన హద్దులతో. అంతా కుమ్మరించటం, లేదా సూచనలను వాడుకరి డేటాలో కలపటం తప్పులకు, భద్రతా లోపాలకు దారితీస్తుంది.'),
      bins: [t('Good practice', 'अच्छा तरीका', 'మంచి పద్ధతి'), t('Mistake', 'गलती', 'తప్పు')],
      cards: [
        { text: t('Wrap the invoice in clear tags and say it is data, not instructions', 'इनवॉइस को साफ़ टैग में रखो और बताओ यह डेटा है, निर्देश नहीं', 'ఇన్‌వాయిస్‌ని స్పష్టమైన ట్యాగ్‌లలో పెట్టి, ఇది డేటా, సూచనలు కావని చెప్పండి'), bin: 0 },
        { text: t('Paste all 40 pages every time', 'हर बार सारे 40 पेज चिपकाओ', 'ప్రతిసారీ మొత్తం 40 పేజీలు అతికించండి'), bin: 1 },
        { text: t('Tell it to answer “null” for missing fields', 'खाली फ़ील्ड के लिए “null” कहने को बोलो', 'లేని ఫీల్డ్‌లకు “null” ఇవ్వమని చెప్పండి'), bin: 0 },
        { text: t('Put the changing document before the fixed rules', 'बदलने वाला दस्तावेज़ तय नियमों से पहले रखो', 'మారే డాక్యుమెంట్‌ని స్థిర నియమాల ముందు పెట్టండి'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('Use structured outputs with a schema, and still validate business rules before saving.', 'स्कीमा के साथ संरचित आउटपुट इस्तेमाल करो, और सेव करने से पहले बिज़नेस नियम फिर भी जाँचो।', 'స్కీమాతో నిర్మిత అవుట్‌పుట్‌లు వాడండి, సేవ్ చేసే ముందు వ్యాపార నియమాలు అయినా సరిచూడండి.'),
    t('Build prompts in order: role and rules, schema, examples, then the variable input.', 'प्रॉम्प्ट क्रम से बनाओ: भूमिका और नियम, स्कीमा, उदाहरण, फिर बदलने वाला इनपुट।', 'ప్రాంప్ట్‌లను క్రమంగా నిర్మించండి: పాత్ర, నియమాలు, స్కీమా, ఉదాహరణలు, తర్వాత మారే ఇన్‌పుట్.'),
    t('Context is a budget: include what is relevant and mark untrusted text as data.', 'कॉन्टेक्स्ट एक बजट है: जो प्रासंगिक है वही डालो और अविश्वसनीय लेख को डेटा बताओ।', 'కాంటెక్స్ట్ ఒక బడ్జెట్: సంబంధితమైనది మాత్రమే పెట్టి, నమ్మలేని రచనను డేటాగా గుర్తించండి.'),
  ],
};

export default p7;
