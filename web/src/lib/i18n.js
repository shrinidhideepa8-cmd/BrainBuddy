import x_en from './i18n-extra/en.js';
import x_hi from './i18n-extra/hi.js';
import x_bn from './i18n-extra/bn.js';
import x_te from './i18n-extra/te.js';
import x_mr from './i18n-extra/mr.js';
import x_ta from './i18n-extra/ta.js';
import x_ur from './i18n-extra/ur.js';
import x_gu from './i18n-extra/gu.js';
import x_kn from './i18n-extra/kn.js';
import x_ml from './i18n-extra/ml.js';
import x_or from './i18n-extra/or.js';
import x_pa from './i18n-extra/pa.js';

// Every word on screen in 12 languages: patient screens here, onboarding and the
// carer dashboard in i18n-extra/. Only the technical "How it works" page is English.
// Translations were written for this project and should be checked by native
// speakers before real use; see docs/languages.md.

export const LANGS = {
  en: { name: 'English', speech: 'en-IN', font: null, dir: 'ltr' },
  hi: { name: 'हिन्दी', speech: 'hi-IN', font: 'Noto Sans Devanagari', dir: 'ltr' },
  bn: { name: 'বাংলা', speech: 'bn-IN', font: 'Noto Sans Bengali', dir: 'ltr' },
  te: { name: 'తెలుగు', speech: 'te-IN', font: 'Noto Sans Telugu', dir: 'ltr' },
  mr: { name: 'मराठी', speech: 'mr-IN', font: 'Noto Sans Devanagari', dir: 'ltr' },
  ta: { name: 'தமிழ்', speech: 'ta-IN', font: 'Noto Sans Tamil', dir: 'ltr' },
  ur: { name: 'اردو', speech: 'ur-IN', font: 'Noto Nastaliq Urdu', dir: 'rtl' },
  gu: { name: 'ગુજરાતી', speech: 'gu-IN', font: 'Noto Sans Gujarati', dir: 'ltr' },
  kn: { name: 'ಕನ್ನಡ', speech: 'kn-IN', font: 'Noto Sans Kannada', dir: 'ltr' },
  ml: { name: 'മലയാളം', speech: 'ml-IN', font: 'Noto Sans Malayalam', dir: 'ltr' },
  or: { name: 'ଓଡ଼ିଆ', speech: 'or-IN', font: 'Noto Sans Oriya', dir: 'ltr' },
  pa: { name: 'ਪੰਜਾਬੀ', speech: 'pa-IN', font: 'Noto Sans Gurmukhi', dir: 'ltr' },
};

