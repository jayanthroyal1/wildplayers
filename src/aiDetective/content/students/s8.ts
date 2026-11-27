import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Images as numbers, filters and convolutional networks. */
const s8: Case = {
  id: 's8-seeing',
  client: { name: t('Inspector Reddy, traffic police', 'इंस्पेक्टर रेड्डी, ट्रैफ़िक पुलिस', 'ఇన్‌స్పెక్టర్ రెడ్డి, ట్రాఫిక్ పోలీస్'), color: '#2c4f8f', kind: 'adult' },
  steps: [
    scene(
      'street',
      client('serious', 'Our camera reads number plates automatically. Last night it read a muddy “8” as “B”. How does it read at all?', 'हमारा कैमरा अपने आप नंबर प्लेट पढ़ता है। कल रात उसने कीचड़ वाले “8” को “B” पढ़ा। वह पढ़ता कैसे है?', 'మా కెమెరా నంబర్ ప్లేట్లను ఆటోమేటిక్‌గా చదువుతుంది. నిన్న రాత్రి బురద “8”ని “B”గా చదివింది. అసలు అది ఎలా చదువుతుంది?'),
      meera('think', 'To a computer, a photo is a grid of numbers: how bright each pixel is.', 'कंप्यूटर के लिए फ़ोटो संख्याओं का जाल है: हर पिक्सेल कितना चमकीला है।', 'కంప్యూటర్‌కి ఫోటో అంటే సంఖ్యల గ్రిడ్: ప్రతి పిక్సెల్ ఎంత ప్రకాశవంతంగా ఉందో.'),
      clue('happy', 'And a CNN slides small filters over that grid, looking for edges, then shapes, then whole letters!', 'और CNN उस जाल पर छोटे फ़िल्टर खिसकाता है, पहले किनारे ढूँढता है, फिर आकार, फिर पूरे अक्षर!', 'CNN ఆ గ్రిడ్ మీద చిన్న ఫిల్టర్లను జరుపుతూ, ముందు అంచులు, తర్వాత ఆకారాలు, తర్వాత మొత్తం అక్షరాలు వెతుకుతుంది!'),
    ),
    {
      type: 'order',
      id: 's8-layers',
      prompt: t('A CNN builds up what it sees, layer by layer. Order what each deeper layer detects.', 'CNN जो देखता है उसे परत-दर-परत बनाता है। हर गहरी परत क्या पहचानती है, क्रम में लगाओ।', 'CNN తాను చూసేదాన్ని పొర పొరగా నిర్మిస్తుంది. ప్రతి లోతైన పొర ఏం గుర్తిస్తుందో క్రమంలో పెట్టండి.'),
      hint: t('Simple pieces come first, whole objects last.', 'पहले सरल टुकड़े, आखिर में पूरी चीज़।', 'ముందు సులభమైన ముక్కలు, చివరగా మొత్తం వస్తువు.'),
      why: t('Early filters find edges; later layers combine them into curves and parts; the last layers recognise whole characters or objects.', 'शुरुआती फ़िल्टर किनारे ढूँढते हैं; बाद की परतें उन्हें वक्र और हिस्सों में जोड़ती हैं; आखिरी परतें पूरे अक्षर या चीज़ें पहचानती हैं।', 'ముందు ఫిల్టర్లు అంచులు కనుక్కుంటాయి; తర్వాతి పొరలు వాటిని వంపులు, భాగాలుగా కలుపుతాయి; చివరి పొరలు మొత్తం అక్షరాలు లేదా వస్తువులను గుర్తిస్తాయి.'),
      steps: [
        t('Pixels (brightness numbers)', 'पिक्सेल (चमक की संख्याएँ)', 'పిక్సెల్స్ (ప్రకాశం సంఖ్యలు)'),
        t('Edges and lines', 'किनारे और रेखाएँ', 'అంచులు, గీతలు'),
        t('Curves and loops', 'वक्र और घेरे', 'వంపులు, లూప్‌లు'),
        t('Whole characters like “8”', '“8” जैसे पूरे अक्षर', '“8” లాంటి మొత్తం అక్షరాలు'),
      ],
    },
    {
      type: 'choose',
      id: 's8-filter',
      prompt: t('A 3×3 filter [−1 0 1] repeated in each row gives big numbers where the image changes from dark (left) to bright (right). What does it detect?', 'एक 3×3 फ़िल्टर [−1 0 1] हर पंक्ति में, वहाँ बड़ी संख्या देता है जहाँ तस्वीर बाएँ अँधेरे से दाएँ उजाले में बदले। यह क्या पहचानता है?', 'ప్రతి వరుసలో [−1 0 1] ఉన్న 3×3 ఫిల్టర్, బొమ్మ ఎడమవైపు చీకటి నుండి కుడివైపు వెలుతురుకు మారే చోట పెద్ద సంఖ్యలు ఇస్తుంది. ఇది ఏం గుర్తిస్తుంది?'),
      hint: t('It compares the left of each spot with the right.', 'यह हर जगह के बाएँ की दाएँ से तुलना करता है।', 'ఇది ప్రతి చోటు ఎడమను కుడితో పోలుస్తుంది.'),
      why: t('Left-versus-right differences light up on vertical edges. A CNN learns hundreds of filters like this by itself during training.', 'बाएँ और दाएँ का फ़र्क खड़े किनारों पर चमकता है। CNN ट्रेनिंग में ऐसे सैकड़ों फ़िल्टर खुद सीखता है।', 'ఎడమ-కుడి తేడాలు నిలువు అంచుల వద్ద వెలుగుతాయి. CNN ట్రైనింగ్‌లో ఇలాంటి వందల ఫిల్టర్లను తనంతట తానే నేర్చుకుంటుంది.'),
      options: [t('Vertical edges', 'खड़े किनारे', 'నిలువు అంచులు'), t('Colours', 'रंग', 'రంగులు'), t('Faces', 'चेहरे', 'ముఖాలు')],
      answer: 0,
    },
    scene(
      'street',
      clue('think', 'So why did it read “8” as “B”?', 'तो उसने “8” को “B” क्यों पढ़ा?', 'అయితే “8”ని “B”గా ఎందుకు చదివింది?'),
      meera('serious', 'Mud hid the left side, where 8 and B differ. And it was probably trained mostly on clean, daytime plates.', 'कीचड़ ने बायाँ हिस्सा ढक दिया, जहाँ 8 और B अलग हैं। और शायद उसे ज़्यादातर साफ़, दिन की प्लेटों पर ट्रेन किया गया था।', 'బురద ఎడమ భాగాన్ని కప్పేసింది, అక్కడే 8, B వేరుగా ఉంటాయి. బహుశా దానికి ఎక్కువగా శుభ్రమైన, పగటి ప్లేట్లపైనే శిక్షణ ఇచ్చారు.'),
    ),
    {
      type: 'sort',
      id: 's8-fix',
      prompt: t('Which steps would make the camera more reliable?', 'कौन-से कदम कैमरे को ज़्यादा भरोसेमंद बनाएँगे?', 'ఏ చర్యలు కెమెరాను మరింత నమ్మదగినదిగా చేస్తాయి?'),
      hint: t('Train on the conditions it will really face.', 'उन हालात पर ट्रेन करो जिनका वह सच में सामना करेगा।', 'అది నిజంగా ఎదుర్కొనే పరిస్థితులపై శిక్షణ ఇవ్వండి.'),
      why: t('Adding real-world variety (and making extra versions of images by blurring, darkening or covering parts, called augmentation) helps; a human check on low-confidence reads catches what’s left.', 'असली दुनिया की विविधता जोड़ना (और तस्वीरों को धुंधला, गहरा या ढककर नए रूप बनाना, जिसे ऑगमेंटेशन कहते हैं) मदद करता है; कम भरोसे वाली रीडिंग पर इंसानी जाँच बची गलतियाँ पकड़ती है।', 'నిజ ప్రపంచ వైవిధ్యం జోడించటం (బొమ్మలను మసకబార్చి, చీకటి చేసి, కప్పి అదనపు రూపాలు చేయటం, దీన్ని ఆగ్మెంటేషన్ అంటారు) సహాయపడుతుంది; తక్కువ నమ్మకం ఉన్న రీడింగ్‌లపై మనిషి తనిఖీ మిగిలినవి పట్టుకుంటుంది.'),
      bins: [t('Helps', 'मदद करेगा', 'సహాయపడుతుంది'), t('Doesn’t help', 'मदद नहीं करेगा', 'సహాయపడదు')],
      cards: [
        { text: t('Train on muddy, night and rainy plates', 'कीचड़, रात और बारिश वाली प्लेटों पर ट्रेन करो', 'బురద, రాత్రి, వాన ప్లేట్లపై ట్రైన్ చేయండి'), bin: 0 },
        { text: t('Blur and darken training images on purpose', 'ट्रेनिंग तस्वीरों को जानबूझकर धुंधला और गहरा करो', 'ట్రైనింగ్ బొమ్మలను కావాలనే మసకబార్చి చీకటి చేయండి'), bin: 0 },
        { text: t('Send unsure reads to an officer', 'अनिश्चित रीडिंग अधिकारी को भेजो', 'ఖచ్చితంగా లేని రీడింగ్‌లను అధికారికి పంపండి'), bin: 0 },
        { text: t('Only use sunny-day photos', 'सिर्फ़ धूप वाले दिन की फ़ोटो लो', 'ఎండ రోజు ఫోటోలు మాత్రమే వాడండి'), bin: 1 },
        { text: t('Make the camera’s screen brighter', 'कैमरे की स्क्रीन ज़्यादा चमकीली करो', 'కెమెరా స్క్రీన్‌ని ప్రకాశవంతం చేయండి'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('An image is a grid of numbers; a CNN slides learned filters over it.', 'तस्वीर संख्याओं का जाल है; CNN उस पर सीखे हुए फ़िल्टर खिसकाता है।', 'బొమ్మ సంఖ్యల గ్రిడ్; CNN దాని మీద నేర్చుకున్న ఫిల్టర్లను జరుపుతుంది.'),
    t('Layers go from edges to shapes to whole objects.', 'परतें किनारों से आकारों और फिर पूरी चीज़ों तक जाती हैं।', 'పొరలు అంచుల నుండి ఆకారాలకు, తర్వాత మొత్తం వస్తువులకు వెళ్తాయి.'),
    t('Vision models fail on conditions they weren’t trained on; add variety and human checks.', 'विज़न मॉडल उन हालात में चूकते हैं जिन पर ट्रेन नहीं हुए; विविधता और इंसानी जाँच जोड़ो।', 'విజన్ మోడల్స్ శిక్షణ పొందని పరిస్థితుల్లో విఫలమవుతాయి; వైవిధ్యం, మనిషి తనిఖీ జోడించండి.'),
  ],
};

export default s8;
