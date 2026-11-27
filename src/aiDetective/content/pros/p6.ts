import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Tokenization, embeddings and vector search failure modes. */
const p6: Case = {
  id: 'p6-embeddings',
  client: { name: t('Kabir, a search engineer', 'कबीर, सर्च इंजीनियर', 'కబీర్, సెర్చ్ ఇంజినీర్'), color: '#5a6bd1', kind: 'adult' },
  steps: [
    scene(
      'server',
      client('serious', 'Users search our help centre for “error E-4021” and vector search returns pages about general errors. The exact page exists!', 'उपयोगकर्ता हमारे हेल्प सेंटर में “error E-4021” खोजते हैं और वेक्टर सर्च आम गलतियों वाले पेज लाता है। ठीक वही पेज मौजूद है!', 'వాడుకరులు మా హెల్ప్ సెంటర్‌లో “error E-4021” అని వెతికితే వెక్టర్ సెర్చ్ సాధారణ ఎర్రర్ల పేజీలు ఇస్తుంది. సరిగ్గా ఆ పేజీ ఉంది!'),
      meera('think', 'Embeddings capture meaning, not exact strings. To a dense model, “E-4021” and “E-4012” look almost identical.', 'एम्बेडिंग अर्थ पकड़ती है, सटीक शब्द नहीं। डेंस मॉडल के लिए “E-4021” और “E-4012” लगभग एक जैसे दिखते हैं।', 'ఎంబెడ్డింగ్‌లు అర్థాన్ని పట్టుకుంటాయి, ఖచ్చితమైన పదాలను కాదు. డెన్స్ మోడల్‌కి “E-4021”, “E-4012” దాదాపు ఒకేలా కనిపిస్తాయి.'),
      clue('think', 'And the tokenizer probably chopped “E-4021” into odd pieces anyway.', 'और टोकनाइज़र ने शायद “E-4021” को वैसे भी अजीब टुकड़ों में काट दिया।', 'టోకనైజర్ బహుశా “E-4021”ని ఎలాగూ విచిత్రమైన ముక్కలుగా కత్తిరించింది.'),
    ),
    {
      type: 'choose',
      id: 'p6-hybrid',
      prompt: t('What is the most robust fix for exact codes, names and IDs?', 'सटीक कोड, नाम और ID के लिए सबसे मज़बूत हल क्या है?', 'ఖచ్చితమైన కోడ్‌లు, పేర్లు, IDల కోసం అత్యంత బలమైన పరిష్కారం ఏమిటి?'),
      hint: t('Combine what each method is good at.', 'हर तरीके की खूबी मिलाओ।', 'ప్రతి పద్ధతి బలాన్ని కలపండి.'),
      why: t('Hybrid retrieval runs keyword search (BM25) alongside vector search and fuses the rankings, often followed by a cross-encoder reranker. Keywords nail exact tokens; vectors catch paraphrases.', 'हाइब्रिड रिट्रीवल वेक्टर सर्च के साथ कीवर्ड सर्च (BM25) चलाता है और रैंकिंग मिलाता है, अक्सर उसके बाद क्रॉस-एन्कोडर री-रैंकर होता है। कीवर्ड सटीक टोकन पकड़ते हैं; वेक्टर समानार्थी बातें।', 'హైబ్రిడ్ రిట్రీవల్ వెక్టర్ సెర్చ్‌తో పాటు కీవర్డ్ సెర్చ్ (BM25) నడిపి ర్యాంకింగ్‌లను కలుపుతుంది, తరచుగా తర్వాత క్రాస్-ఎన్‌కోడర్ రీర్యాంకర్ ఉంటుంది. కీవర్డ్‌లు ఖచ్చితమైన టోకెన్లను పట్టుకుంటాయి; వెక్టర్లు అదే అర్థం వేరే మాటల్లో ఉన్నవి పట్టుకుంటాయి.'),
      options: [
        t('Hybrid search: BM25 + vectors, then rerank', 'हाइब्रिड सर्च: BM25 + वेक्टर, फिर री-रैंक', 'హైబ్రిడ్ సెర్చ్: BM25 + వెక్టర్లు, తర్వాత రీర్యాంక్'),
        t('A bigger embedding model only', 'सिर्फ़ बड़ा एम्बेडिंग मॉडल', 'పెద్ద ఎంబెడ్డింగ్ మోడల్ మాత్రమే'),
        t('Lower the similarity threshold to return more', 'ज़्यादा नतीजों के लिए समानता थ्रेशोल्ड घटाओ', 'ఎక్కువ ఫలితాల కోసం సారూప్య థ్రెషోల్డ్ తగ్గించండి'),
      ],
      answer: 0,
    },
    {
      type: 'code',
      id: 'p6-cosine',
      prompt: t('Rankings look random. Tap the line that breaks cosine similarity.', 'रैंकिंग बेतरतीब दिखती है। उस लाइन पर टैप करो जो कोसाइन समानता तोड़ती है।', 'ర్యాంకింగ్‌లు యాదృచ్ఛికంగా కనిపిస్తున్నాయి. కొసైన్ సారూప్యతను విరగ్గొట్టే లైన్‌ని నొక్కండి.'),
      hint: t('Documents and queries must be compared in the same way.', 'दस्तावेज़ और क्वेरी की तुलना एक ही तरह से होनी चाहिए।', 'డాక్యుమెంట్లను, క్వెరీలను ఒకే విధంగా పోల్చాలి.'),
      why: t('The documents were embedded with embed_v2 but the query with embed_v1, so they live in different vector spaces and the similarity scores mean nothing. Embed queries and documents with the same model and normalisation.','दस्तावेज़ों को सामान्य किया गया पर क्वेरी को एक अलग मॉडल से एम्बेड किया गया। क्वेरी और दस्तावेज़ों को एक ही मॉडल और एक ही नॉर्मलाइज़ेशन से एम्बेड करो, वरना वे अलग “भाषाओं” में होते हैं।', 'డాక్యుమెంట్లను సాధారణీకరించారు కానీ క్వెరీని వేరే మోడల్‌తో ఎంబెడ్ చేశారు. క్వెరీలను, డాక్యుమెంట్లను ఒకే మోడల్, ఒకే నార్మలైజేషన్‌తో ఎంబెడ్ చేయండి, లేకపోతే అవి వేర్వేరు “భాషల్లో” ఉంటాయి.'),
      code: [
        'doc_vecs = normalize(embed_v2.encode(docs))',
        'index.add(doc_vecs)',
        'q_vec = normalize(embed_v1.encode([query]))',
        'scores, ids = index.search(q_vec, k=10)',
        'results = [docs[i] for i in ids[0]]',
      ],
      answer: 2,
    },
    scene(
      'server',
      client('happy', 'Hybrid search fixed the error codes. But how do we know it’s better overall, not just for this one query?', 'हाइब्रिड सर्च ने एरर कोड ठीक कर दिए। पर कैसे पता चले कि यह कुल मिलाकर बेहतर है, सिर्फ़ इसी एक क्वेरी के लिए नहीं?', 'హైబ్రిడ్ సెర్చ్ ఎర్రర్ కోడ్‌లను సరిచేసింది. కానీ ఈ ఒక్క క్వెరీకే కాకుండా మొత్తంగా మెరుగైందని ఎలా తెలుస్తుంది?'),
      meera('serious', 'Build a labelled set of real queries with the pages that should come back, and track recall@k and MRR on every change.', 'असली क्वेरी का लेबल वाला सेट बनाओ, साथ में वे पेज जो आने चाहिए, और हर बदलाव पर recall@k और MRR देखो।', 'నిజమైన క్వెరీల లేబుల్ సెట్ తయారుచేయండి, తిరిగి రావాల్సిన పేజీలతో పాటు, ప్రతి మార్పుపై recall@k, MRR గమనించండి.'),
    ),
    {
      type: 'match',
      id: 'p6-metrics',
      prompt: t('Match each retrieval metric to what it measures.', 'हर रिट्रीवल मेट्रिक को उससे मिलाओ जो वह मापता है।', 'ప్రతి రిట్రీవల్ మెట్రిక్‌ని అది కొలిచేదానితో జతచేయండి.'),
      hint: t('One cares about “anywhere in the top k”, one about “how high”.', 'एक को “टॉप k में कहीं भी” से मतलब है, एक को “कितना ऊपर” से।', 'ఒకటి “టాప్ kలో ఎక్కడైనా” గురించి, ఒకటి “ఎంత పైన” గురించి పట్టించుకుంటుంది.'),
      why: t('recall@k checks whether the right document is retrieved at all; MRR rewards ranking it near the top; precision@k measures how much of what you return is relevant.', 'recall@k जाँचता है कि सही दस्तावेज़ आया या नहीं; MRR उसे ऊपर रखने पर इनाम देता है; precision@k मापता है कि लौटाए गए में से कितना काम का है।', 'recall@k సరైన డాక్యుమెంట్ అసలు వచ్చిందా అని చూస్తుంది; MRR దాన్ని పైన ఉంచినందుకు బహుమతి ఇస్తుంది; precision@k తిరిగి ఇచ్చిన వాటిలో ఎంత సంబంధితమో కొలుస్తుంది.'),
      pairs: [
        [t('recall@k', 'recall@k (रिकॉल)', 'recall@k (రీకాల్)'), t('Right doc anywhere in the top k', 'सही दस्तावेज़ टॉप k में कहीं भी', 'సరైన డాక్ టాప్ kలో ఎక్కడైనా')],
        [t('MRR', 'MRR (रैंक)', 'MRR (ర్యాంక్)'), t('How high the first right doc ranks', 'पहला सही दस्तावेज़ कितना ऊपर है', 'మొదటి సరైన డాక్ ఎంత పైన ఉంది')],
        [t('precision@k', 'precision@k (प्रिसिज़न)', 'precision@k (ప్రెసిషన్)'), t('Share of the top k that is relevant', 'टॉप k में से कितना काम का', 'టాప్ kలో సంబంధితమైన వాటా')],
      ],
    },
  ],
  takeaways: [
    t('Embeddings capture meaning, not exact strings; IDs, codes and names need keyword search too.', 'एम्बेडिंग अर्थ पकड़ती हैं, सटीक शब्द नहीं; ID, कोड और नामों के लिए कीवर्ड सर्च भी चाहिए।', 'ఎంబెడ్డింగ్‌లు అర్థాన్ని పట్టుకుంటాయి, ఖచ్చితమైన పదాలను కాదు; IDలు, కోడ్‌లు, పేర్లకు కీవర్డ్ సెర్చ్ కూడా కావాలి.'),
    t('Embed queries and documents with the same model and normalisation.', 'क्वेरी और दस्तावेज़ों को एक ही मॉडल और नॉर्मलाइज़ेशन से एम्बेड करो।', 'క్వెరీలను, డాక్యుమెంట్లను ఒకే మోడల్, నార్మలైజేషన్‌తో ఎంబెడ్ చేయండి.'),
    t('Measure retrieval with a labelled query set: recall@k, MRR, precision@k.', 'रिट्रीवल को लेबल वाले क्वेरी सेट से मापो: recall@k, MRR, precision@k।', 'రిట్రీవల్‌ని లేబుల్ క్వెరీ సెట్‌తో కొలవండి: recall@k, MRR, precision@k.'),
  ],
};

export default p6;
