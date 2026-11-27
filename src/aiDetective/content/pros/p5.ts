import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Transformer internals: Q/K/V attention, causal masks, positions and the KV cache. */
const p5: Case = {
  id: 'p5-attention',
  client: { name: t('Divya, an inference engineer', 'दिव्या, इन्फ़रेंस इंजीनियर', 'దివ్య, ఇన్‌ఫరెన్స్ ఇంజినీర్'), color: '#0f8f9f', kind: 'adult' },
  steps: [
    scene(
      'server',
      client('think', 'Our chat service slows down badly as conversations get longer, and memory keeps climbing. I need to understand why.', 'बातचीत लंबी होने पर हमारी चैट सर्विस बहुत धीमी हो जाती है, और मेमोरी बढ़ती जाती है। मुझे समझना है क्यों।', 'సంభాషణలు పొడవైనకొద్దీ మా చాట్ సర్వీస్ బాగా నెమ్మదిస్తుంది, మెమరీ పెరుగుతూనే ఉంటుంది. ఎందుకో అర్థం చేసుకోవాలి.'),
      meera('think', 'Then let’s open the transformer. Each token makes a query, a key and a value. Queries are compared with keys to decide how much of each value to mix in.', 'तो चलो ट्रांसफ़ॉर्मर खोलें। हर टोकन एक क्वेरी, एक की और एक वैल्यू बनाता है। क्वेरी की तुलना की से होती है, यह तय करने को कि हर वैल्यू कितनी मिलानी है।', 'అయితే ట్రాన్స్‌ఫార్మర్ తెరుద్దాం. ప్రతి టోకెన్ ఒక క్వెరీ, ఒక కీ, ఒక వాల్యూ తయారుచేస్తుంది. ప్రతి వాల్యూని ఎంత కలపాలో నిర్ణయించటానికి క్వెరీలను కీలతో పోలుస్తారు.'),
      clue('happy', 'softmax(Q·Kᵀ / √d) · V. The √d keeps the scores from getting too sharp.', 'softmax(Q·Kᵀ / √d) · V। √d स्कोर को बहुत तीखा होने से रोकता है।', 'softmax(Q·Kᵀ / √d) · V. √d స్కోర్‌లు మరీ పదునుగా అవ్వకుండా ఆపుతుంది.'),
    ),
    {
      type: 'match',
      id: 'p5-qkv',
      prompt: t('Match each piece of attention to its role.', 'अटेंशन के हर हिस्से को उसकी भूमिका से मिलाओ।', 'అటెన్షన్ ప్రతి భాగాన్ని దాని పాత్రతో జతచేయండి.'),
      hint: t('Think of a library: what you’re looking for, the labels on the shelves, and the books.', 'लाइब्रेरी सोचो: तुम क्या ढूँढ रहे हो, अलमारियों पर लेबल, और किताबें।', 'గ్రంథాలయం ఆలోచించండి: మీరు వెతికేది, అరల మీద లేబుల్స్, పుస్తకాలు.'),
      why: t('Queries ask, keys advertise, values carry content. The softmax of query–key scores weights the values; multiple heads do this in parallel to capture different relations.', 'क्वेरी पूछती है, की बताती है, वैल्यू सामग्री लाती है। क्वेरी–की स्कोर का softmax वैल्यू को वज़न देता है; कई हेड यह साथ-साथ करते हैं ताकि अलग-अलग रिश्ते पकड़ सकें।', 'క్వెరీలు అడుగుతాయి, కీలు ప్రకటిస్తాయి, వాల్యూలు విషయం మోస్తాయి. క్వెరీ–కీ స్కోర్‌ల softmax వాల్యూలకు బరువు ఇస్తుంది; వేర్వేరు సంబంధాలు పట్టుకోవటానికి చాలా హెడ్‌లు ఇది సమాంతరంగా చేస్తాయి.'),
      pairs: [
        [t('Query', 'क्वेरी', 'క్వెరీ'), t('What this token is looking for', 'यह टोकन क्या ढूँढ रहा है', 'ఈ టోకెన్ దేని కోసం వెతుకుతోంది')],
        [t('Key', 'की', 'కీ'), t('What each token offers to be matched on', 'हर टोकन किस आधार पर मिलान देता है', 'ప్రతి టోకెన్ దేని ఆధారంగా జతకావటానికి అందిస్తుంది')],
        [t('Value', 'वैल्यू', 'వాల్యూ'), t('The content passed along if matched', 'मिलान होने पर आगे दी जाने वाली सामग्री', 'జతైతే ముందుకు పంపే విషయం')],
        [t('Causal mask', 'कॉज़ल मास्क', 'కాజల్ మాస్క్'), t('Stops tokens seeing the future', 'टोकन को भविष्य देखने से रोकता है', 'టోకెన్లు భవిష్యత్తు చూడకుండా ఆపుతుంది')],
      ],
    },
    {
      type: 'choose',
      id: 'p5-position',
      prompt: t('Attention by itself treats its input as a set. What gives the model word order?', 'अटेंशन खुद इनपुट को एक समूह की तरह देखता है। मॉडल को शब्दों का क्रम कौन देता है?', 'అటెన్షన్ తనంతట తాను ఇన్‌పుట్‌ని ఒక సమితిగా చూస్తుంది. మోడల్‌కి పదాల క్రమాన్ని ఏది ఇస్తుంది?'),
      hint: t('Something must be added to each token that depends on where it sits.', 'हर टोकन में कुछ जोड़ना होगा जो उसकी जगह पर निर्भर हो।', 'ప్రతి టోకెన్‌కి అది ఉన్న స్థానంపై ఆధారపడేది ఏదో జోడించాలి.'),
      why: t('Positional information (learned embeddings, sinusoidal codes, or rotary embeddings like RoPE applied to queries and keys) lets attention tell “dog bites man” from “man bites dog”.', 'स्थान की जानकारी (सीखी एम्बेडिंग, साइनसॉइडल कोड, या क्वेरी और की पर लगने वाली RoPE जैसी रोटरी एम्बेडिंग) अटेंशन को “कुत्ते ने आदमी को काटा” और “आदमी ने कुत्ते को काटा” में फ़र्क करने देती है।', 'స్థాన సమాచారం (నేర్చుకున్న ఎంబెడ్డింగ్‌లు, సైనుసాయిడల్ కోడ్‌లు, లేదా క్వెరీలు, కీలపై వర్తించే RoPE లాంటి రోటరీ ఎంబెడ్డింగ్‌లు) “కుక్క మనిషిని కరిచింది”ని “మనిషి కుక్కను కరిచాడు” నుండి వేరు చేయనిస్తుంది.'),
      options: [
        t('Positional encodings or rotary embeddings', 'पोज़िशनल एन्कोडिंग या रोटरी एम्बेडिंग', 'పొజిషనల్ ఎన్‌కోడింగ్‌లు లేదా రోటరీ ఎంబెడ్డింగ్‌లు'),
        t('The tokenizer sorts the words', 'टोकनाइज़र शब्दों को क्रम में लगाता है', 'టోకనైజర్ పదాలను క్రమంలో పెడుతుంది'),
        t('Bigger batch size', 'बड़ा बैच साइज़', 'పెద్ద బ్యాచ్ సైజ్'),
      ],
      answer: 0,
    },
    scene(
      'server',
      clue('surprised', 'When generating token 2,001, does it recompute keys and values for the first 2,000 again?', 'टोकन 2,001 बनाते समय क्या वह पहले 2,000 की की और वैल्यू फिर से निकालता है?', 'టోకెన్ 2,001 తయారుచేసేటప్పుడు మొదటి 2,000 కీలు, వాల్యూలు మళ్ళీ లెక్కిస్తుందా?'),
      meera('happy', 'Not with a KV cache: past keys and values are stored and reused. Fast, but the cache grows with every token, per layer and per head. That’s Divya’s memory climb.', 'KV कैश के साथ नहीं: पिछली की और वैल्यू रखी जाती हैं और दोबारा इस्तेमाल होती हैं। तेज़, पर कैश हर टोकन के साथ, हर परत और हर हेड के लिए बढ़ता है। यही दिव्या की बढ़ती मेमोरी है।', 'KV క్యాష్‌తో అలా కాదు: గత కీలు, వాల్యూలు దాచి మళ్ళీ వాడతారు. వేగంగా ఉంటుంది, కానీ ప్రతి టోకెన్‌తో, ప్రతి పొరకు, ప్రతి హెడ్‌కు క్యాష్ పెరుగుతుంది. అదే దివ్య మెమరీ పెరుగుదల.'),
    ),
    {
      type: 'sort',
      id: 'p5-memory',
      prompt: t('Which changes reduce KV-cache memory per conversation?', 'कौन-से बदलाव हर बातचीत की KV-कैश मेमोरी घटाते हैं?', 'ఏ మార్పులు ప్రతి సంభాషణకు KV-క్యాష్ మెమరీని తగ్గిస్తాయి?'),
      hint: t('Cache size ≈ layers × KV heads × head size × tokens × bytes per number.', 'कैश का आकार ≈ परतें × KV हेड × हेड का आकार × टोकन × हर संख्या के बाइट।', 'క్యాష్ పరిమాణం ≈ పొరలు × KV హెడ్‌లు × హెడ్ పరిమాణం × టోకెన్లు × ప్రతి సంఖ్యకు బైట్లు.'),
      why: t('Fewer KV heads (grouped-query attention), fewer bytes per value (cache quantization) and fewer kept tokens (trimming or summarising old turns) all shrink the cache. More layers or a longer context window grow it.', 'कम KV हेड (ग्रुप्ड-क्वेरी अटेंशन), हर वैल्यू के कम बाइट (कैश क्वांटाइज़ेशन) और कम रखे गए टोकन (पुरानी बातें काटना या सारांश बनाना), सब कैश छोटा करते हैं। ज़्यादा परतें या लंबी कॉन्टेक्स्ट विंडो उसे बढ़ाती हैं।', 'తక్కువ KV హెడ్‌లు (గ్రూప్డ్-క్వెరీ అటెన్షన్), ప్రతి వాల్యూకి తక్కువ బైట్లు (క్యాష్ క్వాంటైజేషన్), తక్కువ ఉంచిన టోకెన్లు (పాత మాటలు కత్తిరించటం లేదా సారాంశం చేయటం) అన్నీ క్యాష్‌ని తగ్గిస్తాయి. ఎక్కువ పొరలు లేదా పొడవైన కాంటెక్స్ట్ విండో దాన్ని పెంచుతాయి.'),
      bins: [t('Reduces it', 'घटाता है', 'తగ్గిస్తుంది'), t('Increases it', 'बढ़ाता है', 'పెంచుతుంది')],
      cards: [
        { text: t('Grouped-query attention (shared KV heads)', 'ग्रुप्ड-क्वेरी अटेंशन (साझा KV हेड)', 'గ్రూప్డ్-క్వెరీ అటెన్షన్ (పంచుకున్న KV హెడ్‌లు)'), bin: 0 },
        { text: t('Store the cache in 8-bit instead of 16-bit', 'कैश को 16-बिट के बजाय 8-बिट में रखो', 'క్యాష్‌ని 16-బిట్‌కి బదులు 8-బిట్‌లో దాచండి'), bin: 0 },
        { text: t('Summarise turns older than 20 messages', '20 संदेशों से पुरानी बातों का सारांश बनाओ', '20 సందేశాల కంటే పాత మాటల సారాంశం చేయండి'), bin: 0 },
        { text: t('Double the context window', 'कॉन्टेक्स्ट विंडो दोगुनी करो', 'కాంటెక్స్ట్ విండో రెట్టింపు చేయండి'), bin: 1 },
        { text: t('Switch to a model with twice the layers', 'दोगुनी परतों वाला मॉडल लो', 'రెట్టింపు పొరల మోడల్‌కి మారండి'), bin: 1 },
      ],
    },
    {
      type: 'code',
      id: 'p5-mask',
      prompt: t('This decoder attention leaks the future during training. Tap the faulty line.', 'यह डिकोडर अटेंशन ट्रेनिंग में भविष्य लीक करता है। गलत लाइन पर टैप करो।', 'ఈ డీకోడర్ అటెన్షన్ ట్రైనింగ్‌లో భవిష్యత్తును లీక్ చేస్తుంది. తప్పు లైన్‌ని నొక్కండి.'),
      hint: t('Which entries of the score matrix should be blocked: above or below the diagonal?', 'स्कोर मैट्रिक्स की कौन-सी जगहें रोकनी चाहिए: विकर्ण के ऊपर या नीचे?', 'స్కోర్ మ్యాట్రిక్స్‌లో ఏ స్థానాలు ఆపాలి: వికర్ణం పైనా, కిందా?'),
      why: t('tril keeps the lower triangle, so masking where mask == 1 hides the past and exposes the future. The mask should block positions j > i: use triu(…, diagonal=1) or mask where tril == 0.', 'tril निचला त्रिकोण रखता है, तो mask == 1 पर छिपाने से अतीत छिपता है और भविष्य दिख जाता है। मास्क को j > i स्थान रोकने चाहिए: triu(…, diagonal=1) लो या जहाँ tril == 0 हो वहाँ छिपाओ।', 'tril కింది త్రిభుజాన్ని ఉంచుతుంది, కాబట్టి mask == 1 వద్ద దాచితే గతం దాగి భవిష్యత్తు కనిపిస్తుంది. మాస్క్ j > i స్థానాలను ఆపాలి: triu(…, diagonal=1) వాడండి లేదా tril == 0 ఉన్నచోట దాచండి.'),
      code: [
        'scores = q @ k.transpose(-2, -1) / math.sqrt(d_head)',
        'mask = torch.tril(torch.ones(T, T))',
        'scores = scores.masked_fill(mask == 1, float("-inf"))',
        'weights = scores.softmax(dim=-1)',
        'out = weights @ v',
      ],
      answer: 2,
    },
  ],
  takeaways: [
    t('Attention mixes values using softmax(Q·Kᵀ/√d); a causal mask hides future tokens in decoders.', 'अटेंशन softmax(Q·Kᵀ/√d) से वैल्यू मिलाता है; डिकोडर में कॉज़ल मास्क भविष्य के टोकन छिपाता है।', 'అటెన్షన్ softmax(Q·Kᵀ/√d)తో వాల్యూలను కలుపుతుంది; డీకోడర్లలో కాజల్ మాస్క్ భవిష్యత్ టోకెన్లను దాచుతుంది.'),
    t('Position comes from positional or rotary encodings, not from attention itself.', 'क्रम पोज़िशनल या रोटरी एन्कोडिंग से आता है, अटेंशन से नहीं।', 'క్రమం పొజిషనల్ లేదా రోటరీ ఎన్‌కోడింగ్‌ల నుండి వస్తుంది, అటెన్షన్ నుండి కాదు.'),
    t('The KV cache trades memory for speed and grows with context; GQA, cache quantization and trimming control it.', 'KV कैश गति के लिए मेमोरी देता है और कॉन्टेक्स्ट के साथ बढ़ता है; GQA, कैश क्वांटाइज़ेशन और काट-छाँट उसे काबू करते हैं।', 'KV క్యాష్ వేగం కోసం మెమరీని వాడుతుంది, కాంటెక్స్ట్‌తో పెరుగుతుంది; GQA, క్యాష్ క్వాంటైజేషన్, కత్తిరింపు దాన్ని నియంత్రిస్తాయి.'),
  ],
};

export default p5;
