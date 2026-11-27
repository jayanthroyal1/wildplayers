import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Optimisers, learning-rate schedules and reading loss curves. */
const p4: Case = {
  id: 'p4-loss-curves',
  client: { name: t('Arun, a research engineer', 'अरुण, रिसर्च इंजीनियर', 'అరుణ్, రీసెర్చ్ ఇంజినీర్'), color: '#d1792f', kind: 'adult' },
  steps: [
    scene(
      'lab',
      client('surprised', 'My fine-tuning run burned two days of GPU time and the model got worse. Here are the curves.', 'मेरे फ़ाइन-ट्यूनिंग रन ने दो दिन का GPU समय खाया और मॉडल बदतर हो गया। ये रहे कर्व।', 'నా ఫైన్-ట్యూనింగ్ రన్ రెండు రోజుల GPU సమయం తినేసింది, మోడల్ ఇంకా దిగజారింది. ఇవిగో కర్వ్‌లు.'),
      meera('think', 'Loss curves are the fingerprints of training. Train and validation loss together tell most of the story.', 'लॉस कर्व ट्रेनिंग के फ़िंगरप्रिंट हैं। ट्रेन और वैलिडेशन लॉस साथ मिलकर ज़्यादातर कहानी बताते हैं।', 'లాస్ కర్వ్‌లు ట్రైనింగ్ వేలిముద్రలు. ట్రైన్, వ్యాలిడేషన్ లాస్ కలిసి కథలో ఎక్కువ భాగం చెబుతాయి.'),
    ),
    {
      type: 'match',
      id: 'p4-curves',
      prompt: t('Match each curve pattern to its diagnosis.', 'हर कर्व पैटर्न को उसके निदान से मिलाओ।', 'ప్రతి కర్వ్ నమూనాను దాని నిర్ధారణతో జతచేయండి.'),
      hint: t('Look at the gap between train and validation, and at spikes.', 'ट्रेन और वैलिडेशन के बीच का फ़ासला, और अचानक उछाल देखो।', 'ట్రైన్, వ్యాలిడేషన్ మధ్య దూరం, ఆకస్మిక ఎగురుదలలు చూడండి.'),
      why: t('Diverging train/val means overfitting; loss spiking to NaN means instability (too high a learning rate, bad data, or no gradient clipping); both flat and high means underfitting or a bug.', 'ट्रेन/वैल का अलग होना ओवरफ़िटिंग; लॉस का NaN तक उछलना अस्थिरता (बहुत ऊँचा लर्निंग रेट, खराब डेटा, या ग्रेडिएंट क्लिपिंग नहीं); दोनों सपाट और ऊँचे मतलब अंडरफ़िटिंग या बग।', 'ట్రైన్/వ్యాల్ విడిపోవటం ఓవర్‌ఫిట్టింగ్; లాస్ NaN వరకు ఎగరటం అస్థిరత (చాలా ఎక్కువ లెర్నింగ్ రేట్, చెడ్డ డేటా, లేదా గ్రేడియెంట్ క్లిప్పింగ్ లేకపోవటం); రెండూ చదునుగా, ఎక్కువగా ఉంటే అండర్‌ఫిట్టింగ్ లేదా బగ్.'),
      pairs: [
        [t('Train falls, validation rises', 'ट्रेन गिरता है, वैलिडेशन बढ़ता है', 'ట్రైన్ పడుతుంది, వ్యాలిడేషన్ పెరుగుతుంది'), t('Overfitting', 'ओवरफ़िटिंग', 'ఓవర్‌ఫిట్టింగ్')],
        [t('Sudden spike to NaN', 'अचानक NaN तक उछाल', 'ఆకస్మికంగా NaNకి ఎగురుదల'), t('Unstable: LR too high or bad batch', 'अस्थिर: LR बहुत ऊँचा या खराब बैच', 'అస్థిరం: LR చాలా ఎక్కువ లేదా చెడ్డ బ్యాచ్')],
        [t('Both flat and high from the start', 'शुरू से दोनों सपाट और ऊँचे', 'మొదటి నుండి రెండూ చదునుగా, ఎక్కువగా'), t('Underfitting or a data/label bug', 'अंडरफ़िटिंग या डेटा/लेबल बग', 'అండర్‌ఫిట్టింగ్ లేదా డేటా/లేబుల్ బగ్')],
      ],
    },
    {
      type: 'tune',
      id: 'p4-rate',
      prompt: t('Find a learning rate that converges in just 5 steps.', 'ऐसा लर्निंग रेट ढूँढो जो सिर्फ़ 5 कदमों में पहुँच जाए।', 'కేవలం 5 అడుగుల్లో కలిసే లెర్నింగ్ రేట్ కనుక్కోండి.'),
      hint: t('The window is narrower with fewer steps. Aim near the middle.', 'कम कदमों में खिड़की संकरी है। बीच के पास निशाना लगाओ।', 'తక్కువ అడుగులతో కిటికీ ఇరుకుగా ఉంటుంది. మధ్యకు దగ్గరగా గురిపెట్టండి.'),
      why: t('On this bowl the ideal step is 0.5 (one jump to the bottom). Real losses aren’t bowls, so practitioners use warmup then decay (e.g. cosine), and adaptive optimisers like AdamW.', 'इस कटोरे पर आदर्श कदम 0.5 है (एक छलाँग में तल)। असली लॉस कटोरे नहीं होते, इसलिए वॉर्मअप फिर डिके (जैसे कोसाइन), और AdamW जैसे अनुकूली ऑप्टिमाइज़र इस्तेमाल होते हैं।', 'ఈ గిన్నెపై ఆదర్శ అడుగు 0.5 (ఒక్క దూకుతో అడుగుకు). నిజమైన లాస్‌లు గిన్నెలు కావు, అందుకే వార్మప్ తర్వాత డికే (ఉదా. కొసైన్), AdamW లాంటి అడాప్టివ్ ఆప్టిమైజర్లు వాడతారు.'),
      setup: { lab: 'rate', steps: 5 },
    },
    scene(
      'lab',
      clue('think', 'His run used a constant learning rate of 3e-4 for full fine-tuning, no warmup, no clipping.', 'उसके रन में पूरे फ़ाइन-ट्यूनिंग के लिए 3e-4 का स्थिर लर्निंग रेट था, न वॉर्मअप, न क्लिपिंग।', 'అతని రన్‌లో పూర్తి ఫైన్-ట్యూనింగ్‌కి 3e-4 స్థిర లెర్నింగ్ రేట్, వార్మప్ లేదు, క్లిప్పింగ్ లేదు.'),
      meera('serious', 'Too aggressive for a pretrained model. It overwrote what the model already knew.', 'पहले से ट्रेन हुए मॉडल के लिए बहुत आक्रामक। इसने मॉडल की पहले से सीखी बातें मिटा दीं।', 'ముందే శిక్షణ పొందిన మోడల్‌కి చాలా దూకుడు. మోడల్‌కి ఇప్పటికే తెలిసినదాన్ని అది చెరిపేసింది.'),
    ),
    {
      type: 'code',
      id: 'p4-code',
      prompt: t('With this loop the model never learns. Tap the line that is in the wrong place.', 'इस लूप से मॉडल कभी नहीं सीखता। उस लाइन पर टैप करो जो गलत जगह है।', 'ఈ లూప్‌తో మోడల్ ఎప్పుడూ నేర్చుకోదు. తప్పు చోట ఉన్న లైన్‌ని నొక్కండి.'),
      hint: t('What happens to the gradients between backward() and step()?', 'backward() और step() के बीच ग्रेडिएंट का क्या होता है?', 'backward(), step() మధ్య గ్రేడియెంట్‌లకు ఏమవుతుంది?'),
      why: t('zero_grad() runs after backward(), wiping the gradients just before step(), so the weights never change. Clear gradients at the start of each iteration (or right after step()).', 'zero_grad() backward() के बाद चलता है और step() से ठीक पहले ग्रेडिएंट मिटा देता है, इसलिए वज़न कभी नहीं बदलते। ग्रेडिएंट हर चक्र की शुरुआत में (या step() के ठीक बाद) साफ़ करो।', 'zero_grad() backward() తర్వాత నడిచి, step()కి ముందే గ్రేడియెంట్‌లను తుడిచేస్తుంది, అందుకే బరువులు ఎప్పుడూ మారవు. ప్రతి చక్రం మొదట్లో (లేదా step() తర్వాత) గ్రేడియెంట్‌లు తుడిచేయండి.'),
      code: [
        'for batch in loader:',
        '    loss = model(**batch).loss',
        '    loss.backward()',
        '    optimizer.zero_grad()',
        '    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)',
        '    optimizer.step()',
        '    scheduler.step()',
      ],
      answer: 3,
    },
    {
      type: 'choose',
      id: 'p4-fix',
      prompt: t('What is the best first change for his fine-tune?', 'उसके फ़ाइन-ट्यून के लिए सबसे अच्छा पहला बदलाव क्या है?', 'అతని ఫైన్-ట్యూన్‌కి ఉత్తమమైన మొదటి మార్పు ఏమిటి?'),
      hint: t('Pretrained weights need gentle updates.', 'पहले से ट्रेन वज़न को हल्के अपडेट चाहिए।', 'ముందే శిక్షణ పొందిన బరువులకు మృదువైన అప్‌డేట్‌లు కావాలి.'),
      why: t('A lower peak rate with warmup and decay, plus clipping and early stopping on validation loss, protects pretrained knowledge. Parameter-efficient methods like LoRA reduce the risk further.', 'वॉर्मअप और डिके के साथ कम पीक रेट, साथ में क्लिपिंग और वैलिडेशन लॉस पर जल्दी रुकना, पहले से सीखे ज्ञान को बचाता है। LoRA जैसे पैरामीटर-कुशल तरीके जोखिम और घटाते हैं।', 'వార్మప్, డికేతో తక్కువ పీక్ రేట్, క్లిప్పింగ్, వ్యాలిడేషన్ లాస్‌పై త్వరగా ఆపటం ముందే నేర్చుకున్న జ్ఞానాన్ని కాపాడతాయి. LoRA లాంటి పారామీటర్-సమర్థ పద్ధతులు ప్రమాదాన్ని ఇంకా తగ్గిస్తాయి.'),
      options: [
        t('Lower peak LR with warmup + cosine decay, early stopping on validation', 'वॉर्मअप + कोसाइन डिके के साथ कम पीक LR, वैलिडेशन पर जल्दी रुकना', 'వార్మప్ + కొసైన్ డికేతో తక్కువ పీక్ LR, వ్యాలిడేషన్‌పై త్వరగా ఆపటం'),
        t('Train twice as long', 'दोगुना लंबा ट्रेन करो', 'రెట్టింపు సమయం ట్రైన్ చేయండి'),
        t('Raise the learning rate to finish faster', 'जल्दी खत्म करने के लिए लर्निंग रेट बढ़ाओ', 'త్వరగా ముగించటానికి లెర్నింగ్ రేట్ పెంచండి'),
      ],
      answer: 0,
    },
  ],
  takeaways: [
    t('Read train and validation loss together: divergence, spikes and flat lines each mean something specific.', 'ट्रेन और वैलिडेशन लॉस साथ पढ़ो: अलग होना, उछाल और सपाट रेखा, हर एक का खास मतलब है।', 'ట్రైన్, వ్యాలిడేషన్ లాస్ కలిపి చదవండి: విడిపోవటం, ఎగురుదలలు, చదును గీతలు ప్రతిదానికీ ప్రత్యేక అర్థం ఉంది.'),
    t('Use warmup, decay, clipping and adaptive optimisers; fine-tuning needs gentler rates than pretraining.', 'वॉर्मअप, डिके, क्लिपिंग और अनुकूली ऑप्टिमाइज़र इस्तेमाल करो; फ़ाइन-ट्यूनिंग को प्रीट्रेनिंग से हल्के रेट चाहिए।', 'వార్మప్, డికే, క్లిప్పింగ్, అడాప్టివ్ ఆప్టిమైజర్లు వాడండి; ఫైన్-ట్యూనింగ్‌కి ప్రీట్రైనింగ్ కంటే మృదువైన రేట్లు కావాలి.'),
    t('Clear gradients before each backward pass, never between backward() and step().', 'हर backward से पहले ग्रेडिएंट साफ़ करो, backward() और step() के बीच कभी नहीं।', 'ప్రతి backwardకి ముందు గ్రేడియెంట్‌లు తుడిచేయండి, backward(), step() మధ్య ఎప్పుడూ కాదు.'),
  ],
};

export default p4;
