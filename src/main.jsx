import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  CircleAlert,
  CloudSun,
  FileImage,
  Leaf,
  LoaderCircle,
  Mic,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sprout,
  StopCircle,
  SunMedium,
  Upload,
  Volume2,
  Waves,
  X,
} from 'lucide-react'
import { buildDiseaseReport } from './data/diseaseKnowledge'
import { classifyLeaf } from './services/diseaseModel'
import './styles.css'

const LANGUAGES = {
  en: { label: 'English', native: 'English', speech: 'en-IN' },
  hi: { label: 'Hindi', native: 'हिन्दी', speech: 'hi-IN' },
  kn: { label: 'Kannada', native: 'ಕನ್ನಡ', speech: 'kn-IN' },
  te: { label: 'Telugu', native: 'తెలుగు', speech: 'te-IN' },
}

const RESULTS = {
  en: {
    disease: 'Tomato late blight',
    crop: 'Tomato',
    summary: 'A fungal disease that spreads quickly in cool, wet weather. Dark, water-soaked patches can dry into brown lesions.',
    confidence: '93% confidence',
    severity: 'Moderate risk',
    symptomTitle: 'What we noticed',
    symptoms: ['Irregular dark patches on the leaf', 'Yellowing around the damaged areas', 'Moisture-related spread pattern'],
    treatmentTitle: 'Recommended treatment',
    treatment: [
      'Remove badly affected leaves and place them outside the field. Do not compost infected plant material.',
      'Water at the soil line in the morning. Keep leaves dry and improve airflow between plants.',
      'Ask your local agriculture officer about a locally approved fungicide if the disease continues to spread.',
    ],
    tipsTitle: 'Keep the crop protected',
    tips: ['Check the underside of leaves after rain.', 'Sanitize pruning tools between plants.', 'Rotate away from tomatoes and potatoes next season.'],
    voiceTitle: 'Listen to the summary',
    voiceCopy: 'Hear the diagnosis, treatment, and one practical prevention tip in your language.',
    listen: 'Listen now',
    speakAgain: 'Speak again',
    pause: 'Pause',
    stop: 'Stop',
    ready: 'Ready to check a leaf?',
    readyCopy: 'Use a clear photo of one leaf in natural light. We will guide you through the next step.',
    choose: 'Choose a leaf photo',
    demo: 'Try demo leaf',
    analyze: 'Analyze leaf',
    analyzeAnother: 'Analyze another leaf',
    analyzing: 'Reading leaf patterns…',
    analyzingCopy: 'Checking color, texture, and visible lesions',
    imageHint: 'JPG, PNG, or WebP up to 10 MB',
    photoTip: 'Tip: keep the leaf flat and fill most of the frame.',
    demoTag: 'Demo sample',
    detectionNote: 'Demo analysis · connect a trained model to verify your own crop images',
    language: 'Language',
    fieldNote: 'Made for the field',
    newCheck: 'New check',
    selected: 'Selected',
    clear: 'Remove photo',
    error: 'Please choose an image file first.',
    browserVoice: 'Voice playback uses the speech voices available on this device.',
    nav: ['Check a leaf', 'Treatment guide', 'Field notes'],
  },
  hi: {
    disease: 'टमाटर का पछेती झुलसा रोग', crop: 'टमाटर', summary: 'यह फफूंद जनित रोग ठंडे और गीले मौसम में तेजी से फैलता है। पत्तियों पर गहरे, पानी जैसे धब्बे बाद में भूरे घाव बन जाते हैं।', confidence: '93% भरोसा', severity: 'मध्यम जोखिम', symptomTitle: 'हमें क्या दिखा', symptoms: ['पत्ती पर अनियमित गहरे धब्बे', 'क्षतिग्रस्त जगह के चारों ओर पीलापन', 'नमी से फैलने का संकेत'], treatmentTitle: 'सुझाया गया उपचार', treatment: ['बहुत प्रभावित पत्तियां हटाकर खेत से बाहर रखें। संक्रमित हिस्से को खाद में न डालें।', 'सुबह मिट्टी के पास पानी दें। पत्तियों को सूखा रखें और पौधों के बीच हवा का आवागमन बढ़ाएं।', 'रोग बढ़ने पर स्थानीय कृषि अधिकारी से स्वीकृत फफूंदनाशक की जानकारी लें।'], tipsTitle: 'फसल को सुरक्षित रखें', tips: ['बारिश के बाद पत्तियों की निचली सतह देखें।', 'पौधों के बीच छंटाई के औजार साफ करें।', 'अगले मौसम में टमाटर और आलू के अलावा दूसरी फसल लगाएं।'], voiceTitle: 'सारांश सुनें', voiceCopy: 'अपनी भाषा में रोग, उपचार और बचाव की एक उपयोगी सलाह सुनें।', listen: 'अभी सुनें', speakAgain: 'फिर सुनें', pause: 'रोकें', stop: 'बंद करें', ready: 'पत्ती की जांच के लिए तैयार?', readyCopy: 'प्राकृतिक रोशनी में एक पत्ती की साफ तस्वीर लें। हम अगले चरण में आपका मार्गदर्शन करेंगे।', choose: 'पत्ती की तस्वीर चुनें', demo: 'डेमो पत्ती देखें', analyze: 'पत्ती की जांच करें', analyzeAnother: 'दूसरी पत्ती जांचें', analyzing: 'पत्ती के पैटर्न पढ़ रहे हैं…', analyzingCopy: 'रंग, बनावट और दिखाई देने वाले धब्बे देख रहे हैं', imageHint: 'JPG, PNG या WebP, अधिकतम 10 MB', photoTip: 'सलाह: पत्ती को सीधा रखें और फ्रेम का अधिकांश भाग भरें।', demoTag: 'डेमो नमूना', detectionNote: 'डेमो विश्लेषण · अपनी फसल की तस्वीरों के लिए प्रशिक्षित मॉडल जोड़ें', language: 'भाषा', fieldNote: 'खेत के लिए बनाया गया', newCheck: 'नई जांच', selected: 'चुना गया', clear: 'तस्वीर हटाएं', error: 'पहले एक तस्वीर चुनें।', browserVoice: 'आवाज इस डिवाइस में उपलब्ध स्पीच वॉइस का उपयोग करती है।', nav: ['पत्ती जांचें', 'उपचार मार्गदर्शिका', 'खेत की सलाह'],
  },
  kn: {
    disease: 'ಟೊಮೆಟೊ ತಡಕೊಳೆ ರೋಗ', crop: 'ಟೊಮೆಟೊ', summary: 'ಚಳಿ ಮತ್ತು ತೇವಾಂಶದ ವಾತಾವರಣದಲ್ಲಿ ವೇಗವಾಗಿ ಹರಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ. ಎಲೆಗಳ ಮೇಲಿನ ಕಪ್ಪು, ನೀರಿನಂಥ ಚುಕ್ಕೆಗಳು ನಂತರ ಕಂದು ಗಾಯಗಳಾಗುತ್ತವೆ.', confidence: '93% ವಿಶ್ವಾಸ', severity: 'ಮಧ್ಯಮ ಅಪಾಯ', symptomTitle: 'ನಾವು ಗಮನಿಸಿದದ್ದು', symptoms: ['ಎಲೆಯ ಮೇಲೆ ಅಸಮವಾದ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು', 'ಹಾನಿಯಾದ ಭಾಗದ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣ', 'ತೇವಾಂಶದಿಂದ ಹರಡುವ ಮಾದರಿ'], treatmentTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ', treatment: ['ಹೆಚ್ಚಾಗಿ ಹಾನಿಗೊಳಗಾದ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಹೊಲದ ಹೊರಗೆ ಇರಿಸಿ. ಸೋಂಕಿತ ಭಾಗವನ್ನು ಕಾಂಪೋಸ್ಟ್ ಮಾಡಬೇಡಿ.', 'ಬೆಳಿಗ್ಗೆ ಮಣ್ಣಿನ ಬಳಿ ನೀರು ಹಾಕಿ. ಎಲೆಗಳನ್ನು ಒಣಗಿಸಿ, ಸಸಿಗಳ ನಡುವೆ ಗಾಳಿಯ ಹರಿವನ್ನು ಹೆಚ್ಚಿಸಿ.', 'ರೋಗ ಹರಡುತ್ತಿದ್ದರೆ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ಅನುಮೋದಿತ ಶಿಲೀಂಧ್ರನಾಶಕದ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.'], tipsTitle: 'ಬೆಳೆಯನ್ನು ರಕ್ಷಿಸಿ', tips: ['ಮಳೆಯ ನಂತರ ಎಲೆಯ ಕೆಳಭಾಗ ಪರಿಶೀಲಿಸಿ.', 'ಸಸಿಗಳ ನಡುವೆ ಕತ್ತರಿಸುವ ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ.', 'ಮುಂದಿನ ಋತುವಿನಲ್ಲಿ ಟೊಮೆಟೊ ಮತ್ತು ಆಲೂಗಡ್ಡೆ ಬದಲಾಗಿ ಬೇರೆ ಬೆಳೆ ಬೆಳೆಸಿ.'], voiceTitle: 'ಸಾರಾಂಶವನ್ನು ಕೇಳಿ', voiceCopy: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ರೋಗ, ಚಿಕಿತ್ಸೆ ಮತ್ತು ಒಂದು ಉಪಯುಕ್ತ ತಡೆ ಸಲಹೆಯನ್ನು ಕೇಳಿ.', listen: 'ಈಗ ಕೇಳಿ', speakAgain: 'ಮತ್ತೆ ಕೇಳಿ', pause: 'ವಿರಾಮ', stop: 'ನಿಲ್ಲಿಸಿ', ready: 'ಎಲೆಯನ್ನು ಪರೀಕ್ಷಿಸಲು ಸಿದ್ಧವೇ?', readyCopy: 'ನೈಸರ್ಗಿಕ ಬೆಳಕಿನಲ್ಲಿ ಒಂದು ಎಲೆಯ ಸ್ಪಷ್ಟ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ ನಾವು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇವೆ.', choose: 'ಎಲೆಯ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ', demo: 'ಡೆಮೋ ಎಲೆ ಪ್ರಯತ್ನಿಸಿ', analyze: 'ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ', analyzeAnother: 'ಮತ್ತೊಂದು ಎಲೆ ವಿಶ್ಲೇಷಿಸಿ', analyzing: 'ಎಲೆಯ ಮಾದರಿಗಳನ್ನು ಓದುತ್ತಿದ್ದೇವೆ…', analyzingCopy: 'ಬಣ್ಣ, ವಿನ್ಯಾಸ ಮತ್ತು ಕಾಣುವ ಗಾಯಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ', imageHint: 'JPG, PNG ಅಥವಾ WebP, ಗರಿಷ್ಠ 10 MB', photoTip: 'ಸಲಹೆ: ಎಲೆಯನ್ನು ಸಮತಟ್ಟಾಗಿ ಇಟ್ಟು ಫ್ರೇಮ್ ತುಂಬಿಸಿ.', demoTag: 'ಡೆಮೋ ಮಾದರಿ', detectionNote: 'ಡೆಮೋ ವಿಶ್ಲೇಷಣೆ · ನಿಮ್ಮ ಬೆಳೆ ಚಿತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ತರಬೇತಿ ಪಡೆದ ಮಾದರಿಯನ್ನು ಜೋಡಿಸಿ', language: 'ಭಾಷೆ', fieldNote: 'ಹೊಲಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ', newCheck: 'ಹೊಸ ಪರೀಕ್ಷೆ', selected: 'ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ', clear: 'ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ', error: 'ಮೊದಲು ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.', browserVoice: 'ಧ್ವನಿ ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಸ್ಪೀಚ್ ವಾಯ್ಸ್ ಬಳಸುತ್ತದೆ.', nav: ['ಎಲೆ ಪರೀಕ್ಷೆ', 'ಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶಿ', 'ಹೊಲದ ಸಲಹೆಗಳು'],
  },
  te: {
    disease: 'టమాటా లేట్ బ్లైట్', crop: 'టమాటా', summary: 'చల్లని, తడి వాతావరణంలో వేగంగా వ్యాపించే శిలీంధ్ర వ్యాధి. ఆకులపై నల్లటి, నీటితో తడిసిన మచ్చలు తర్వాత గోధుమ రంగు గాయాలుగా మారతాయి.', confidence: '93% నమ్మకం', severity: 'మధ్యస్థ ప్రమాదం', symptomTitle: 'మేము గమనించినవి', symptoms: ['ఆకుపై అసమానమైన నల్లటి మచ్చలు', 'దెబ్బతిన్న భాగాల చుట్టూ పసుపు రంగు', 'తేమతో వ్యాపించే నమూనా'], treatmentTitle: 'సిఫార్సు చేసిన చికిత్స', treatment: ['తీవ్రంగా దెబ్బతిన్న ఆకులను తీసి పొలం బయట ఉంచండి. సోకిన భాగాలను కంపోస్ట్ చేయవద్దు.', 'ఉదయం మట్టి దగ్గర నీరు పోయండి. ఆకులను పొడిగా ఉంచి మొక్కల మధ్య గాలి ప్రసరణ పెంచండి.', 'వ్యాధి వ్యాప్తి కొనసాగితే స్థానిక వ్యవసాయ అధికారిని సంప్రదించి అనుమతించిన శిలీంధ్రనాశిని గురించి తెలుసుకోండి.'], tipsTitle: 'పంటను రక్షించండి', tips: ['వర్షం తర్వాత ఆకుల దిగువ భాగాన్ని చూడండి.', 'మొక్కల మధ్య కత్తిరింపు పరికరాలను శుభ్రం చేయండి.', 'తదుపరి సీజన్‌లో టమాటా, బంగాళాదుంపలకు బదులు పంట మార్పిడి చేయండి.'], voiceTitle: 'సారాంశాన్ని వినండి', voiceCopy: 'మీ భాషలో వ్యాధి, చికిత్స మరియు ఒక ఉపయోగకరమైన నివారణ సూచన వినండి.', listen: 'ఇప్పుడు వినండి', speakAgain: 'మళ్లీ వినండి', pause: 'విరామం', stop: 'ఆపండి', ready: 'ఆకును పరీక్షించడానికి సిద్ధమా?', readyCopy: 'సహజ కాంతిలో ఒక ఆకు యొక్క స్పష్టమైన ఫోటో తీయండి. తదుపరి దశలో మేము మార్గనిర్దేశం చేస్తాము.', choose: 'ఆకు ఫోటో ఎంచుకోండి', demo: 'డెమో ఆకు ప్రయత్నించండి', analyze: 'ఆకును విశ్లేషించండి', analyzeAnother: 'మరో ఆకును విశ్లేషించండి', analyzing: 'ఆకు నమూనాలను చదువుతున్నాం…', analyzingCopy: 'రంగు, ఆకృతి మరియు కనిపించే గాయాలను తనిఖీ చేస్తున్నాం', imageHint: 'JPG, PNG లేదా WebP, గరిష్టంగా 10 MB', photoTip: 'సూచన: ఆకును సమంగా ఉంచి ఫ్రేమ్‌లో ఎక్కువ భాగం నింపండి.', demoTag: 'డెమో నమూనా', detectionNote: 'డెమో విశ్లేషణ · మీ పంట ఫోటోలను తనిఖీ చేయడానికి శిక్షణ పొందిన మోడల్‌ను అనుసంధానించండి', language: 'భాష', fieldNote: 'పొలం కోసం రూపొందించబడింది', newCheck: 'కొత్త పరీక్ష', selected: 'ఎంచుకున్నారు', clear: 'ఫోటో తొలగించండి', error: 'ముందుగా ఒక చిత్రాన్ని ఎంచుకోండి.', browserVoice: 'వాయిస్ ఈ పరికరంలో అందుబాటులో ఉన్న స్పీచ్ వాయిస్‌ను ఉపయోగిస్తుంది.', nav: ['ఆకు పరీక్ష', 'చికిత్స మార్గదర్శి', 'పొలం సూచనలు'],
  },
}

