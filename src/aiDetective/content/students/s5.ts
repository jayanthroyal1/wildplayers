import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Classification, train/test split and overfitting. */
const s5: Case = {
  id: 's5-overfit',
  client: { name: t('Dr Rao, a school principal', 'डॉ. राव, स्कूल प्रिंसिपल', 'డా. రావు, స్కూల్ ప్రిన్సిపాల్'), color: '#c8312b', kind: 'elder' },
  steps: [
    scene(
      'school',
      client('serious', 'Our exam-help AI scored 100% on its practice questions. On the real exam, students who trusted it failed.', 'हमारे परीक्षा-सहायक AI ने अभ्यास सवालों पर 100% पाए। असली परीक्षा में जिन छात्रों ने उस पर भरोसा किया, वे फ़ेल हो गए।', 'మా పరీక్ష-సహాయ AI ప్రాక్టీస్ ప్రశ్నల్లో 100% తెచ్చుకుంది. అసలు పరీక్షలో దాన్ని నమ్మిన విద్యార్థులు ఫెయిలయ్యారు.'),
      meera('think', 'Classic overfitting. The model memorised its practice set instead of learning the pattern.', 'साफ़ ओवरफ़िटिंग। मॉडल ने पैटर्न सीखने के बजाय अपने अभ्यास सेट को रट लिया।', 'స్పష్టమైన ఓవర్‌ఫిట్టింగ్. మోడల్ నమూనా నేర్చుకోకుండా ప్రాక్టీస్ సెట్‌ని బట్టీ పట్టింది.'),
      clue('think', 'Let me try a simpler classifier first: a straight line that splits two groups.', 'पहले मैं एक सरल क्लासिफ़ायर आज़माता हूँ: एक सीधी रेखा जो दो समूहों को बाँटे।', 'ముందు ఒక సులభమైన క్లాసిఫైయర్ ప్రయత్నిస్తాను: రెండు గుంపులను విభజించే సరళ రేఖ.'),
    ),
    {
      type: 'train',
      id: 's5-train',
      prompt: t('Train a perceptron to split passed (red) from needs-help (blue) by study hours and sleep.', 'पढ़ाई के घंटों और नींद से पास (लाल) और मदद-चाहिए (नीले) को बाँटने के लिए परसेप्ट्रॉन ट्रेन करो।', 'చదువు గంటలు, నిద్ర ఆధారంగా పాస్ (ఎరుపు), సహాయం కావాలి (నీలం) వేరు చేయటానికి పర్సెప్ట్రాన్‌కి శిక్షణ ఇవ్వండి.'),
      hint: t('Press Train a few times. Each pass nudges the line using the dots it got wrong (white rings).', 'कुछ बार ट्रेन दबाओ। हर बार गलत बिंदुओं (सफ़ेद घेरे) से रेखा थोड़ी खिसकती है।', 'కొన్నిసార్లు ట్రైన్ నొక్కండి. ప్రతిసారీ తప్పుగా ఉన్న చుక్కల (తెల్ల వలయాలు) ఆధారంగా రేఖ కొంచెం జరుగుతుంది.'),
      why: t(
        'A perceptron draws a straight boundary and moves it only when it makes a mistake. A simple boundary like this tends to work on new students too.',
        'परसेप्ट्रॉन एक सीधी सीमा खींचता है और उसे तभी खिसकाता है जब गलती करे। ऐसी सरल सीमा नए छात्रों पर भी अक्सर काम करती है।',
        'పర్సెప్ట్రాన్ ఒక సరళ సరిహద్దు గీసి, తప్పు చేసినప్పుడు మాత్రమే దాన్ని జరుపుతుంది. ఇలాంటి సులభమైన సరిహద్దు కొత్త విద్యార్థులపై కూడా సాధారణంగా పనిచేస్తుంది.',
      ),
      classes: [t('Needs help', 'मदद चाहिए', 'సహాయం కావాలి'), t('Passed', 'पास', 'పాస్')],
      points: [
        [0.1, 0.2, 0],
        [0.2, 0.4, 0],
        [0.15, 0.7, 0],
        [0.3, 0.25, 0],
        [0.35, 0.5, 0],
        [0.6, 0.65, 1],
        [0.7, 0.4, 1],
        [0.8, 0.8, 1],
        [0.9, 0.55, 1],
        [0.65, 0.9, 1],
      ],
      goal: 1,
    },
    scene(
      'school',
      clue('surprised', 'Now let me draw a super-wiggly line that hugs every single dot. 100% on practice!', 'अब मैं एक बहुत टेढ़ी-मेढ़ी रेखा बनाता हूँ जो हर बिंदु को घेर ले। अभ्यास पर 100%!', 'ఇప్పుడు ప్రతి చుక్కనూ చుట్టే బాగా వంకర రేఖ గీస్తాను. ప్రాక్టీస్‌లో 100%!'),
      meera('serious', 'And on new students? A wiggly line memorises noise. That is overfitting.', 'और नए छात्रों पर? टेढ़ी-मेढ़ी रेखा शोर को रट लेती है। यही ओवरफ़िटिंग है।', 'కొత్త విద్యార్థులపై? వంకర రేఖ శబ్దాన్ని బట్టీ పడుతుంది. అదే ఓవర్‌ఫిట్టింగ్.'),
    ),
    {
      type: 'choose',
      id: 's5-which',
      prompt: t('Model A: 99% on training, 62% on test. Model B: 88% on training, 86% on test. Which do you ship?', 'मॉडल A: ट्रेनिंग पर 99%, टेस्ट पर 62%। मॉडल B: ट्रेनिंग पर 88%, टेस्ट पर 86%। किसे इस्तेमाल करोगे?', 'మోడల్ A: ట్రైనింగ్‌లో 99%, టెస్ట్‌లో 62%. మోడల్ B: ట్రైనింగ్‌లో 88%, టెస్ట్‌లో 86%. దేన్ని విడుదల చేస్తారు?'),
      hint: t('Only the test score tells you about new data.', 'नए डेटा के बारे में सिर्फ़ टेस्ट स्कोर बताता है।', 'కొత్త డేటా గురించి టెస్ట్ స్కోర్ మాత్రమే చెబుతుంది.'),
      why: t('A big gap between training and test means overfitting. Model B generalises: it will do about as well on new students as on old ones.', 'ट्रेनिंग और टेस्ट में बड़ा फ़र्क ओवरफ़िटिंग है। मॉडल B सामान्यीकरण करता है: वह नए छात्रों पर भी लगभग उतना ही अच्छा करेगा।', 'ట్రైనింగ్, టెస్ట్ మధ్య పెద్ద తేడా అంటే ఓవర్‌ఫిట్టింగ్. మోడల్ B సాధారణీకరిస్తుంది: కొత్త విద్యార్థులపై కూడా దాదాపు అంతే బాగా పనిచేస్తుంది.'),
      options: [t('Model A', 'मॉडल A', 'మోడల్ A'), t('Model B', 'मॉडल B', 'మోడల్ B')],
      answer: 1,
    },
    {
      type: 'sort',
      id: 's5-fix',
      prompt: t('Which actions reduce overfitting?', 'कौन-से कदम ओवरफ़िटिंग कम करते हैं?', 'ఏ చర్యలు ఓవర్‌ఫిట్టింగ్‌ని తగ్గిస్తాయి?'),
      hint: t('Overfitting comes from too little data or too much freedom.', 'ओवरफ़िटिंग बहुत कम डेटा या बहुत ज़्यादा छूट से आती है।', 'ఓవర్‌ఫిట్టింగ్ చాలా తక్కువ డేటా లేదా చాలా ఎక్కువ స్వేచ్ఛ వల్ల వస్తుంది.'),
      why: t('More data, a simpler model, regularisation (a penalty for complexity) and stopping early all push the model to learn the pattern, not the noise.', 'ज़्यादा डेटा, सरल मॉडल, रेगुलराइज़ेशन (जटिलता पर जुर्माना) और जल्दी रुकना, ये सब मॉडल को शोर नहीं, पैटर्न सीखने की ओर धकेलते हैं।', 'ఎక్కువ డేటా, సులభమైన మోడల్, రెగ్యులరైజేషన్ (సంక్లిష్టతకు జరిమానా), త్వరగా ఆపటం, ఇవన్నీ మోడల్‌ని శబ్దం కాకుండా నమూనా నేర్చుకునేలా చేస్తాయి.'),
      bins: [t('Helps', 'मदद करता है', 'సహాయపడుతుంది'), t('Makes it worse', 'और बिगाड़ता है', 'ఇంకా పాడుచేస్తుంది')],
      cards: [
        { text: t('Collect more varied data', 'ज़्यादा और अलग-अलग डेटा जुटाओ', 'ఎక్కువ, రకరకాల డేటా సేకరించండి'), bin: 0 },
        { text: t('Use a simpler model', 'सरल मॉडल लो', 'సులభమైన మోడల్ వాడండి'), bin: 0 },
        { text: t('Train for 10× longer on the same data', 'उसी डेटा पर 10 गुना ज़्यादा ट्रेन करो', 'అదే డేటాపై 10 రెట్లు ఎక్కువసేపు ట్రైన్ చేయండి'), bin: 1 },
        { text: t('Stop when test error starts rising', 'टेस्ट त्रुटि बढ़ने लगे तो रुको', 'టెస్ట్ లోపం పెరగటం మొదలైతే ఆపండి'), bin: 0 },
        { text: t('Test on the training data', 'ट्रेनिंग डेटा पर ही टेस्ट करो', 'ట్రైనింగ్ డేటాపైనే టెస్ట్ చేయండి'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('A classifier draws a boundary between groups.', 'क्लासिफ़ायर समूहों के बीच एक सीमा खींचता है।', 'క్లాసిఫైయర్ గుంపుల మధ్య సరిహద్దు గీస్తుంది.'),
    t('Overfitting is memorising: great on training data, poor on new data.', 'ओवरफ़िटिंग रटना है: ट्रेनिंग डेटा पर बढ़िया, नए डेटा पर खराब।', 'ఓవర్‌ఫిట్టింగ్ అంటే బట్టీ: ట్రైనింగ్ డేటాపై అద్భుతం, కొత్త డేటాపై బలహీనం.'),
    t('Judge a model by its test score; fix overfitting with more data, simpler models or early stopping.', 'मॉडल को उसके टेस्ट स्कोर से परखो; ओवरफ़िटिंग को ज़्यादा डेटा, सरल मॉडल या जल्दी रुकने से ठीक करो।', 'మోడల్‌ని టెస్ట్ స్కోర్‌తో అంచనా వేయండి; ఎక్కువ డేటా, సులభమైన మోడల్ లేదా త్వరగా ఆపటంతో ఓవర్‌ఫిట్టింగ్‌ని సరిచేయండి.'),
  ],
};

export default s5;
