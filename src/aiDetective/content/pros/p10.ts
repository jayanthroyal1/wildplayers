import type { Case } from '../../types';
import { client, clue, meera, scene, t } from '../helpers';

/** Agents and tool calling: loops, guardrails, permissions and sandboxes. */
const p10: Case = {
  id: 'p10-agents',
  client: { name: t('Farah, a startup founder', 'फ़राह, स्टार्टअप संस्थापक', 'ఫరా, స్టార్టప్ వ్యవస్థాపకురాలు'), color: '#d1452f', kind: 'adult' },
  steps: [
    scene(
      'office',
      client('surprised', 'Our sales agent was asked to “follow up with the lead”. It emailed all 12,000 contacts. Twice.', 'हमारे सेल्स एजेंट से “लीड को फ़ॉलो-अप करो” कहा गया। उसने सारे 12,000 संपर्कों को ईमेल कर दिया। दो बार।', 'మా సేల్స్ ఏజెంట్‌ని “లీడ్‌ని ఫాలో-అప్ చేయి” అన్నారు. అది మొత్తం 12,000 కాంటాక్ట్‌లకు ఈమెయిల్ పంపింది. రెండుసార్లు.'),
      meera('serious', 'An agent is a loop: the model picks a tool, the tool runs, the result goes back to the model, repeat. Every tool is a real action in the world.', 'एजेंट एक लूप है: मॉडल टूल चुनता है, टूल चलता है, नतीजा मॉडल को वापस जाता है, फिर से। हर टूल दुनिया में एक असली काम है।', 'ఏజెంట్ ఒక లూప్: మోడల్ ఒక టూల్ ఎంచుకుంటుంది, టూల్ నడుస్తుంది, ఫలితం మోడల్‌కి తిరిగి వెళ్తుంది, మళ్ళీ. ప్రతి టూల్ ప్రపంచంలో ఒక నిజమైన చర్య.'),
      clue('think', 'So the bug isn’t just the model. It’s that the tool let it email everyone.', 'तो गलती सिर्फ़ मॉडल की नहीं। गलती यह है कि टूल ने उसे सबको ईमेल करने दिया।', 'అయితే తప్పు మోడల్‌ది మాత్రమే కాదు. టూల్ దాన్ని అందరికీ ఈమెయిల్ పంపనివ్వటం.'),
    ),
    {
      type: 'order',
      id: 'p10-loop',
      prompt: t('Order one turn of a tool-using agent.', 'टूल इस्तेमाल करने वाले एजेंट के एक चक्र को क्रम में लगाओ।', 'టూల్ వాడే ఏజెంట్ యొక్క ఒక చక్రాన్ని క్రమంలో పెట్టండి.'),
      hint: t('The model never runs tools itself; your code does.', 'मॉडल खुद टूल नहीं चलाता; तुम्हारा कोड चलाता है।', 'మోడల్ స్వయంగా టూల్స్ నడపదు; మీ కోడ్ నడుపుతుంది.'),
      why: t('The model only proposes a call. Your code checks it against policy, runs it, and returns the result. That check is where guardrails live.', 'मॉडल सिर्फ़ कॉल का प्रस्ताव देता है। तुम्हारा कोड उसे नीति से जाँचता है, चलाता है, और नतीजा लौटाता है। गार्डरेल वहीं रहते हैं।', 'మోడల్ కాల్‌ని ప్రతిపాదిస్తుంది మాత్రమే. మీ కోడ్ దాన్ని పాలసీతో సరిచూసి, నడిపి, ఫలితాన్ని తిరిగి ఇస్తుంది. గార్డ్‌రెయిల్స్ అక్కడే ఉంటాయి.'),
      steps: [
        t('Model reads the goal and tool list', 'मॉडल लक्ष्य और टूल सूची पढ़ता है', 'మోడల్ లక్ష్యం, టూల్ జాబితా చదువుతుంది'),
        t('Model proposes a tool call with arguments', 'मॉडल आर्ग्युमेंट के साथ टूल कॉल का प्रस्ताव देता है', 'మోడల్ ఆర్గ్యుమెంట్‌లతో టూల్ కాల్ ప్రతిపాదిస్తుంది'),
        t('Your code validates it against policy', 'तुम्हारा कोड उसे नीति से जाँचता है', 'మీ కోడ్ దాన్ని పాలసీతో సరిచూస్తుంది'),
        t('Your code runs the tool', 'तुम्हारा कोड टूल चलाता है', 'మీ కోడ్ టూల్ నడుపుతుంది'),
        t('The result goes back to the model', 'नतीजा मॉडल को वापस जाता है', 'ఫలితం మోడల్‌కి తిరిగి వెళ్తుంది'),
      ],
    },
    {
      type: 'code',
      id: 'p10-tool',
      prompt: t('Which line in this email tool is the real problem?', 'इस ईमेल टूल की कौन-सी लाइन असली समस्या है?', 'ఈ ఈమెయిల్ టూల్‌లో అసలు సమస్య ఏ లైన్?'),
      hint: t('Least privilege: a tool should only be able to do what the task needs.', 'कम से कम अधिकार: टूल को सिर्फ़ उतना करने देना चाहिए जितना काम के लिए चाहिए।', 'కనీస అధికారం: టూల్ పనికి అవసరమైనంత మాత్రమే చేయగలగాలి.'),
      why: t('Accepting a free-form “segment” lets the model reach every contact. Narrow the tool to one recipient ID, cap volume, and require human approval for bulk sends.', 'खुला “सेगमेंट” लेने से मॉडल हर संपर्क तक पहुँच जाता है। टूल को एक प्राप्तकर्ता ID तक सीमित करो, संख्या पर सीमा लगाओ, और थोक भेजने पर इंसानी मंज़ूरी ज़रूरी करो।', 'స్వేచ్ఛాయుత “సెగ్మెంట్” తీసుకోవటం వల్ల మోడల్ ప్రతి కాంటాక్ట్‌కి చేరుతుంది. టూల్‌ని ఒక్క గ్రహీత IDకి పరిమితం చేయండి, సంఖ్యకు పరిమితి పెట్టండి, బల్క్ పంపకాలకు మనిషి ఆమోదం తప్పనిసరి చేయండి.'),
      code: [
        '@tool',
        'def send_followup(segment: str, body: str):',
        '    """Email a follow-up to a contact segment."""',
        '    for c in crm.query(segment):',
        '        mail.send(to=c.email, body=body)',
      ],
      answer: 1,
    },
    scene(
      'office',
      client('think', 'And why did it send twice?', 'और दो बार क्यों भेजा?', 'ఇంకా రెండుసార్లు ఎందుకు పంపింది?'),
      clue('serious', 'The first call timed out after sending, so the agent retried. The tool wasn’t idempotent.', 'पहली कॉल भेजने के बाद टाइम-आउट हो गई, तो एजेंट ने फिर कोशिश की। टूल आइडेम्पोटेंट नहीं था।', 'మొదటి కాల్ పంపిన తర్వాత టైమ్-అవుట్ అయింది, అందుకే ఏజెంట్ మళ్ళీ ప్రయత్నించింది. టూల్ ఐడెంపోటెంట్ కాదు.'),
    ),
    {
      type: 'sort',
      id: 'p10-guardrails',
      prompt: t('Which guardrails belong in a production agent?', 'प्रोडक्शन एजेंट में कौन-से गार्डरेल होने चाहिए?', 'ప్రొడక్షన్ ఏజెంట్‌లో ఏ గార్డ్‌రెయిల్స్ ఉండాలి?'),
      hint: t('Limit, confirm, log, isolate.', 'सीमा, पुष्टि, लॉग, अलगाव।', 'పరిమితి, నిర్ధారణ, లాగ్, వేరుచేయటం.'),
      why: t('Step and spend limits stop runaway loops; idempotency keys stop duplicate actions; approval gates protect irreversible steps; sandboxes contain code execution; logs make every action auditable.', 'कदम और खर्च की सीमा बेकाबू लूप रोकती है; आइडेम्पोटेंसी की दोहराए काम रोकती हैं; मंज़ूरी के दरवाज़े अपरिवर्तनीय कदम बचाते हैं; सैंडबॉक्स कोड चलाने को सीमित रखता है; लॉग हर काम को जाँचने लायक बनाते हैं।', 'అడుగు, ఖర్చు పరిమితులు అదుపుతప్పిన లూప్‌లను ఆపుతాయి; ఐడెంపోటెన్సీ కీలు పునరావృత చర్యలను ఆపుతాయి; ఆమోద ద్వారాలు తిరిగి మార్చలేని అడుగులను కాపాడతాయి; శాండ్‌బాక్స్‌లు కోడ్ అమలును పరిమితం చేస్తాయి; లాగ్‌లు ప్రతి చర్యను తనిఖీ చేయదగినదిగా చేస్తాయి.'),
      bins: [t('Do it', 'करो', 'చేయండి'), t('Don’t', 'मत करो', 'చేయకండి')],
      cards: [
        { text: t('Max steps and spend per run', 'हर रन पर अधिकतम कदम और खर्च', 'ప్రతి రన్‌కి గరిష్ఠ అడుగులు, ఖర్చు'), bin: 0 },
        { text: t('Idempotency key on every send', 'हर भेजने पर आइडेम्पोटेंसी की', 'ప్రతి పంపకంపై ఐడెంపోటెన్సీ కీ'), bin: 0 },
        { text: t('Human approval before bulk or irreversible actions', 'थोक या अपरिवर्तनीय काम से पहले इंसानी मंज़ूरी', 'బల్క్ లేదా తిరిగి మార్చలేని చర్యలకు ముందు మనిషి ఆమోదం'), bin: 0 },
        { text: t('Run generated code on the production server', 'बना हुआ कोड प्रोडक्शन सर्वर पर चलाओ', 'తయారైన కోడ్‌ని ప్రొడక్షన్ సర్వర్‌పై నడపండి'), bin: 1 },
        { text: t('Give the agent the admin API key “to be safe”', '“सुरक्षा के लिए” एजेंट को एडमिन API की दे दो', '“సురక్షితంగా ఉండటానికి” ఏజెంట్‌కి అడ్మిన్ API కీ ఇవ్వండి'), bin: 1 },
      ],
    },
  ],
  takeaways: [
    t('An agent is a loop where the model proposes tool calls and your code executes them.', 'एजेंट एक लूप है जहाँ मॉडल टूल कॉल सुझाता है और तुम्हारा कोड उन्हें चलाता है।', 'ఏజెంట్ ఒక లూప్, ఇందులో మోడల్ టూల్ కాల్స్ సూచిస్తుంది, మీ కోడ్ వాటిని అమలు చేస్తుంది.'),
    t('Design tools with least privilege, caps and idempotency.', 'टूल को कम से कम अधिकार, सीमाओं और आइडेम्पोटेंसी के साथ बनाओ।', 'టూల్స్‌ని కనీస అధికారం, పరిమితులు, ఐడెంపోటెన్సీతో రూపొందించండి.'),
    t('Gate irreversible actions with human approval, sandbox code, and log everything.', 'अपरिवर्तनीय कामों पर इंसानी मंज़ूरी रखो, कोड को सैंडबॉक्स में चलाओ, और सब लॉग करो।', 'తిరిగి మార్చలేని చర్యలకు మనిషి ఆమోదం పెట్టండి, కోడ్‌ని శాండ్‌బాక్స్‌లో నడపండి, అన్నీ లాగ్ చేయండి.'),
  ],
};

export default p10;