const S = {
  en: {
    greet_morning: 'Good morning, {name}', greet_afternoon: 'Good afternoon, {name}', greet_evening: 'Good evening, {name}',
    today_is: 'Today is', play: 'Play a game', remember: 'Practise remembering', family: 'My family',
    plan: "Today's plan", mark_done: 'I did it', done: 'Done', nothing_left: 'Nothing more planned today',
    listen: 'Read aloud', home: 'Home', back: 'Back', well_done: 'Well done!', lovely: 'Lovely!',
    try_another: "Let's try another one", almost: 'Almost. Here it is:', learn_this: "Let's learn this",
    ill_remember: "I'll remember", nothing_due: 'All done for now. Well done!', choose_game: 'Choose a game',
    game_pairs: 'Find the pairs', game_findit: 'Find it', game_belongs: 'Which one belongs?', game_sequence: 'Repeat the order', game_whois: 'Who is this?',
    find_this: 'Find this one', tap_pairs: 'Turn over two cards to find a match', which_is: 'Which one is {category}?',
    watch: 'Watch carefully', your_turn: 'Your turn: tap in the same order', who_is_this: 'Who is this?',
    finished: 'That was lovely. Thank you for playing!', play_again: 'Play again', need_family: 'Ask your carer to add family photos first.',
    starts_with: 'Starts with', carer: 'Carer', next: 'Next', start: 'Start', play_today: "Play today's games",
    fruit: 'a fruit', vegetable: 'a vegetable', animal: 'an animal', bird: 'a bird', vehicle: 'a vehicle', flower: 'a flower', clothing: 'something to wear', music: 'a musical instrument',
  },
  hi: {
    greet_morning: 'सुप्रभात, {name}', greet_afternoon: 'नमस्ते, {name}', greet_evening: 'शुभ संध्या, {name}',
    today_is: 'आज है', play: 'खेल खेलें', remember: 'याद करने का अभ्यास', family: 'मेरा परिवार',
    plan: 'आज की योजना', mark_done: 'मैंने कर लिया', done: 'हो गया', nothing_left: 'आज और कुछ नहीं है',
    listen: 'पढ़कर सुनाएँ', home: 'मुख्य पृष्ठ', back: 'वापस', well_done: 'बहुत बढ़िया!', lovely: 'शाबाश!',
    try_another: 'चलिए दूसरा करते हैं', almost: 'लगभग सही। यह रहा:', learn_this: 'चलिए इसे सीखें',
    ill_remember: 'मैं याद रखूँगा', nothing_due: 'अभी के लिए सब हो गया। बहुत बढ़िया!', choose_game: 'एक खेल चुनें',
    game_pairs: 'जोड़ी ढूँढें', game_findit: 'इसे ढूँढें', game_belongs: 'कौन सा सही है?', game_sequence: 'क्रम दोहराएँ', game_whois: 'यह कौन है?',
    find_this: 'इसे ढूँढें', tap_pairs: 'जोड़ी ढूँढने के लिए दो कार्ड पलटें', which_is: '{category} कौन सा है?',
    watch: 'ध्यान से देखें', your_turn: 'आपकी बारी: उसी क्रम में छुएँ', who_is_this: 'यह कौन है?',
    finished: 'बहुत अच्छा खेला। धन्यवाद!', play_again: 'फिर से खेलें', need_family: 'अपने देखभालकर्ता से परिवार की तस्वीरें जोड़ने को कहें।',
    starts_with: 'इससे शुरू होता है', carer: 'देखभालकर्ता', next: 'आगे', start: 'शुरू करें', play_today: 'आज के खेल खेलें',
    fruit: 'फल', vegetable: 'सब्ज़ी', animal: 'जानवर', bird: 'पक्षी', vehicle: 'वाहन', flower: 'फूल', clothing: 'पहनने की चीज़', music: 'वाद्य यंत्र',
  },
  bn: {
    greet_morning: 'সুপ্রভাত, {name}', greet_afternoon: 'নমস্কার, {name}', greet_evening: 'শুভ সন্ধ্যা, {name}',
    today_is: 'আজ', play: 'খেলা খেলুন', remember: 'মনে রাখার অনুশীলন', family: 'আমার পরিবার',
    plan: 'আজকের পরিকল্পনা', mark_done: 'আমি করেছি', done: 'হয়ে গেছে', nothing_left: 'আজ আর কিছু নেই',
    listen: 'পড়ে শোনান', home: 'প্রথম পাতা', back: 'ফিরে যান', well_done: 'খুব ভালো!', lovely: 'চমৎকার!',
    try_another: 'চলুন আরেকটা করি', almost: 'প্রায় হয়েছে। এই যে:', learn_this: 'চলুন এটা শিখি',
    ill_remember: 'আমি মনে রাখব', nothing_due: 'এখনকার মতো সব শেষ। খুব ভালো!', choose_game: 'একটি খেলা বেছে নিন',
    game_pairs: 'জোড়া খুঁজুন', game_findit: 'এটা খুঁজুন', game_belongs: 'কোনটা ঠিক?', game_sequence: 'ক্রমটা আবার করুন', game_whois: 'ইনি কে?',
    find_this: 'এটা খুঁজুন', tap_pairs: 'জোড়া খুঁজতে দুটো কার্ড উল্টান', which_is: 'কোনটা {category}?',
    watch: 'মন দিয়ে দেখুন', your_turn: 'আপনার পালা: একই ক্রমে ছুঁয়ে দিন', who_is_this: 'ইনি কে?',
    finished: 'খুব সুন্দর খেললেন। ধন্যবাদ!', play_again: 'আবার খেলুন', need_family: 'আপনার যত্নকারীকে পরিবারের ছবি যোগ করতে বলুন।',
    starts_with: 'শুরু হয়', carer: 'যত্নকারী', next: 'পরের', start: 'শুরু করুন', play_today: 'আজকের খেলা খেলুন',
    fruit: 'ফল', vegetable: 'সবজি', animal: 'প্রাণী', bird: 'পাখি', vehicle: 'যানবাহন', flower: 'ফুল', clothing: 'পরার জিনিস', music: 'বাদ্যযন্ত্র',
  },
  te: {
    greet_morning: 'శుభోదయం, {name}', greet_afternoon: 'నమస్కారం, {name}', greet_evening: 'శుభ సాయంత్రం, {name}',
    today_is: 'ఈ రోజు', play: 'ఆట ఆడండి', remember: 'గుర్తుంచుకునే అభ్యాసం', family: 'నా కుటుంబం',
    plan: 'ఈ రోజు ప్రణాళిక', mark_done: 'నేను చేశాను', done: 'అయిపోయింది', nothing_left: 'ఈ రోజు ఇంకేమీ లేదు',
    listen: 'చదివి వినిపించండి', home: 'ముఖ్య పేజీ', back: 'వెనక్కి', well_done: 'చాలా బాగుంది!', lovely: 'భలే!',
    try_another: 'ఇంకొకటి చేద్దాం', almost: 'దాదాపు సరైనది. ఇదిగో:', learn_this: 'ఇది నేర్చుకుందాం',
    ill_remember: 'నేను గుర్తుంచుకుంటాను', nothing_due: 'ప్రస్తుతానికి అయిపోయింది. చాలా బాగుంది!', choose_game: 'ఒక ఆట ఎంచుకోండి',
    game_pairs: 'జతలు కనుగొనండి', game_findit: 'దీన్ని కనుగొనండి', game_belongs: 'ఏది సరైనది?', game_sequence: 'క్రమం మళ్లీ చేయండి', game_whois: 'ఇది ఎవరు?',
    find_this: 'దీన్ని కనుగొనండి', tap_pairs: 'జత కోసం రెండు కార్డులు తిప్పండి', which_is: '{category} ఏది?',
    watch: 'జాగ్రత్తగా చూడండి', your_turn: 'మీ వంతు: అదే క్రమంలో తాకండి', who_is_this: 'ఇది ఎవరు?',
    finished: 'చాలా బాగా ఆడారు. ధన్యవాదాలు!', play_again: 'మళ్లీ ఆడండి', need_family: 'కుటుంబ ఫోటోలు జోడించమని మీ సంరక్షకుడిని అడగండి.',
    starts_with: 'దీనితో మొదలవుతుంది', carer: 'సంరక్షకులు', next: 'తర్వాత', start: 'మొదలుపెట్టండి', play_today: 'ఈ రోజు ఆటలు ఆడండి',
    fruit: 'పండు', vegetable: 'కూరగాయ', animal: 'జంతువు', bird: 'పక్షి', vehicle: 'వాహనం', flower: 'పువ్వు', clothing: 'వేసుకునేది', music: 'సంగీత వాయిద్యం',
  },
  mr: {
    greet_morning: 'सुप्रभात, {name}', greet_afternoon: 'नमस्कार, {name}', greet_evening: 'शुभ संध्याकाळ, {name}',
    today_is: 'आज आहे', play: 'खेळ खेळा', remember: 'लक्षात ठेवण्याचा सराव', family: 'माझे कुटुंब',
    plan: 'आजची योजना', mark_done: 'मी केले', done: 'झाले', nothing_left: 'आज आणखी काही नाही',
    listen: 'वाचून दाखवा', home: 'मुख्य पान', back: 'मागे', well_done: 'खूप छान!', lovely: 'शाब्बास!',
    try_another: 'चला दुसरे करूया', almost: 'जवळजवळ बरोबर. हे बघा:', learn_this: 'चला हे शिकूया',
    ill_remember: 'मी लक्षात ठेवीन', nothing_due: 'सध्या सगळे झाले. खूप छान!', choose_game: 'एक खेळ निवडा',
    game_pairs: 'जोड्या शोधा', game_findit: 'हे शोधा', game_belongs: 'कोणते बरोबर?', game_sequence: 'क्रम पुन्हा करा', game_whois: 'हे कोण आहे?',
    find_this: 'हे शोधा', tap_pairs: 'जोडी शोधण्यासाठी दोन कार्ड उलटा', which_is: '{category} कोणते?',
    watch: 'लक्षपूर्वक पाहा', your_turn: 'तुमची पाळी: त्याच क्रमाने स्पर्श करा', who_is_this: 'हे कोण आहे?',
    finished: 'छान खेळलात. धन्यवाद!', play_again: 'पुन्हा खेळा', need_family: 'तुमच्या काळजीवाहकाला कुटुंबाचे फोटो जोडायला सांगा.',
    starts_with: 'याने सुरू होते', carer: 'काळजीवाहक', next: 'पुढे', start: 'सुरू करा', play_today: 'आजचे खेळ खेळा',
    fruit: 'फळ', vegetable: 'भाजी', animal: 'प्राणी', bird: 'पक्षी', vehicle: 'वाहन', flower: 'फूल', clothing: 'घालायची वस्तू', music: 'वाद्य',
  },
  ta: {
    greet_morning: 'காலை வணக்கம், {name}', greet_afternoon: 'வணக்கம், {name}', greet_evening: 'மாலை வணக்கம், {name}',
    today_is: 'இன்று', play: 'விளையாடுங்கள்', remember: 'நினைவுப் பயிற்சி', family: 'என் குடும்பம்',
    plan: 'இன்றைய திட்டம்', mark_done: 'செய்துவிட்டேன்', done: 'முடிந்தது', nothing_left: 'இன்று வேறு எதுவும் இல்லை',
    listen: 'படித்துக் காட்டு', home: 'முகப்பு', back: 'பின்செல்', well_done: 'மிகவும் நன்று!', lovely: 'அருமை!',
    try_another: 'இன்னொன்று செய்வோம்', almost: 'கிட்டத்தட்ட சரி. இதோ:', learn_this: 'இதைக் கற்றுக்கொள்வோம்',
    ill_remember: 'நான் நினைவில் வைப்பேன்', nothing_due: 'இப்போதைக்கு முடிந்தது. மிகவும் நன்று!', choose_game: 'ஒரு விளையாட்டைத் தேர்ந்தெடுங்கள்',
    game_pairs: 'ஜோடிகளைக் கண்டுபிடி', game_findit: 'இதைக் கண்டுபிடி', game_belongs: 'எது சரி?', game_sequence: 'வரிசையை மீண்டும் செய்', game_whois: 'இவர் யார்?',
    find_this: 'இதைக் கண்டுபிடியுங்கள்', tap_pairs: 'ஜோடியைக் கண்டுபிடிக்க இரண்டு அட்டைகளைத் திருப்புங்கள்', which_is: 'எது {category}?',
    watch: 'கவனமாகப் பாருங்கள்', your_turn: 'உங்கள் முறை: அதே வரிசையில் தொடுங்கள்', who_is_this: 'இவர் யார்?',
    finished: 'அருமையாக விளையாடினீர்கள். நன்றி!', play_again: 'மீண்டும் விளையாடு', need_family: 'குடும்பப் புகைப்படங்களைச் சேர்க்க உங்கள் பராமரிப்பாளரிடம் கேளுங்கள்.',
    starts_with: 'இதில் தொடங்கும்', carer: 'பராமரிப்பாளர்', next: 'அடுத்து', start: 'தொடங்கு', play_today: 'இன்றைய விளையாட்டுகள்',
    fruit: 'பழம்', vegetable: 'காய்கறி', animal: 'விலங்கு', bird: 'பறவை', vehicle: 'வாகனம்', flower: 'பூ', clothing: 'அணியும் பொருள்', music: 'இசைக்கருவி',
  },
  ur: {
    greet_morning: 'صبح بخیر، {name}', greet_afternoon: 'آداب، {name}', greet_evening: 'شام بخیر، {name}',
    today_is: 'آج ہے', play: 'کھیل کھیلیں', remember: 'یاد رکھنے کی مشق', family: 'میرا خاندان',
    plan: 'آج کا منصوبہ', mark_done: 'میں نے کر لیا', done: 'ہو گیا', nothing_left: 'آج اور کچھ نہیں ہے',
    listen: 'پڑھ کر سنائیں', home: 'ہوم', back: 'واپس', well_done: 'بہت خوب!', lovely: 'شاباش!',
    try_another: 'چلیں ایک اور کرتے ہیں', almost: 'تقریباً صحیح۔ یہ رہا:', learn_this: 'چلیں یہ سیکھیں',
    ill_remember: 'میں یاد رکھوں گا', nothing_due: 'ابھی کے لیے سب ہو گیا۔ بہت خوب!', choose_game: 'ایک کھیل چنیں',
    game_pairs: 'جوڑے ڈھونڈیں', game_findit: 'اسے ڈھونڈیں', game_belongs: 'کون سا صحیح ہے؟', game_sequence: 'ترتیب دہرائیں', game_whois: 'یہ کون ہے؟',
    find_this: 'اسے ڈھونڈیں', tap_pairs: 'جوڑا ڈھونڈنے کے لیے دو کارڈ پلٹیں', which_is: '{category} کون سا ہے؟',
    watch: 'غور سے دیکھیں', your_turn: 'آپ کی باری: اسی ترتیب سے چھوئیں', who_is_this: 'یہ کون ہے؟',
    finished: 'بہت اچھا کھیلا۔ شکریہ!', play_again: 'دوبارہ کھیلیں', need_family: 'اپنے نگہبان سے خاندان کی تصویریں شامل کرنے کو کہیں۔',
    starts_with: 'اس سے شروع ہوتا ہے', carer: 'نگہبان', next: 'آگے', start: 'شروع کریں', play_today: 'آج کے کھیل کھیلیں',
    fruit: 'پھل', vegetable: 'سبزی', animal: 'جانور', bird: 'پرندہ', vehicle: 'سواری', flower: 'پھول', clothing: 'پہننے کی چیز', music: 'ساز',
  },
  gu: {
    greet_morning: 'સુપ્રભાત, {name}', greet_afternoon: 'નમસ્તે, {name}', greet_evening: 'શુભ સાંજ, {name}',
    today_is: 'આજે છે', play: 'રમત રમો', remember: 'યાદ રાખવાનો અભ્યાસ', family: 'મારો પરિવાર',
    plan: 'આજની યોજના', mark_done: 'મેં કરી લીધું', done: 'થઈ ગયું', nothing_left: 'આજે બીજું કંઈ નથી',
    listen: 'વાંચીને સંભળાવો', home: 'મુખ્ય પાનું', back: 'પાછા', well_done: 'ખૂબ સરસ!', lovely: 'શાબાશ!',
    try_another: 'ચાલો બીજું કરીએ', almost: 'લગભગ સાચું. આ રહ્યું:', learn_this: 'ચાલો આ શીખીએ',
    ill_remember: 'હું યાદ રાખીશ', nothing_due: 'હમણાં માટે બધું થઈ ગયું. ખૂબ સરસ!', choose_game: 'એક રમત પસંદ કરો',
    game_pairs: 'જોડી શોધો', game_findit: 'આ શોધો', game_belongs: 'કયું સાચું છે?', game_sequence: 'ક્રમ ફરી કરો', game_whois: 'આ કોણ છે?',
    find_this: 'આ શોધો', tap_pairs: 'જોડી શોધવા બે કાર્ડ ઉલટાવો', which_is: '{category} કયું છે?',
    watch: 'ધ્યાનથી જુઓ', your_turn: 'તમારો વારો: એ જ ક્રમમાં અડો', who_is_this: 'આ કોણ છે?',
    finished: 'ખૂબ સરસ રમ્યા. આભાર!', play_again: 'ફરી રમો', need_family: 'તમારા સંભાળ રાખનારને પરિવારના ફોટા ઉમેરવા કહો.',
    starts_with: 'આનાથી શરૂ થાય છે', carer: 'સંભાળ રાખનાર', next: 'આગળ', start: 'શરૂ કરો', play_today: 'આજની રમતો રમો',
    fruit: 'ફળ', vegetable: 'શાકભાજી', animal: 'પ્રાણી', bird: 'પક્ષી', vehicle: 'વાહન', flower: 'ફૂલ', clothing: 'પહેરવાની વસ્તુ', music: 'વાદ્ય',
  },
  kn: {
    greet_morning: 'ಶುಭೋದಯ, {name}', greet_afternoon: 'ನಮಸ್ಕಾರ, {name}', greet_evening: 'ಶುಭ ಸಂಜೆ, {name}',
    today_is: 'ಇಂದು', play: 'ಆಟ ಆಡಿ', remember: 'ನೆನಪಿನ ಅಭ್ಯಾಸ', family: 'ನನ್ನ ಕುಟುಂಬ',
    plan: 'ಇಂದಿನ ಯೋಜನೆ', mark_done: 'ನಾನು ಮಾಡಿದೆ', done: 'ಆಯಿತು', nothing_left: 'ಇಂದು ಬೇರೇನೂ ಇಲ್ಲ',
    listen: 'ಓದಿ ಹೇಳಿ', home: 'ಮುಖಪುಟ', back: 'ಹಿಂದೆ', well_done: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!', lovely: 'ಭೇಷ್!',
    try_another: 'ಇನ್ನೊಂದು ಮಾಡೋಣ', almost: 'ಬಹುತೇಕ ಸರಿ. ಇಲ್ಲಿದೆ:', learn_this: 'ಇದನ್ನು ಕಲಿಯೋಣ',
    ill_remember: 'ನಾನು ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತೇನೆ', nothing_due: 'ಸದ್ಯಕ್ಕೆ ಎಲ್ಲಾ ಮುಗಿಯಿತು. ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!', choose_game: 'ಒಂದು ಆಟ ಆಯ್ಕೆಮಾಡಿ',
    game_pairs: 'ಜೋಡಿ ಹುಡುಕಿ', game_findit: 'ಇದನ್ನು ಹುಡುಕಿ', game_belongs: 'ಯಾವುದು ಸರಿ?', game_sequence: 'ಕ್ರಮ ಮತ್ತೆ ಮಾಡಿ', game_whois: 'ಇವರು ಯಾರು?',
    find_this: 'ಇದನ್ನು ಹುಡುಕಿ', tap_pairs: 'ಜೋಡಿಗಾಗಿ ಎರಡು ಕಾರ್ಡ್ ತಿರುಗಿಸಿ', which_is: '{category} ಯಾವುದು?',
    watch: 'ಗಮನವಿಟ್ಟು ನೋಡಿ', your_turn: 'ನಿಮ್ಮ ಸರದಿ: ಅದೇ ಕ್ರಮದಲ್ಲಿ ಮುಟ್ಟಿ', who_is_this: 'ಇವರು ಯಾರು?',
    finished: 'ತುಂಬಾ ಚೆನ್ನಾಗಿ ಆಡಿದಿರಿ. ಧನ್ಯವಾದ!', play_again: 'ಮತ್ತೆ ಆಡಿ', need_family: 'ಕುಟುಂಬದ ಫೋಟೋ ಸೇರಿಸಲು ನಿಮ್ಮ ಆರೈಕೆದಾರರನ್ನು ಕೇಳಿ.',
    starts_with: 'ಇದರಿಂದ ಶುರುವಾಗುತ್ತದೆ', carer: 'ಆರೈಕೆದಾರರು', next: 'ಮುಂದೆ', start: 'ಶುರು ಮಾಡಿ', play_today: 'ಇಂದಿನ ಆಟಗಳನ್ನು ಆಡಿ',
    fruit: 'ಹಣ್ಣು', vegetable: 'ತರಕಾರಿ', animal: 'ಪ್ರಾಣಿ', bird: 'ಹಕ್ಕಿ', vehicle: 'ವಾಹನ', flower: 'ಹೂವು', clothing: 'ಧರಿಸುವ ವಸ್ತು', music: 'ವಾದ್ಯ',
  },
  ml: {
    greet_morning: 'സുപ്രഭാതം, {name}', greet_afternoon: 'നമസ്കാരം, {name}', greet_evening: 'ശുഭ സായാഹ്നം, {name}',
    today_is: 'ഇന്ന്', play: 'കളിക്കാം', remember: 'ഓർമ്മ പരിശീലനം', family: 'എന്റെ കുടുംബം',
    plan: 'ഇന്നത്തെ പദ്ധതി', mark_done: 'ഞാൻ ചെയ്തു', done: 'കഴിഞ്ഞു', nothing_left: 'ഇന്ന് ഇനി ഒന്നുമില്ല',
    listen: 'വായിച്ചു കേൾപ്പിക്കുക', home: 'ഹോം', back: 'തിരികെ', well_done: 'വളരെ നന്നായി!', lovely: 'മിടുക്ക്!',
    try_another: 'മറ്റൊന്ന് ചെയ്യാം', almost: 'ഏകദേശം ശരി. ഇതാ:', learn_this: 'ഇത് പഠിക്കാം',
    ill_remember: 'ഞാൻ ഓർത്തുവയ്ക്കും', nothing_due: 'ഇപ്പോഴത്തേക്ക് കഴിഞ്ഞു. വളരെ നന്നായി!', choose_game: 'ഒരു കളി തിരഞ്ഞെടുക്കുക',
    game_pairs: 'ജോടി കണ്ടെത്തുക', game_findit: 'ഇത് കണ്ടെത്തുക', game_belongs: 'ഏതാണ് ശരി?', game_sequence: 'ക്രമം ആവർത്തിക്കുക', game_whois: 'ഇത് ആരാണ്?',
    find_this: 'ഇത് കണ്ടെത്തുക', tap_pairs: 'ജോടി കണ്ടെത്താൻ രണ്ട് കാർഡുകൾ മറിക്കുക', which_is: '{category} ഏതാണ്?',
    watch: 'ശ്രദ്ധിച്ച് നോക്കുക', your_turn: 'നിങ്ങളുടെ ഊഴം: അതേ ക്രമത്തിൽ തൊടുക', who_is_this: 'ഇത് ആരാണ്?',
    finished: 'നന്നായി കളിച്ചു. നന്ദി!', play_again: 'വീണ്ടും കളിക്കുക', need_family: 'കുടുംബ ഫോട്ടോകൾ ചേർക്കാൻ പരിചാരകനോട് പറയുക.',
    starts_with: 'ഇതിൽ തുടങ്ങുന്നു', carer: 'പരിചാരകൻ', next: 'അടുത്തത്', start: 'തുടങ്ങുക', play_today: 'ഇന്നത്തെ കളികൾ',
    fruit: 'പഴം', vegetable: 'പച്ചക്കറി', animal: 'മൃഗം', bird: 'പക്ഷി', vehicle: 'വാഹനം', flower: 'പൂവ്', clothing: 'ധരിക്കുന്ന വസ്തു', music: 'സംഗീതോപകരണം',
  },
  or: {
    greet_morning: 'ସୁପ୍ରଭାତ, {name}', greet_afternoon: 'ନମସ୍କାର, {name}', greet_evening: 'ଶୁଭ ସନ୍ଧ୍ୟା, {name}',
    today_is: 'ଆଜି', play: 'ଖେଳ ଖେଳନ୍ତୁ', remember: 'ମନେ ରଖିବା ଅଭ୍ୟାସ', family: 'ମୋ ପରିବାର',
    plan: 'ଆଜିର ଯୋଜନା', mark_done: 'ମୁଁ କରିଦେଲି', done: 'ହୋଇଗଲା', nothing_left: 'ଆଜି ଆଉ କିଛି ନାହିଁ',
    listen: 'ପଢ଼ି ଶୁଣାନ୍ତୁ', home: 'ମୂଳ ପୃଷ୍ଠା', back: 'ପଛକୁ', well_done: 'ବହୁତ ଭଲ!', lovely: 'ସାବାସ୍!',
    try_another: 'ଆଉ ଗୋଟିଏ କରିବା', almost: 'ପ୍ରାୟ ଠିକ୍। ଏହା ହେଉଛି:', learn_this: 'ଏହା ଶିଖିବା',
    ill_remember: 'ମୁଁ ମନେ ରଖିବି', nothing_due: 'ଏବେ ପାଇଁ ସବୁ ହୋଇଗଲା। ବହୁତ ଭଲ!', choose_game: 'ଗୋଟିଏ ଖେଳ ବାଛନ୍ତୁ',
    game_pairs: 'ଯୋଡ଼ି ଖୋଜନ୍ତୁ', game_findit: 'ଏହା ଖୋଜନ୍ତୁ', game_belongs: 'କେଉଁଟି ଠିକ୍?', game_sequence: 'କ୍ରମ ପୁଣି କରନ୍ତୁ', game_whois: 'ଇଏ କିଏ?',
    find_this: 'ଏହା ଖୋଜନ୍ତୁ', tap_pairs: 'ଯୋଡ଼ି ପାଇଁ ଦୁଇଟି କାର୍ଡ ଓଲଟାନ୍ତୁ', which_is: '{category} କେଉଁଟି?',
    watch: 'ଧ୍ୟାନ ଦେଇ ଦେଖନ୍ତୁ', your_turn: 'ଆପଣଙ୍କ ପାଳି: ସେହି କ୍ରମରେ ଛୁଅଁନ୍ତୁ', who_is_this: 'ଇଏ କିଏ?',
    finished: 'ବହୁତ ଭଲ ଖେଳିଲେ। ଧନ୍ୟବାଦ!', play_again: 'ପୁଣି ଖେଳନ୍ତୁ', need_family: 'ପରିବାର ଫଟୋ ଯୋଡ଼ିବାକୁ ଯତ୍ନକାରୀଙ୍କୁ କୁହନ୍ତୁ।',
    starts_with: 'ଏଥିରେ ଆରମ୍ଭ', carer: 'ଯତ୍ନକାରୀ', next: 'ପରବର୍ତ୍ତୀ', start: 'ଆରମ୍ଭ କରନ୍ତୁ', play_today: 'ଆଜିର ଖେଳ ଖେଳନ୍ତୁ',
    fruit: 'ଫଳ', vegetable: 'ପନିପରିବା', animal: 'ପଶୁ', bird: 'ପକ୍ଷୀ', vehicle: 'ଯାନ', flower: 'ଫୁଲ', clothing: 'ପିନ୍ଧିବା ଜିନିଷ', music: 'ବାଦ୍ୟଯନ୍ତ୍ର',
  },
  pa: {
    greet_morning: 'ਸ਼ੁਭ ਸਵੇਰ, {name}', greet_afternoon: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, {name}', greet_evening: 'ਸ਼ੁਭ ਸ਼ਾਮ, {name}',
    today_is: 'ਅੱਜ ਹੈ', play: 'ਖੇਡ ਖੇਡੋ', remember: 'ਯਾਦ ਰੱਖਣ ਦਾ ਅਭਿਆਸ', family: 'ਮੇਰਾ ਪਰਿਵਾਰ',
    plan: 'ਅੱਜ ਦੀ ਯੋਜਨਾ', mark_done: 'ਮੈਂ ਕਰ ਲਿਆ', done: 'ਹੋ ਗਿਆ', nothing_left: 'ਅੱਜ ਹੋਰ ਕੁਝ ਨਹੀਂ',
    listen: 'ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ', home: 'ਮੁੱਖ ਪੰਨਾ', back: 'ਵਾਪਸ', well_done: 'ਬਹੁਤ ਵਧੀਆ!', lovely: 'ਸ਼ਾਬਾਸ਼!',
    try_another: 'ਚਲੋ ਹੋਰ ਕਰੀਏ', almost: 'ਲਗਭਗ ਸਹੀ। ਇਹ ਰਿਹਾ:', learn_this: 'ਚਲੋ ਇਹ ਸਿੱਖੀਏ',
    ill_remember: 'ਮੈਂ ਯਾਦ ਰੱਖਾਂਗਾ', nothing_due: 'ਹੁਣ ਲਈ ਸਭ ਹੋ ਗਿਆ। ਬਹੁਤ ਵਧੀਆ!', choose_game: 'ਇੱਕ ਖੇਡ ਚੁਣੋ',
    game_pairs: 'ਜੋੜੇ ਲੱਭੋ', game_findit: 'ਇਹ ਲੱਭੋ', game_belongs: 'ਕਿਹੜਾ ਸਹੀ ਹੈ?', game_sequence: 'ਕ੍ਰਮ ਦੁਹਰਾਓ', game_whois: 'ਇਹ ਕੌਣ ਹੈ?',
    find_this: 'ਇਹ ਲੱਭੋ', tap_pairs: 'ਜੋੜਾ ਲੱਭਣ ਲਈ ਦੋ ਕਾਰਡ ਪਲਟੋ', which_is: '{category} ਕਿਹੜਾ ਹੈ?',
    watch: 'ਧਿਆਨ ਨਾਲ ਦੇਖੋ', your_turn: 'ਤੁਹਾਡੀ ਵਾਰੀ: ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਛੂਹੋ', who_is_this: 'ਇਹ ਕੌਣ ਹੈ?',
    finished: 'ਬਹੁਤ ਵਧੀਆ ਖੇਡਿਆ। ਧੰਨਵਾਦ!', play_again: 'ਫਿਰ ਖੇਡੋ', need_family: 'ਆਪਣੇ ਦੇਖਭਾਲ ਕਰਨ ਵਾਲੇ ਨੂੰ ਪਰਿਵਾਰ ਦੀਆਂ ਫੋਟੋਆਂ ਜੋੜਨ ਲਈ ਕਹੋ।',
    starts_with: 'ਇਸ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ', carer: 'ਦੇਖਭਾਲ ਕਰਨ ਵਾਲਾ', next: 'ਅੱਗੇ', start: 'ਸ਼ੁਰੂ ਕਰੋ', play_today: 'ਅੱਜ ਦੀਆਂ ਖੇਡਾਂ ਖੇਡੋ',
    fruit: 'ਫਲ', vegetable: 'ਸਬਜ਼ੀ', animal: 'ਜਾਨਵਰ', bird: 'ਪੰਛੀ', vehicle: 'ਵਾਹਨ', flower: 'ਫੁੱਲ', clothing: 'ਪਹਿਨਣ ਵਾਲੀ ਚੀਜ਼', music: 'ਸਾਜ਼',
  },
};

const EXTRA = { en: x_en, hi: x_hi, bn: x_bn, te: x_te, mr: x_mr, ta: x_ta, ur: x_ur, gu: x_gu, kn: x_kn, ml: x_ml, or: x_or, pa: x_pa };
for (const l of Object.keys(S)) Object.assign(S[l], EXTRA[l]);

export const KEYS = Object.keys(S.en);
export const STRINGS = S;

export function translate(lang, key, vars = {}) {
  const s = (S[lang] && S[lang][key]) || S.en[key] || key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}

/** Load the font for a script only when that language is chosen. */
export function loadFont(lang) {
  const f = LANGS[lang]?.font;
  if (!f || document.querySelector(`link[data-font="${f}"]`)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.dataset.font = f;
  l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;600;700&display=swap`;
  document.head.appendChild(l);
}

export const localeOf = (lang) => (LANGS[lang]?.speech || 'en-IN');