const UI = {
  en: {
    headlineA: 'See what your', headlineB: 'leaf is telling you.', intro: 'A calm, clear starting point for healthier crops. Add a leaf photo and get a practical next step in your language.',
    trustQuick: 'Built for quick checks', trustVoice: 'Voice-ready guidance', fieldSnapshot: 'FIELD SNAPSHOT', weather: 'Wet weather', weatherStrong: 'needs a closer look.', daytime: '27° daytime', rain: 'Rain likely',
    photoCheck: '01 / PHOTO CHECK', reportLabel: '02 / YOUR LEAF REPORT', fieldNotesLabel: 'A LITTLE EXTRA, FOR THE FIELD', startLeaf: 'Start with a leaf', reportTitle: 'A clearer next step', takesMinute: 'Takes about a minute', resultReady: 'Result ready',
    photoGuide: 'PHOTO GUIDE', photoTitleA: 'A good photo', photoTitleB: 'makes a good start.', oneLeaf: 'One leaf, close up', naturalLight: 'Natural light', noShadow: 'No strong shadow', waiting: 'Waiting for a leaf photo', photoReady: 'Photo is ready to check', demoReady: 'Demo sample is ready to check', replace: 'Replace',
    modelPrediction: 'MODEL PREDICTION', videosLabel: 'VIDEO CLIPS FOR THIS CROP', videosTitle: 'Watch the next step', videosCopy: 'Open short field guidance matched to this crop and the issue pattern.', watchClip: 'Open video clips', externalVideo: 'External YouTube results · choose guidance from a trusted local agriculture source', fieldNotesTitleA: 'Small checks.', fieldNotesTitleB: 'Better seasons.', fieldNotesCopy: 'Healthy crops are built one small observation at a time. Keep a photo journal, watch changes after rain, and ask for local help early.',
    noteOne: 'Photograph changes before treating', noteTwo: 'Check leaves after a wet night', noteThree: 'Bring a sample to your agri officer', footerTagline: 'Practical crop care, one leaf at a time.', footerYear: '2026 · Field companion',
    invalidType: 'Please choose a JPEG, PNG, or WebP image.', tooLarge: 'This image is larger than 10 MB. Choose a smaller photo.', invalidImage: 'This image could not be read. Please choose another photo.', serviceError: 'The trained model could not analyze this image. Please try another photo.',
    camera: 'Take a photo', privacy: 'Processed on this device · image is not uploaded or stored', replay: 'Replay', resume: 'Resume', retry: 'Retry analysis', unsupportedVoice: 'No voice for this language is available on this device.',
  },
  hi: {
    headlineA: 'जानिए आपकी', headlineB: 'पत्ती क्या कहती है।', intro: 'स्वस्थ फसल के लिए एक शांत, स्पष्ट शुरुआत। पत्ती की तस्वीर जोड़ें और अपनी भाषा में अगला व्यावहारिक कदम पाएं।',
    trustQuick: 'जल्दी जांच के लिए', trustVoice: 'आवाज में सलाह', fieldSnapshot: 'खेत की झलक', weather: 'गीला मौसम', weatherStrong: 'ध्यान से देखें।', daytime: 'दिन में 27°', rain: 'बारिश की संभावना',
    photoCheck: '01 / तस्वीर जांच', reportLabel: '02 / आपकी पत्ती की रिपोर्ट', fieldNotesLabel: 'खेत के लिए कुछ और', startLeaf: 'पत्ती से शुरू करें', reportTitle: 'अगला कदम साफ है', takesMinute: 'लगभग एक मिनट', resultReady: 'नतीजा तैयार',
    photoGuide: 'तस्वीर की सलाह', photoTitleA: 'अच्छी तस्वीर', photoTitleB: 'अच्छी शुरुआत है।', oneLeaf: 'एक पत्ती, पास से', naturalLight: 'प्राकृतिक रोशनी', noShadow: 'तेज छाया नहीं', waiting: 'पत्ती की तस्वीर का इंतजार', photoReady: 'तस्वीर जांच के लिए तैयार', demoReady: 'डेमो नमूना जांच के लिए तैयार', replace: 'बदलें',
    modelPrediction: 'मॉडल का अनुमान', videosLabel: 'इस फसल के वीडियो', videosTitle: 'अगला कदम देखें', videosCopy: 'इस फसल और दिखाई देने वाले संकेतों से जुड़े छोटे खेत-मार्गदर्शन खोलें।', watchClip: 'वीडियो क्लिप खोलें', externalVideo: 'बाहरी YouTube परिणाम · स्थानीय कृषि स्रोत की सलाह चुनें', fieldNotesTitleA: 'छोटी जांच।', fieldNotesTitleB: 'बेहतर मौसम।', fieldNotesCopy: 'स्वस्थ फसल एक-एक छोटे निरीक्षण से बनती है। तस्वीरों का रिकॉर्ड रखें, बारिश के बाद बदलाव देखें और जल्दी स्थानीय मदद लें।',
    noteOne: 'उपचार से पहले बदलाव की तस्वीर लें', noteTwo: 'गीली रात के बाद पत्तियां देखें', noteThree: 'कृषि अधिकारी को नमूना दिखाएं', footerTagline: 'हर पत्ती के साथ व्यावहारिक फसल देखभाल।', footerYear: '2026 · खेत का साथी',
    invalidType: 'JPEG, PNG या WebP तस्वीर चुनें।', tooLarge: 'यह तस्वीर 10 MB से बड़ी है। छोटी तस्वीर चुनें।', invalidImage: 'यह तस्वीर पढ़ी नहीं जा सकी। दूसरी तस्वीर चुनें।', serviceError: 'प्रशिक्षित मॉडल इस तस्वीर की जांच नहीं कर सका। दूसरी तस्वीर आजमाएं।',
    camera: 'तस्वीर लें', privacy: 'इस डिवाइस पर ही प्रक्रिया · तस्वीर अपलोड या सेव नहीं होती', replay: 'फिर सुनें', resume: 'जारी रखें', retry: 'फिर से जांचें', unsupportedVoice: 'इस डिवाइस पर इस भाषा की आवाज उपलब्ध नहीं है।',
  },
  kn: {
    headlineA: 'ನಿಮ್ಮ ಎಲೆ', headlineB: 'ಏನು ಹೇಳುತ್ತದೆ ನೋಡಿ.', intro: 'ಆರೋಗ್ಯಕರ ಬೆಳೆಗೆ ಶಾಂತ, ಸ್ಪಷ್ಟ ಆರಂಭ. ಎಲೆಯ ಚಿತ್ರ ಸೇರಿಸಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮುಂದಿನ ಉಪಯುಕ್ತ ಹೆಜ್ಜೆ ಪಡೆಯಿರಿ.',
    trustQuick: 'ತ್ವರಿತ ಪರೀಕ್ಷೆಗಾಗಿ', trustVoice: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ', fieldSnapshot: 'ಹೊಲದ ನೋಟ', weather: 'ತೇವದ ಹವಾಮಾನ', weatherStrong: 'ಹತ್ತಿರದಿಂದ ನೋಡಿ.', daytime: 'ಹಗಲು 27°', rain: 'ಮಳೆಯ ಸಾಧ್ಯತೆ',
    photoCheck: '01 / ಚಿತ್ರ ಪರೀಕ್ಷೆ', reportLabel: '02 / ನಿಮ್ಮ ಎಲೆ ವರದಿ', fieldNotesLabel: 'ಹೊಲಕ್ಕಾಗಿ ಇನ್ನಷ್ಟು', startLeaf: 'ಎಲೆಯಿಂದ ಆರಂಭಿಸಿ', reportTitle: 'ಮುಂದಿನ ಹೆಜ್ಜೆ ಸ್ಪಷ್ಟ', takesMinute: 'ಸುಮಾರು ಒಂದು ನಿಮಿಷ', resultReady: 'ಫಲಿತಾಂಶ ಸಿದ್ಧ',
    photoGuide: 'ಚಿತ್ರ ಸಲಹೆ', photoTitleA: 'ಒಳ್ಳೆಯ ಚಿತ್ರ', photoTitleB: 'ಒಳ್ಳೆಯ ಆರಂಭ.', oneLeaf: 'ಒಂದು ಎಲೆ, ಹತ್ತಿರದಿಂದ', naturalLight: 'ನೈಸರ್ಗಿಕ ಬೆಳಕು', noShadow: 'ತೀವ್ರ ನೆರಳಿಲ್ಲ', waiting: 'ಎಲೆಯ ಚಿತ್ರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ', photoReady: 'ಚಿತ್ರ ಪರೀಕ್ಷೆಗೆ ಸಿದ್ಧ', demoReady: 'ಡೆಮೋ ಮಾದರಿ ಪರೀಕ್ಷೆಗೆ ಸಿದ್ಧ', replace: 'ಬದಲಿಸಿ',
    modelPrediction: 'ಮಾದರಿ ಊಹೆ', videosLabel: 'ಈ ಬೆಳೆಗೆ ವೀಡಿಯೊಗಳು', videosTitle: 'ಮುಂದಿನ ಹೆಜ್ಜೆ ನೋಡಿ', videosCopy: 'ಈ ಬೆಳೆ ಮತ್ತು ಕಾಣುವ ಲಕ್ಷಣಗಳಿಗೆ ಹೊಂದುವ ಸಣ್ಣ ಹೊಲ ಮಾರ್ಗದರ್ಶನ ತೆರೆಯಿರಿ.', watchClip: 'ವೀಡಿಯೊ ಕ್ಲಿಪ್ ತೆರೆಯಿರಿ', externalVideo: 'ಬಾಹ್ಯ YouTube ಫಲಿತಾಂಶಗಳು · ಸ್ಥಳೀಯ ಕೃಷಿ ಮೂಲದ ಸಲಹೆ ಆಯ್ಕೆಮಾಡಿ', fieldNotesTitleA: 'ಸಣ್ಣ ಪರೀಕ್ಷೆಗಳು.', fieldNotesTitleB: 'ಉತ್ತಮ ಋತುಗಳು.', fieldNotesCopy: 'ಆರೋಗ್ಯಕರ ಬೆಳೆ ಒಂದು ಸಣ್ಣ ಗಮನದಿಂದ ನಿರ್ಮಾಣವಾಗುತ್ತದೆ. ಚಿತ್ರ ದಾಖಲಿಸಿ, ಮಳೆಯ ನಂತರ ಬದಲಾವಣೆ ನೋಡಿ, ಸ್ಥಳೀಯ ಸಹಾಯವನ್ನು ಬೇಗ ಕೇಳಿ.',
    noteOne: 'ಚಿಕಿತ್ಸೆಯ ಮೊದಲು ಬದಲಾವಣೆಯ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ', noteTwo: 'ತೇವದ ರಾತ್ರಿಯ ನಂತರ ಎಲೆ ಪರಿಶೀಲಿಸಿ', noteThree: 'ಕೃಷಿ ಅಧಿಕಾರಿಗೆ ಮಾದರಿ ತೋರಿಸಿ', footerTagline: 'ಪ್ರತಿ ಎಲೆಗೆ ಪ್ರಾಯೋಗಿಕ ಬೆಳೆ ಆರೈಕೆ.', footerYear: '2026 · ಹೊಲದ ಸಹಾಯಕ',
    invalidType: 'JPEG, PNG ಅಥವಾ WebP ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ.', tooLarge: 'ಈ ಚಿತ್ರ 10 MB ಗಿಂತ ದೊಡ್ಡದು. ಚಿಕ್ಕ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ.', invalidImage: 'ಈ ಚಿತ್ರವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೆ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ.', serviceError: 'ತರಬೇತಿ ಪಡೆದ ಮಾದರಿ ಈ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಲಿಲ್ಲ. ಬೇರೆ ಚಿತ್ರ ಪ್ರಯತ್ನಿಸಿ.',
    camera: 'ಚಿತ್ರ ತೆಗೆಯಿರಿ', privacy: 'ಈ ಸಾಧನದಲ್ಲೇ ಪ್ರಕ್ರಿಯೆ · ಚಿತ್ರ ಅಪ್ಲೋಡ್ ಅಥವಾ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ', replay: 'ಮತ್ತೆ ಕೇಳಿ', resume: 'ಮುಂದುವರಿಸಿ', retry: 'ಮತ್ತೆ ವಿಶ್ಲೇಷಿಸಿ', unsupportedVoice: 'ಈ ಸಾಧನದಲ್ಲಿ ಈ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ.',
  },
  te: {
    headlineA: 'మీ ఆకు', headlineB: 'ఏం చెబుతుందో చూడండి.', intro: 'ఆరోగ్యకరమైన పంటకు ప్రశాంతమైన, స్పష్టమైన ప్రారంభం. ఆకు ఫోటో జోడించి మీ భాషలో తదుపరి ఉపయోగకరమైన అడుగు పొందండి.',
    trustQuick: 'త్వరిత తనిఖీల కోసం', trustVoice: 'వాయిస్ సూచనలు', fieldSnapshot: 'పొలం దృశ్యం', weather: 'తడి వాతావరణం', weatherStrong: 'దగ్గరగా చూడండి.', daytime: 'పగలు 27°', rain: 'వర్షం వచ్చే అవకాశం',
    photoCheck: '01 / ఫోటో తనిఖీ', reportLabel: '02 / మీ ఆకు నివేదిక', fieldNotesLabel: 'పొలం కోసం మరికొంత', startLeaf: 'ఆకుతో ప్రారంభించండి', reportTitle: 'తదుపరి అడుగు స్పష్టం', takesMinute: 'సుమారు ఒక నిమిషం', resultReady: 'ఫలితం సిద్ధం',
    photoGuide: 'ఫోటో సూచన', photoTitleA: 'మంచి ఫోటో', photoTitleB: 'మంచి ప్రారంభం.', oneLeaf: 'ఒక ఆకు, దగ్గరగా', naturalLight: 'సహజ కాంతి', noShadow: 'తీవ్రమైన నీడ లేదు', waiting: 'ఆకు ఫోటో కోసం వేచి ఉంది', photoReady: 'ఫోటో తనిఖీకి సిద్ధం', demoReady: 'డెమో నమూనా తనిఖీకి సిద్ధం', replace: 'మార్చండి',
    modelPrediction: 'మోడల్ అంచనా', videosLabel: 'ఈ పంటకు వీడియోలు', videosTitle: 'తదుపరి అడుగు చూడండి', videosCopy: 'ఈ పంట మరియు కనిపించే లక్షణాలకు సరిపోయే చిన్న పొలం మార్గదర్శకాలను తెరవండి.', watchClip: 'వీడియో క్లిప్ తెరవండి', externalVideo: 'బాహ్య YouTube ఫలితాలు · స్థానిక వ్యవసాయ మూలం సూచనను ఎంచుకోండి', fieldNotesTitleA: 'చిన్న తనిఖీలు.', fieldNotesTitleB: 'మెరుగైన సీజన్లు.', fieldNotesCopy: 'ఆరోగ్యకరమైన పంట ఒక్కో చిన్న పరిశీలనతో పెరుగుతుంది. ఫోటో డైరీ ఉంచండి, వర్షం తర్వాత మార్పులు చూడండి, స్థానిక సహాయం త్వరగా అడగండి.',
    noteOne: 'చికిత్సకు ముందు మార్పుల ఫోటో తీయండి', noteTwo: 'తడి రాత్రి తర్వాత ఆకులు చూడండి', noteThree: 'వ్యవసాయ అధికారికి నమూనా చూపండి', footerTagline: 'ప్రతి ఆకు కోసం ఉపయోగకరమైన పంట సంరక్షణ.', footerYear: '2026 · పొలం సహచరుడు',
    invalidType: 'JPEG, PNG లేదా WebP ఫోటో ఎంచుకోండి.', tooLarge: 'ఈ ఫోటో 10 MB కంటే పెద్దది. చిన్న ఫోటో ఎంచుకోండి.', invalidImage: 'ఈ ఫోటో చదవలేకపోయాం. మరో ఫోటో ఎంచుకోండి.', serviceError: 'శిక్షణ పొందిన మోడల్ ఈ ఫోటోను విశ్లేషించలేకపోయింది. మరో ఫోటో ప్రయత్నించండి.',
    camera: 'ఫోటో తీయండి', privacy: 'ఈ పరికరంలోనే ప్రాసెస్ · ఫోటో అప్‌లోడ్ లేదా నిల్వ కాదు', replay: 'మళ్లీ వినండి', resume: 'కొనసాగించండి', retry: 'మళ్లీ విశ్లేషించండి', unsupportedVoice: 'ఈ పరికరంలో ఈ భాషకు వాయిస్ అందుబాటులో లేదు.',
  },
}

const SUPPORTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const MAX_IMAGE_BYTES = 10 * 1024 * 1024

function loadPreviewImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Invalid image'))
    image.src = source
  })
}

function buildVideoGuidance(report, language) {
  const copy = {
    en: { titles: ['Know the signs', 'First actions', 'Safe treatment choices'], descriptions: ['Compare the visible signs before taking action.', 'Learn practical field steps that reduce spread.', 'Review label-first, locally approved treatment advice.'] },
    hi: { titles: ['लक्षण पहचानें', 'पहले क्या करें', 'सुरक्षित उपचार विकल्प'], descriptions: ['कदम उठाने से पहले दिखाई देने वाले संकेतों की तुलना करें।', 'फैलाव कम करने वाले व्यावहारिक खेत कदम जानें।', 'लेबल और स्थानीय स्वीकृति वाली उपचार सलाह देखें।'] },
    kn: { titles: ['ಲಕ್ಷಣಗಳನ್ನು ತಿಳಿಯಿರಿ', 'ಮೊದಲ ಹೆಜ್ಜೆಗಳು', 'ಸುರಕ್ಷಿತ ಚಿಕಿತ್ಸೆ ಆಯ್ಕೆಗಳು'], descriptions: ['ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಕಾಣುವ ಲಕ್ಷಣಗಳನ್ನು ಹೋಲಿಸಿ.', 'ಹರಡುವಿಕೆ ಕಡಿಮೆ ಮಾಡುವ ಹೊಲದ ಹೆಜ್ಜೆಗಳನ್ನು ತಿಳಿಯಿರಿ.', 'ಲೇಬಲ್ ಮತ್ತು ಸ್ಥಳೀಯ ಅನುಮೋದಿತ ಚಿಕಿತ್ಸಾ ಸಲಹೆ ನೋಡಿ.'] },
    te: { titles: ['లక్షణాలను తెలుసుకోండి', 'మొదటి చర్యలు', 'సురక్షిత చికిత్స ఎంపికలు'], descriptions: ['చర్య తీసుకునే ముందు కనిపించే లక్షణాలను పోల్చండి.', 'వ్యాప్తిని తగ్గించే ఆచరణాత్మక పొలం చర్యలను తెలుసుకోండి.', 'లేబుల్ మరియు స్థానికంగా అనుమతించిన చికిత్స సూచనలను చూడండి.'] },
  }[language]
  const crop = report.uncertain ? 'crop' : report.crop || 'crop'
  const issue = report.uncertain ? 'leaf disease identification' : report.disease
  const topics = ['symptoms and identification', 'first response and prevention', 'safe pesticide guidance']
  return copy.titles.map((title, index) => ({
    title,
    query: `${crop} ${issue} ${topics[index]}`,
    description: copy.descriptions[index],
  }))
}


function App() {
  const [language, setLanguage] = useState(() => window.localStorage.getItem('leafwise-language') || 'en')
  const [selectedImage, setSelectedImage] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [analysisState, setAnalysisState] = useState('idle')
  const [hasResult, setHasResult] = useState(false)
  const [prediction, setPrediction] = useState(null)
  const [analysisError, setAnalysisError] = useState('')
  const [speechState, setSpeechState] = useState('idle')
  const [languageOpen, setLanguageOpen] = useState(false)
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const speechRef = useRef(null)
  const copy = RESULTS[language]
  const ui = UI[language]
  const isReady = Boolean(imageUrl)
  const report = useMemo(
    () => prediction ? buildDiseaseReport(prediction, language) : copy,
    [prediction, language, copy],
  )
  const videoGuidance = useMemo(() => buildVideoGuidance(report, language), [report, language])

  const voiceText = useMemo(
    () => `${report.disease}. ${report.summary} ${report.treatment[0]} ${report.tips[0]}`,
    [report],
  )

  useEffect(() => () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    window.speechSynthesis?.cancel()
  }, [imageUrl])

  useEffect(() => {
    if (speechState !== 'idle' && speechRef.current) {
      window.speechSynthesis.cancel()
      setSpeechState('idle')
    }
    window.localStorage.setItem('leafwise-language', language)
    document.documentElement.lang = LANGUAGES[language].speech.slice(0, 2)
  }, [language])

  function setInputReady(file, url) {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    setSelectedImage(file)
    setImageUrl(url)
    setAnalysisState('idle')
    setHasResult(false)
    setPrediction(null)
    setAnalysisError('')
    setSpeechState('idle')
  }

  async function handleFile(file) {
    if (!file) return
    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
      setAnalysisError('invalidType')
      setAnalysisState('error')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setAnalysisError('tooLarge')
      setAnalysisState('error')
      return
    }
    const url = URL.createObjectURL(file)
    try {
      await loadPreviewImage(url)
      setInputReady(file, url)
    } catch {
      URL.revokeObjectURL(url)
      setAnalysisError('invalidImage')
      setAnalysisState('error')
    }
  }

  function useDemo() {
    if (imageUrl && selectedImage) URL.revokeObjectURL(imageUrl)
    setSelectedImage(null)
    setImageUrl('/assets/tomato-late-blight.jpg')
    setAnalysisState('idle')
    setHasResult(false)
    setPrediction(null)
    setAnalysisError('')
    setSpeechState('idle')
  }

  async function analyze() {
    if (!isReady) return
    setAnalysisState('analyzing')
    setHasResult(false)
    setAnalysisError('')
    try {
      const result = await classifyLeaf(imageUrl)
      setPrediction(result)
      setAnalysisState('complete')
      setHasResult(true)
    } catch (error) {
      console.error(error)
      setAnalysisState('error')
      setAnalysisError('serviceError')
    }
  }

  function reset() {
    if (imageUrl && selectedImage) URL.revokeObjectURL(imageUrl)
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (cameraInputRef.current) cameraInputRef.current.value = ''
    setSelectedImage(null)
    setImageUrl('')
    setAnalysisState('idle')
    setHasResult(false)
    setPrediction(null)
    setAnalysisError('')
    setSpeechState('idle')
    window.speechSynthesis?.cancel()
  }

  function startSpeaking() {
    if (!('speechSynthesis' in window)) {
      setSpeechState('unsupported')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(voiceText)
    utterance.lang = LANGUAGES[language].speech
    utterance.rate = 0.92
    utterance.pitch = 1
    const requestedLanguage = LANGUAGES[language].speech.toLowerCase()
    const voice = window.speechSynthesis.getVoices().find((candidate) => candidate.lang.toLowerCase() === requestedLanguage)
      || window.speechSynthesis.getVoices().find((candidate) => candidate.lang.toLowerCase().startsWith(`${language}-`))
    if (!voice) {
      setSpeechState('unsupported')
      return
    }
    utterance.voice = voice
    utterance.onstart = () => setSpeechState('speaking')
    utterance.onend = () => setSpeechState('idle')
    utterance.onerror = () => setSpeechState('unsupported')
    speechRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  function speak() {
    if (!('speechSynthesis' in window)) {
      setSpeechState('unsupported')
      return
    }
    if (speechState === 'speaking') {
      window.speechSynthesis.pause()
      setSpeechState('paused')
      return
    }
    if (speechState === 'paused') {
      window.speechSynthesis.resume()
      setSpeechState('speaking')
      return
    }
    startSpeaking()
  }

  function replay() {
    window.speechSynthesis?.cancel()
    setSpeechState('idle')
    startSpeaking()
  }

  function stopSpeaking() {
    window.speechSynthesis?.cancel()
    setSpeechState('idle')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Leafwise home">
          <span className="brand-mark"><Leaf size={19} strokeWidth={2.4} /></span>
          <span>leafwise</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {copy.nav.map((item, index) => <a className={index === 0 ? 'active' : ''} href={index === 0 ? '#check' : '#field-notes'} key={item}>{item}</a>)}
        </nav>
        <div className="topbar-actions">
          <div className="language-wrap">
            <button className="language-trigger" onClick={() => setLanguageOpen((open) => !open)} aria-expanded={languageOpen}>
              <span className="language-dot" /> {LANGUAGES[language].native} <ChevronDown size={15} />
            </button>
            {languageOpen && <div className="language-menu" role="menu">
              {Object.entries(LANGUAGES).map(([key, value]) => <button key={key} className={language === key ? 'selected' : ''} onClick={() => { setLanguage(key); setLanguageOpen(false) }} role="menuitem">
                <span>{value.native}</span><small>{value.label}</small>{language === key && <Check size={15} />}
              </button>)}
            </div>}
          </div>
          <button className="new-check-button" onClick={reset} disabled={analysisState === 'analyzing'}><RotateCcw size={15} /> <span>{copy.newCheck}</span></button>
        </div>
      </header>

      <main id="top">
        <section className="intro-section" id="check">
          <div className="intro-copy">
            <div className="eyebrow"><span className="eyebrow-leaf"><Sprout size={15} /></span> {copy.fieldNote}</div>
            <h1 className={`hero-title ${language === 'en' ? '' : 'localized'}`}>{ui.headlineA}<br /><em>{ui.headlineB}</em></h1>
            <p className="intro-description">{ui.intro}</p>
            <div className="trust-row"><span><ShieldCheck size={16} /> {ui.trustQuick}</span><span><Volume2 size={16} /> {ui.trustVoice}</span></div>
          </div>
          <div className="season-card">
            <div className="season-top"><span>{ui.fieldSnapshot}</span><CloudSun size={19} /></div>
            <p className="season-title">{ui.weather}<br /><strong>{ui.weatherStrong}</strong></p>
            <div className="season-line" />
            <div className="season-bottom"><span><SunMedium size={16} /> {ui.daytime}</span><span>{ui.rain}</span></div>
          </div>
        </section>

        <section className="workspace" aria-label="Leaf analysis workspace">
          <div className="workspace-heading">
             <div><span className="section-kicker">{ui.photoCheck}</span><h2>{ui.startLeaf}</h2></div>
             <span className="step-copy">{hasResult ? ui.resultReady : ui.takesMinute}</span>
          </div>
          <div className="workspace-grid">
             <div className={`upload-panel ${isReady ? 'has-image' : ''}`}>
               <input ref={fileInputRef} className="hidden-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => handleFile(event.target.files?.[0])} />
               <input ref={cameraInputRef} className="hidden-input" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={(event) => handleFile(event.target.files?.[0])} />
               {isReady ? <div className="preview-state">
                 <div className="preview-image-wrap"><img src={imageUrl} alt="Selected crop leaf" /><div className="preview-badge"><Check size={14} /> {selectedImage ? copy.selected : copy.demoTag}</div></div>
                 <div className="preview-meta"><div><strong>{selectedImage?.name || 'tomato-late-blight.jpg'}</strong><span>{selectedImage ? `${(selectedImage.size / 1024 / 1024).toFixed(1)} MB · Image ready` : 'PlantVillage reference · Image ready'}</span></div><div className="preview-actions"><button className="text-button compact" onClick={() => fileInputRef.current?.click()} disabled={analysisState === 'analyzing'}><RotateCcw size={14} /> {ui.replace}</button><button className="icon-button" onClick={reset} disabled={analysisState === 'analyzing'} aria-label={copy.clear} title={copy.clear}><X size={17} /></button></div></div>
               </div> : <div className="empty-upload">
                <div className="upload-orbit"><div className="upload-icon"><Upload size={22} /></div><span className="orbit orbit-one" /><span className="orbit orbit-two" /></div>
                <h3>{copy.ready}</h3><p>{copy.readyCopy}</p>
                 <div className="upload-actions"><button className="primary-button" onClick={() => fileInputRef.current?.click()}><FileImage size={17} /> {copy.choose}</button><button className="secondary-button" onClick={() => cameraInputRef.current?.click()}><Camera size={17} /> {ui.camera}</button><button className="text-button" onClick={useDemo}><Leaf size={16} /> {copy.demo}</button></div>
                 <span className="image-hint">{copy.imageHint}</span>
                 <span className="privacy-note"><ShieldCheck size={13} /> {ui.privacy}</span>
               </div>}
            </div>
            <aside className="photo-guide">
               <div className="guide-label"><Camera size={16} /> {ui.photoGuide}</div>
               <h3>{ui.photoTitleA}<br />{ui.photoTitleB}</h3>
              <div className="guide-image"><img src="/assets/tomato-late-blight.jpg" alt="Tomato leaf example" /><div className="guide-crosshair crosshair-one" /><div className="guide-crosshair crosshair-two" /><span>{copy.photoTip}</span></div>
               <ul><li><Check size={15} /> {ui.oneLeaf}</li><li><Check size={15} /> {ui.naturalLight}</li><li><Check size={15} /> {ui.noShadow}</li></ul>
            </aside>
          </div>
          <div className="analyze-row"><div className="file-status">{isReady ? <><span className="status-dot" /> {selectedImage ? ui.photoReady : ui.demoReady}</> : <><span className="status-dot muted" /> {ui.waiting}</>}</div><button className="analyze-button" onClick={analyze} disabled={!isReady || analysisState === 'analyzing'}>{analysisState === 'analyzing' ? <><LoaderCircle className="spin" size={17} /> {copy.analyzing}</> : <>{analysisState === 'error' && isReady ? ui.retry : copy.analyze} <ArrowUpRight size={17} /></>}</button></div>
          {analysisState === 'analyzing' && <div className="analysis-progress"><div className="progress-head"><span>{copy.analyzing}</span><span>01 / 03</span></div><div className="progress-track"><span /></div><p>{copy.analyzingCopy}</p></div>}
          {analysisError && <div className="analysis-error" role="alert"><CircleAlert size={16} /> {ui[analysisError] || analysisError}</div>}
        </section>

        {hasResult && <section className="results-section" aria-live="polite">
           <div className="results-heading"><div><span className="section-kicker">{ui.reportLabel}</span><h2>{ui.reportTitle}</h2></div><div className="demo-note"><ShieldCheck size={15} /> {report.modelNote}</div></div>
          <div className="report-grid">
             <div className="diagnosis-card"><div className="report-image"><img src={imageUrl} alt="Analyzed crop leaf" /><span className={`confidence-badge ${report.uncertain ? 'uncertain' : ''}`}>{report.uncertain ? <CircleAlert size={14} /> : <Check size={14} />} {report.confidence}</span></div><div className="diagnosis-body"><span className="crop-label">{report.crop.toUpperCase()} / {ui.modelPrediction}</span><h3>{report.disease}</h3><p>{report.summary}</p><div className="severity-row"><span className="severity-label">{report.severity}</span><div className="severity-bars"><i className="on" /><i className={report.healthy ? '' : 'on'} /><i className={!report.healthy && !report.uncertain ? 'on' : ''} /></div></div>{report.alternatives?.length > 0 && <div className="alternatives"><span>{report.alternativesTitle}</span>{report.alternatives.map((match) => <div key={match.name}><small>{match.name}</small><strong>{match.confidence}%</strong></div>)}</div>}</div></div>
            <div className="report-details"><div className="detail-block"><div className="detail-heading"><span className="detail-number">01</span><h3>{report.symptomTitle}</h3></div><ul className="symptoms-list">{report.symptoms.map((symptom) => <li key={symptom}><span className="check-circle"><Check size={13} /></span>{symptom}</li>)}</ul></div><div className="detail-block treatment-block"><div className="detail-heading"><span className="detail-number">02</span><h3>{copy.treatmentTitle}</h3></div><ol className="treatment-list">{report.treatment.map((item) => <li key={item}>{item}</li>)}</ol></div></div>
          </div>
           <div className="report-lower"><div className="tips-panel"><div className="detail-heading"><span className="detail-number">03</span><h3>{copy.tipsTitle}</h3></div><div className="tips-grid">{report.tips.map((tip, index) => <div className="tip-item" key={tip}><span>0{index + 1}</span><p>{tip}</p></div>)}</div></div><div className="voice-panel"><div className="voice-orb"><Waves size={20} /></div><div className="voice-copy"><span className="section-kicker">{copy.voiceTitle}</span><p>{copy.voiceCopy}</p></div><div className="voice-controls"><button className="voice-main" onClick={speak} aria-label={speechState === 'speaking' ? copy.pause : speechState === 'paused' ? ui.resume : copy.listen} title={speechState === 'speaking' ? copy.pause : speechState === 'paused' ? ui.resume : copy.listen}>{speechState === 'speaking' ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</button><button className="voice-stop" onClick={stopSpeaking} aria-label={copy.stop} title={copy.stop}><StopCircle size={17} /></button><button className="voice-stop" onClick={replay} aria-label={ui.replay} title={ui.replay}><RotateCcw size={16} /></button></div>{speechState === 'unsupported' && <span className="voice-error">{ui.unsupportedVoice}</span>}</div></div>
           <section className="videos-section" aria-labelledby="video-guidance-title"><div className="videos-heading"><div><span className="section-kicker">{ui.videosLabel}</span><h3 id="video-guidance-title">{ui.videosTitle}</h3></div><p>{ui.videosCopy}</p></div><div className="video-grid">{videoGuidance.map((video, index) => <a className="video-card" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`} key={video.title} target="_blank" rel="noreferrer"><div className="video-thumb"><img src={imageUrl} alt={`${report.crop} leaf reference`} /><span className="video-play" aria-hidden="true"><Play size={17} fill="currentColor" /></span></div><div className="video-card-body"><span className="video-index">0{index + 1}</span><h4>{video.title}</h4><p>{video.description}</p><span className="video-link">{ui.watchClip} <ArrowUpRight size={15} /></span></div></a>)}</div><p className="video-disclaimer"><ShieldCheck size={14} /> {ui.externalVideo}</p></section>
           <button className="another-button" onClick={reset}><RotateCcw size={16} /> {copy.analyzeAnother}</button>
        </section>}

         <section className="field-notes" id="field-notes"><div className="field-notes-copy"><span className="section-kicker">{ui.fieldNotesLabel}</span><h2>{ui.fieldNotesTitleA}<br /><em>{ui.fieldNotesTitleB}</em></h2><p>{ui.fieldNotesCopy}</p></div><div className="note-lines"><div><span>01</span><p>{ui.noteOne}</p><ArrowUpRight size={18} /></div><div><span>02</span><p>{ui.noteTwo}</p><ArrowUpRight size={18} /></div><div><span>03</span><p>{ui.noteThree}</p><ArrowUpRight size={18} /></div></div></section>
      </main>
       <footer className="footer"><span><span className="footer-mark"><Leaf size={14} /></span> leafwise</span><span>{ui.footerTagline}</span><span>{ui.footerYear}</span></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)


