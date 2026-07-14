const CROPS = {
  Apple: { en: 'Apple', hi: 'सेब', kn: 'ಸೇಬು', te: 'ఆపిల్' },
  Blueberry: { en: 'Blueberry', hi: 'ब्लूबेरी', kn: 'ಬ್ಲೂಬೆರಿ', te: 'బ్లూబెర్రీ' },
  'Cherry (including sour)': { en: 'Cherry', hi: 'चेरी', kn: 'ಚೆರಿ', te: 'చెర్రీ' },
  'Corn (maize)': { en: 'Maize', hi: 'मक्का', kn: 'ಮೆಕ್ಕೆಜೋಳ', te: 'మొక్కజొన్న' },
  Grape: { en: 'Grape', hi: 'अंगूर', kn: 'ದ್ರಾಕ್ಷಿ', te: 'ద్రాక్ష' },
  Orange: { en: 'Orange', hi: 'संतरा', kn: 'ಕಿತ್ತಳೆ', te: 'నారింజ' },
  Peach: { en: 'Peach', hi: 'आड़ू', kn: 'ಪೀಚ್', te: 'పీచ్' },
  'Pepper bell': { en: 'Bell pepper', hi: 'शिमला मिर्च', kn: 'ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ', te: 'క్యాప్సికమ్' },
  Potato: { en: 'Potato', hi: 'आलू', kn: 'ಆಲೂಗಡ್ಡೆ', te: 'బంగాళాదుంప' },
  Raspberry: { en: 'Raspberry', hi: 'रास्पबेरी', kn: 'ರಾಸ್ಪ್‌ಬೆರಿ', te: 'రాస్ప్‌బెర్రీ' },
  Soybean: { en: 'Soybean', hi: 'सोयाबीन', kn: 'ಸೋಯಾಬೀನ್', te: 'సోయాబీన్' },
  Squash: { en: 'Squash', hi: 'स्क्वैश', kn: 'ಸ್ಕ್ವ್ಯಾಶ್', te: 'స్క్వాష్' },
  Strawberry: { en: 'Strawberry', hi: 'स्ट्रॉबेरी', kn: 'ಸ್ಟ್ರಾಬೆರಿ', te: 'స్ట్రాబెర్రీ' },
  Tomato: { en: 'Tomato', hi: 'टमाटर', kn: 'ಟೊಮೆಟೊ', te: 'టమాటా' },
}

const DISEASES = {
  healthy: { en: 'Healthy leaf', hi: 'स्वस्थ पत्ती', kn: 'ಆರೋಗ್ಯಕರ ಎಲೆ', te: 'ఆరోగ్యకరమైన ఆకు' },
  'Late blight': { en: 'Late blight', hi: 'पछेती झुलसा', kn: 'ತಡಕೊಳೆ ರೋಗ', te: 'లేట్ బ్లైట్' },
  'Early blight': { en: 'Early blight', hi: 'अगेती झुलसा', kn: 'ಮುಂಚಿನ ಕೊಳೆ ರೋಗ', te: 'ఎర్లీ బ్లైట్' },
  'Bacterial spot': { en: 'Bacterial spot', hi: 'जीवाणु धब्बा', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ', te: 'బ్యాక్టీరియా మచ్చ' },
  'Black rot': { en: 'Black rot', hi: 'काला सड़न', kn: 'ಕಪ್ಪು ಕೊಳೆ', te: 'నల్ల కుళ్లు' },
  'Apple scab': { en: 'Apple scab', hi: 'सेब स्कैब', kn: 'ಸೇಬು ಸ್ಕ್ಯಾಬ್', te: 'ఆపిల్ స్కాబ్' },
  'Cedar apple rust': { en: 'Cedar apple rust', hi: 'सीडर सेब रतुआ', kn: 'ಸೀಡರ್ ಸೇಬು ತುಕ್ಕು', te: 'సీడార్ ఆపిల్ రస్ట్' },
  'Powdery mildew': { en: 'Powdery mildew', hi: 'चूर्णी फफूंदी', kn: 'ಬೂದಿ ರೋಗ', te: 'బూడిద తెగులు' },
  'Cercospora leaf spot Gray leaf spot': { en: 'Gray leaf spot', hi: 'धूसर पत्ती धब्बा', kn: 'ಬೂದು ಎಲೆ ಚುಕ್ಕೆ', te: 'బూడిద ఆకు మచ్చ' },
  'Common rust': { en: 'Common rust', hi: 'सामान्य रतुआ', kn: 'ಸಾಮಾನ್ಯ ತುಕ್ಕು ರೋಗ', te: 'సాధారణ రస్ట్' },
  'Northern Leaf Blight': { en: 'Northern leaf blight', hi: 'उत्तरी पत्ती झुलसा', kn: 'ಉತ್ತರ ಎಲೆ ಕೊಳೆ', te: 'నార్తర్న్ లీఫ్ బ్లైట్' },
  'Esca (Black Measles)': { en: 'Esca (black measles)', hi: 'एस्का (ब्लैक मीजल्स)', kn: 'ಎಸ್ಕಾ (ಕಪ್ಪು ಮಚ್ಚೆ)', te: 'ఎస్కా (బ్లాక్ మీజిల్స్)' },
  'Leaf blight (Isariopsis Leaf Spot)': { en: 'Leaf blight', hi: 'पत्ती झुलसा', kn: 'ಎಲೆ ಕೊಳೆ ರೋಗ', te: 'ఆకు బ్లైట్' },
  'Haunglongbing (Citrus greening)': { en: 'Citrus greening', hi: 'सिट्रस ग्रीनिंग', kn: 'ಸಿಟ್ರಸ್ ಗ್ರೀನಿಂಗ್', te: 'సిట్రస్ గ్రీనింగ్' },
  'Leaf Mold': { en: 'Leaf mold', hi: 'पत्ती फफूंद', kn: 'ಎಲೆ ಶಿಲೀಂಧ್ರ', te: 'ఆకు బూజు' },
  'Septoria leaf spot': { en: 'Septoria leaf spot', hi: 'सेप्टोरिया पत्ती धब्बा', kn: 'ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ', te: 'సెప్టోరియా ఆకు మచ్చ' },
  'Spider mites Two-spotted spider mite': { en: 'Two-spotted spider mites', hi: 'दो-धब्बेदार मकड़ी घुन', kn: 'ಎರಡು ಚುಕ್ಕೆ ಜೇಡ ಹುಳು', te: 'రెండు మచ్చల సాలీడు పురుగు' },
  'Target Spot': { en: 'Target spot', hi: 'टारगेट स्पॉट', kn: 'ಟಾರ್ಗೆಟ್ ಚುಕ್ಕೆ', te: 'టార్గెట్ స్పాట్' },
  'Tomato Yellow Leaf Curl Virus': { en: 'Tomato yellow leaf curl virus', hi: 'टमाटर पीला पत्ती मोड़ विषाणु', kn: 'ಟೊಮೆಟೊ ಹಳದಿ ಎಲೆ ಮುದುರು ವೈರಸ್', te: 'టమాటా పసుపు ఆకు ముడత వైరస్' },
  'Tomato mosaic virus': { en: 'Tomato mosaic virus', hi: 'टमाटर मोज़ेक विषाणु', kn: 'ಟೊಮೆಟೊ ಮೊಸಾಯಿಕ್ ವೈರಸ್', te: 'టమాటా మొజాయిక్ వైరస్' },
  'Leaf scorch': { en: 'Leaf scorch', hi: 'पत्ती झुलसन', kn: 'ಎಲೆ ಸುಡುವಿಕೆ', te: 'ఆకు మాడు' },
}

const CONTENT = {
  en: {
    confidence: 'confidence', uncertain: 'Low-confidence result', likely: 'Possible model matches', unknownCrop: 'Crop not confirmed', review: 'Needs expert review', healthy: 'No common disease pattern was detected.',
    fungalSummary: 'The model found a pattern commonly associated with a fungal or fungus-like leaf disease.',
    bacterialSummary: 'The model found a pattern commonly associated with a bacterial leaf disease.',
    viralSummary: 'The model found a pattern commonly associated with a viral disease. Infected plants usually cannot be cured.',
    pestSummary: 'The model found a pattern commonly associated with mite feeding damage.',
    uncertainSummary: 'The model is not confident enough to give a reliable diagnosis. Retake the photo and confirm with a local agriculture expert.',
    symptomTitle: 'Signs to verify',
    fungalSymptoms: ['Expanding brown, black, or pale lesions', 'Yellowing around damaged tissue', 'Faster spread after wet or humid weather'],
    bacterialSymptoms: ['Small water-soaked or dark spots', 'Yellow halos around lesions', 'Spread after splashing rain or handling wet plants'],
    viralSymptoms: ['Mottled or mosaic leaf color', 'Curling, distortion, or stunted growth', 'Similar symptoms appearing on nearby plants'],
    pestSymptoms: ['Fine stippling or pale specks', 'Webbing or mites on the leaf underside', 'Drying or bronzing as damage increases'],
    healthySymptoms: ['Even leaf color', 'No expanding lesions', 'Normal growth and leaf shape'],
    fungalTreatment: ['Remove badly affected leaves and keep them outside the field; do not compost infected material.', 'Water at soil level in the morning and improve airflow so foliage dries quickly.', 'If spread continues, ask a local agriculture officer about a crop-approved fungicide and follow its label exactly.'],
    bacterialTreatment: ['Remove severely affected leaves with clean tools and avoid handling plants while wet.', 'Avoid overhead irrigation and disinfect tools between plants.', 'Ask a local agriculture officer whether a locally approved copper-based treatment is suitable for this crop.'],
    viralTreatment: ['Remove and isolate strongly affected plants to reduce spread; do not compost them.', 'Control whiteflies, aphids, or other vectors using locally recommended integrated pest management.', 'Use certified disease-free seed or seedlings; there is no pesticide that cures a virus-infected plant.'],
    pestTreatment: ['Check the underside of several leaves to confirm live mites or webbing.', 'Remove heavily damaged leaves and reduce dust and water stress around plants.', 'Use a locally approved miticide or insecticidal soap only after expert confirmation and follow the label.'],
    healthyTreatment: ['No disease treatment is recommended from this image.', 'Continue balanced watering and inspect new growth every few days.', 'Retake a photo if spots, curling, or yellowing begin to spread.'],
    uncertainTreatment: ['Retake the photo in natural light with one leaf filling most of the frame.', 'Check both sides of the leaf and photograph more than one affected plant.', 'Ask a local agriculture officer to confirm the cause before applying any pesticide.'],
    tips: ['Check leaves after rain or irrigation.', 'Clean tools between plants.', 'Record a new photo after three days to track change.'],
    modelNote: 'On-device PlantVillage model · confirm treatment with a local expert', alternatives: 'Other model matches', moderate: 'Moderate risk', high: 'High risk', low: 'Low risk',
  },
  hi: {
    confidence: 'भरोसा', uncertain: 'कम भरोसे वाला परिणाम', likely: 'मॉडल के संभावित अनुमान', unknownCrop: 'फसल की पुष्टि नहीं हुई', review: 'विशेषज्ञ की जांच जरूरी', healthy: 'किसी सामान्य रोग का स्पष्ट पैटर्न नहीं मिला।', fungalSummary: 'मॉडल को फफूंद या फफूंद जैसे पत्ती रोग से मिलता पैटर्न मिला है।', bacterialSummary: 'मॉडल को जीवाणु पत्ती रोग से मिलता पैटर्न मिला है।', viralSummary: 'मॉडल को विषाणु रोग से मिलता पैटर्न मिला है। संक्रमित पौधे सामान्यतः ठीक नहीं किए जा सकते।', pestSummary: 'मॉडल को घुन से होने वाली क्षति जैसा पैटर्न मिला है।', uncertainSummary: 'विश्वसनीय पहचान के लिए मॉडल का भरोसा कम है। नई तस्वीर लें और स्थानीय कृषि विशेषज्ञ से पुष्टि करें।', symptomTitle: 'इन संकेतों की जांच करें', fungalSymptoms: ['बढ़ते भूरे, काले या फीके घाव', 'क्षतिग्रस्त भाग के आसपास पीलापन', 'गीले या नम मौसम के बाद तेज फैलाव'], bacterialSymptoms: ['छोटे पानी जैसे या गहरे धब्बे', 'धब्बों के आसपास पीला घेरा', 'बारिश की छींटों या गीले पौधों को छूने से फैलाव'], viralSymptoms: ['चितकबरा या मोज़ेक रंग', 'पत्तियों का मुड़ना या पौधे का छोटा रहना', 'पास के पौधों पर समान लक्षण'], pestSymptoms: ['बारीक फीके बिंदु', 'पत्ती के नीचे जाला या घुन', 'क्षति बढ़ने पर पत्ती सूखना'], healthySymptoms: ['समान हरा रंग', 'फैलते घाव नहीं', 'सामान्य वृद्धि और आकार'], fungalTreatment: ['बहुत प्रभावित पत्तियां हटाकर खेत से बाहर रखें; संक्रमित भाग की खाद न बनाएं।', 'सुबह मिट्टी के पास पानी दें और हवा का आवागमन बढ़ाएं।', 'रोग बढ़े तो स्थानीय कृषि अधिकारी से फसल के लिए स्वीकृत फफूंदनाशक पूछें और लेबल का पालन करें।'], bacterialTreatment: ['साफ औजार से बहुत प्रभावित पत्तियां हटाएं और गीले पौधों को न छुएं।', 'ऊपर से सिंचाई न करें और औजारों को हर पौधे के बाद साफ करें।', 'स्थानीय कृषि अधिकारी से पूछें कि स्वीकृत तांबा-आधारित उपचार उचित है या नहीं।'], viralTreatment: ['बहुत प्रभावित पौधे हटाकर अलग करें; उनकी खाद न बनाएं।', 'स्थानीय एकीकृत कीट प्रबंधन से सफेद मक्खी और माहू जैसे वाहकों को नियंत्रित करें।', 'प्रमाणित रोग-मुक्त बीज लगाएं; कोई कीटनाशक विषाणु-संक्रमित पौधे को ठीक नहीं करता।'], pestTreatment: ['कई पत्तियों के नीचे जीवित घुन या जाला देखकर पुष्टि करें।', 'बहुत खराब पत्तियां हटाएं और पौधे पर धूल व पानी का तनाव कम करें।', 'विशेषज्ञ की पुष्टि के बाद ही स्वीकृत माइटिसाइड या कीटनाशक साबुन का लेबल अनुसार उपयोग करें।'], healthyTreatment: ['इस तस्वीर के आधार पर रोग उपचार की जरूरत नहीं है।', 'संतुलित सिंचाई रखें और नई बढ़त को नियमित देखें।', 'धब्बे, मुड़ना या पीलापन बढ़े तो नई तस्वीर लें।'], uncertainTreatment: ['प्राकृतिक रोशनी में एक पत्ती से फ्रेम भरकर नई तस्वीर लें।', 'पत्ती के दोनों तरफ देखें और एक से अधिक प्रभावित पौधों की तस्वीर लें।', 'कीटनाशक लगाने से पहले स्थानीय कृषि अधिकारी से कारण की पुष्टि करें।'], tips: ['बारिश या सिंचाई के बाद पत्तियां देखें।', 'हर पौधे के बाद औजार साफ करें।', 'बदलाव देखने के लिए तीन दिन बाद नई तस्वीर लें।'], modelNote: 'डिवाइस पर PlantVillage मॉडल · उपचार की स्थानीय विशेषज्ञ से पुष्टि करें', alternatives: 'मॉडल के अन्य अनुमान', moderate: 'मध्यम जोखिम', high: 'उच्च जोखिम', low: 'कम जोखिम',
  },
  kn: {
    confidence: 'ವಿಶ್ವಾಸ', uncertain: 'ಕಡಿಮೆ ವಿಶ್ವಾಸದ ಫಲಿತಾಂಶ', likely: 'ಮಾದರಿಯ ಸಂಭವನೀಯ ಊಹೆಗಳು', unknownCrop: 'ಬೆಳೆ ದೃಢಪಟ್ಟಿಲ್ಲ', review: 'ತಜ್ಞರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ', healthy: 'ಸಾಮಾನ್ಯ ರೋಗದ ಸ್ಪಷ್ಟ ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ.', fungalSummary: 'ಮಾದರಿಯು ಶಿಲೀಂಧ್ರ ಅಥವಾ ಶಿಲೀಂಧ್ರದಂತಹ ಎಲೆ ರೋಗಕ್ಕೆ ಹೊಂದುವ ಮಾದರಿಯನ್ನು ಕಂಡಿದೆ.', bacterialSummary: 'ಮಾದರಿಯು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎಲೆ ರೋಗಕ್ಕೆ ಹೊಂದುವ ಮಾದರಿಯನ್ನು ಕಂಡಿದೆ.', viralSummary: 'ಮಾದರಿಯು ವೈರಸ್ ರೋಗಕ್ಕೆ ಹೊಂದುವ ಮಾದರಿಯನ್ನು ಕಂಡಿದೆ. ಸೋಂಕಿತ ಸಸಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಗುಣಪಡಿಸಲಾಗದು.', pestSummary: 'ಮಾದರಿಯು ಜೇಡ ಹುಳುವಿನ ಹಾನಿಗೆ ಹೊಂದುವ ಮಾದರಿಯನ್ನು ಕಂಡಿದೆ.', uncertainSummary: 'ವಿಶ್ವಾಸಾರ್ಹ ಗುರುತಿಗೆ ಮಾದರಿಯ ವಿಶ್ವಾಸ ಕಡಿಮೆ. ಹೊಸ ಚಿತ್ರ ತೆಗೆದು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರಿಂದ ದೃಢಪಡಿಸಿ.', symptomTitle: 'ಈ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ', fungalSymptoms: ['ಹರಡುವ ಕಂದು, ಕಪ್ಪು ಅಥವಾ ಬಿಳಿ ಗಾಯಗಳು', 'ಹಾನಿಯಾದ ಭಾಗದ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣ', 'ತೇವದ ವಾತಾವರಣದ ನಂತರ ವೇಗದ ಹರಡುವಿಕೆ'], bacterialSymptoms: ['ಸಣ್ಣ ನೀರಿನಂಥ ಅಥವಾ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು', 'ಚುಕ್ಕೆಗಳ ಸುತ್ತ ಹಳದಿ ವಲಯ', 'ಮಳೆ ಸಿಂಚನ ಅಥವಾ ಒದ್ದೆ ಸಸಿ ಮುಟ್ಟಿದಾಗ ಹರಡುವಿಕೆ'], viralSymptoms: ['ಮಚ್ಚೆ ಅಥವಾ ಮೊಸಾಯಿಕ್ ಬಣ್ಣ', 'ಎಲೆ ಮುದುರುವುದು ಅಥವಾ ಕುಂಠಿತ ಬೆಳವಣಿಗೆ', 'ಹತ್ತಿರದ ಸಸಿಗಳಲ್ಲೂ ಅದೇ ಲಕ್ಷಣ'], pestSymptoms: ['ಸಣ್ಣ ಬಿಳಿ ಚುಕ್ಕೆಗಳು', 'ಎಲೆಯ ಕೆಳಗೆ ಜಾಲ ಅಥವಾ ಹುಳು', 'ಹಾನಿ ಹೆಚ್ಚಾದಂತೆ ಒಣಗುವುದು'], healthySymptoms: ['ಸಮಾನ ಎಲೆ ಬಣ್ಣ', 'ಹರಡುವ ಗಾಯಗಳಿಲ್ಲ', 'ಸಾಮಾನ್ಯ ಬೆಳವಣಿಗೆ ಮತ್ತು ಆಕಾರ'], fungalTreatment: ['ತೀವ್ರವಾಗಿ ಹಾನಿಯಾದ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಹೊಲದ ಹೊರಗೆ ಇಡಿ; ಕಾಂಪೋಸ್ಟ್ ಮಾಡಬೇಡಿ.', 'ಬೆಳಿಗ್ಗೆ ಮಣ್ಣಿನ ಬಳಿ ನೀರು ಹಾಕಿ ಮತ್ತು ಎಲೆ ಬೇಗ ಒಣಗುವಂತೆ ಗಾಳಿಯ ಹರಿವು ಹೆಚ್ಚಿಸಿ.', 'ರೋಗ ಹರಡಿದರೆ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ಅನುಮೋದಿತ ಶಿಲೀಂಧ್ರನಾಶಕ ಕೇಳಿ, ಲೇಬಲ್ ಅನುಸರಿಸಿ.'], bacterialTreatment: ['ಸ್ವಚ್ಛ ಉಪಕರಣದಿಂದ ಹಾನಿಯಾದ ಎಲೆ ತೆಗೆದು ಒದ್ದೆ ಸಸಿ ಮುಟ್ಟಬೇಡಿ.', 'ಮೇಲಿನಿಂದ ನೀರು ಹಾಕಬೇಡಿ ಮತ್ತು ಪ್ರತಿ ಸಸಿಯ ನಂತರ ಉಪಕರಣ ಸ್ವಚ್ಛಗೊಳಿಸಿ.', 'ಅನುಮೋದಿತ ತಾಮ್ರ ಆಧಾರಿತ ಚಿಕಿತ್ಸೆ ಸೂಕ್ತವೇ ಎಂದು ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಕೇಳಿ.'], viralTreatment: ['ತೀವ್ರ ಸೋಂಕಿತ ಸಸಿಯನ್ನು ತೆಗೆದು ಪ್ರತ್ಯೇಕಿಸಿ; ಕಾಂಪೋಸ್ಟ್ ಮಾಡಬೇಡಿ.', 'ಬಿಳಿನೊಣ ಮತ್ತು ಗಿಡಹೇನುಗಳನ್ನು ಸ್ಥಳೀಯ ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆಯಿಂದ ನಿಯಂತ್ರಿಸಿ.', 'ರೋಗಮುಕ್ತ ಬೀಜ ಬಳಸಿ; ವೈರಸ್ ಸೋಂಕಿತ ಸಸಿಯನ್ನು ಯಾವುದೇ ಕೀಟನಾಶಕ ಗುಣಪಡಿಸುವುದಿಲ್ಲ.'], pestTreatment: ['ಹಲವು ಎಲೆಗಳ ಕೆಳಗೆ ಜೀವಂತ ಹುಳು ಅಥವಾ ಜಾಲವಿದೆಯೇ ನೋಡಿ.', 'ಹೆಚ್ಚು ಹಾನಿಯಾದ ಎಲೆ ತೆಗೆದು ಧೂಳು ಮತ್ತು ನೀರಿನ ಒತ್ತಡ ಕಡಿಮೆ ಮಾಡಿ.', 'ತಜ್ಞರ ದೃಢೀಕರಣದ ನಂತರ ಮಾತ್ರ ಅನುಮೋದಿತ ಮಿಟಿಸೈಡ್ ಅಥವಾ ಕೀಟನಾಶಕ ಸಾಬೂನು ಬಳಸಿ.'], healthyTreatment: ['ಈ ಚಿತ್ರದ ಆಧಾರದಲ್ಲಿ ರೋಗ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ.', 'ಸಮತೋಲಿತ ನೀರು ಹಾಕಿ ಹೊಸ ಬೆಳವಣಿಗೆ ಪರಿಶೀಲಿಸಿ.', 'ಚುಕ್ಕೆ, ಮುದುರು ಅಥವಾ ಹಳದಿ ಬಣ್ಣ ಹರಡಿದರೆ ಹೊಸ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.'], uncertainTreatment: ['ನೈಸರ್ಗಿಕ ಬೆಳಕಿನಲ್ಲಿ ಒಂದು ಎಲೆ ಫ್ರೇಮ್ ತುಂಬುವಂತೆ ಹೊಸ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.', 'ಎಲೆಯ ಎರಡೂ ಬದಿ ನೋಡಿ ಹಲವು ಸಸಿಗಳ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.', 'ಕೀಟನಾಶಕ ಬಳಸುವ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ದೃಢಪಡಿಸಿ.'], tips: ['ಮಳೆ ಅಥವಾ ನೀರಾವರಿ ನಂತರ ಎಲೆ ಪರಿಶೀಲಿಸಿ.', 'ಪ್ರತಿ ಸಸಿಯ ನಂತರ ಉಪಕರಣ ಸ್ವಚ್ಛಗೊಳಿಸಿ.', 'ಬದಲಾವಣೆ ನೋಡಲು ಮೂರು ದಿನದ ನಂತರ ಹೊಸ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.'], modelNote: 'ಸಾಧನದಲ್ಲೇ PlantVillage ಮಾದರಿ · ಚಿಕಿತ್ಸೆಯನ್ನು ಸ್ಥಳೀಯ ತಜ್ಞರಿಂದ ದೃಢಪಡಿಸಿ', alternatives: 'ಮಾದರಿಯ ಇತರ ಊಹೆಗಳು', moderate: 'ಮಧ್ಯಮ ಅಪಾಯ', high: 'ಹೆಚ್ಚಿನ ಅಪಾಯ', low: 'ಕಡಿಮೆ ಅಪಾಯ',
  },
  te: {
    confidence: 'నమ్మకం', uncertain: 'తక్కువ నమ్మకం ఫలితం', likely: 'మోడల్ సాధ్యమైన అంచనాలు', unknownCrop: 'పంట నిర్ధారణ కాలేదు', review: 'నిపుణుల పరిశీలన అవసరం', healthy: 'సాధారణ వ్యాధి యొక్క స్పష్టమైన నమూనా కనిపించలేదు.', fungalSummary: 'మోడల్ శిలీంధ్ర లేదా శిలీంధ్రంలాంటి ఆకు వ్యాధికి సరిపోలే నమూనాను గుర్తించింది.', bacterialSummary: 'మోడల్ బ్యాక్టీరియా ఆకు వ్యాధికి సరిపోలే నమూనాను గుర్తించింది.', viralSummary: 'మోడల్ వైరస్ వ్యాధికి సరిపోలే నమూనాను గుర్తించింది. సోకిన మొక్క సాధారణంగా నయం కాదు.', pestSummary: 'మోడల్ సాలీడు పురుగు నష్టానికి సరిపోలే నమూనాను గుర్తించింది.', uncertainSummary: 'నమ్మదగిన గుర్తింపుకు మోడల్ నమ్మకం తక్కువగా ఉంది. కొత్త ఫోటో తీసి స్థానిక వ్యవసాయ నిపుణుడితో నిర్ధారించండి.', symptomTitle: 'ఈ లక్షణాలను తనిఖీ చేయండి', fungalSymptoms: ['విస్తరించే గోధుమ, నల్ల లేదా తెల్లటి గాయాలు', 'దెబ్బతిన్న భాగం చుట్టూ పసుపు రంగు', 'తడి వాతావరణం తర్వాత వేగంగా వ్యాప్తి'], bacterialSymptoms: ['చిన్న నీటి వంటి లేదా నల్లటి మచ్చలు', 'మచ్చల చుట్టూ పసుపు వలయం', 'వర్షపు చినుకులు లేదా తడి మొక్కలను తాకడం వల్ల వ్యాప్తి'], viralSymptoms: ['మచ్చలు లేదా మొజాయిక్ రంగు', 'ఆకు ముడుచుకోవడం లేదా ఎదుగుదల తగ్గడం', 'దగ్గర మొక్కలపై ఇలాంటి లక్షణాలు'], pestSymptoms: ['సన్నని తెల్లటి చుక్కలు', 'ఆకు కింద జాలం లేదా పురుగులు', 'నష్టం పెరిగితే ఎండిపోవడం'], healthySymptoms: ['సమానమైన ఆకు రంగు', 'విస్తరించే గాయాలు లేవు', 'సాధారణ ఎదుగుదల మరియు ఆకారం'], fungalTreatment: ['తీవ్రంగా దెబ్బతిన్న ఆకులను తీసి పొలం బయట ఉంచండి; కంపోస్ట్ చేయవద్దు.', 'ఉదయం మట్టి దగ్గర నీరు పోసి ఆకులు త్వరగా ఆరేలా గాలి ప్రసరణ పెంచండి.', 'వ్యాధి వ్యాపిస్తే స్థానిక వ్యవసాయ అధికారిని సంప్రదించి అనుమతించిన శిలీంధ్రనాశిని లేబల్ ప్రకారం వాడండి.'], bacterialTreatment: ['శుభ్రమైన పరికరంతో దెబ్బతిన్న ఆకులు తీసి తడి మొక్కలను తాకవద్దు.', 'పై నుంచి నీరు పోయవద్దు మరియు ప్రతి మొక్క తర్వాత పరికరాలను శుభ్రం చేయండి.', 'అనుమతించిన రాగి ఆధారిత చికిత్స సరైనదా అని స్థానిక వ్యవసాయ అధికారిని అడగండి.'], viralTreatment: ['తీవ్రంగా సోకిన మొక్కను తీసి వేరుగా ఉంచండి; కంపోస్ట్ చేయవద్దు.', 'తెల్లదోమలు, పేనుబంకలను స్థానిక సమగ్ర కీటక నియంత్రణతో అదుపు చేయండి.', 'వ్యాధిరహిత విత్తనం వాడండి; వైరస్ సోకిన మొక్కను ఏ పురుగుమందు నయం చేయదు.'], pestTreatment: ['అనేక ఆకుల కింద జీవ పురుగులు లేదా జాలం ఉందో చూడండి.', 'తీవ్రంగా దెబ్బతిన్న ఆకులు తీసి దుమ్ము మరియు నీటి ఒత్తిడి తగ్గించండి.', 'నిపుణుడి నిర్ధారణ తర్వాత మాత్రమే అనుమతించిన మిటిసైడ్ లేదా కీటకనాశక సబ్బు వాడండి.'], healthyTreatment: ['ఈ చిత్రం ఆధారంగా వ్యాధి చికిత్స అవసరం లేదు.', 'సమతుల్యంగా నీరు పోసి కొత్త పెరుగుదలను పరిశీలించండి.', 'మచ్చలు, ముడత లేదా పసుపు రంగు వ్యాపిస్తే కొత్త ఫోటో తీసుకోండి.'], uncertainTreatment: ['సహజ కాంతిలో ఒక ఆకు ఫ్రేమ్ నింపేలా కొత్త ఫోటో తీసుకోండి.', 'ఆకు రెండు వైపులా చూసి ఒకటి కంటే ఎక్కువ మొక్కల ఫోటోలు తీసుకోండి.', 'పురుగుమందు వాడే ముందు స్థానిక వ్యవసాయ అధికారితో కారణాన్ని నిర్ధారించండి.'], tips: ['వర్షం లేదా నీటిపారుదల తర్వాత ఆకులు చూడండి.', 'ప్రతి మొక్క తర్వాత పరికరాలను శుభ్రం చేయండి.', 'మార్పు చూడటానికి మూడు రోజుల తర్వాత కొత్త ఫోటో తీసుకోండి.'], modelNote: 'పరికరంలోనే PlantVillage మోడల్ · చికిత్సను స్థానిక నిపుణుడితో నిర్ధారించండి', alternatives: 'మోడల్ ఇతర అంచనాలు', moderate: 'మధ్యస్థ ప్రమాదం', high: 'అధిక ప్రమాదం', low: 'తక్కువ ప్రమాదం',
  },
}

function normalizeLabel(label) {
  const [cropPart, diseasePart] = label.split('___')
  return {
    crop: cropPart.replaceAll('_', ' '),
    disease: diseasePart.replaceAll('_', ' ').replace(/\s+/g, ' ').trim(),
  }
}

function categoryFor(disease) {
  if (disease.toLowerCase() === 'healthy') return 'healthy'
  if (/virus/i.test(disease)) return 'viral'
  if (/bacterial/i.test(disease)) return 'bacterial'
  if (/mite/i.test(disease)) return 'pest'
  return 'fungal'
}

function diseaseName(disease, language) {
  return DISEASES[disease]?.[language] || disease
}

function cropName(crop, language) {
  return CROPS[crop]?.[language] || crop
}

function localizedMatch(match, language) {
  const normalized = normalizeLabel(match.label)
  return {
    name: `${cropName(normalized.crop, language)} · ${diseaseName(normalized.disease, language)}`,
    confidence: Math.round(match.confidence * 100),
  }
}

export function buildDiseaseReport(prediction, language) {
  const text = CONTENT[language] || CONTENT.en
  const normalized = normalizeLabel(prediction.label)
  const category = categoryFor(normalized.disease)
  const confidence = Math.round(prediction.confidence * 100)
  const uncertain = prediction.uncertain
  const highRisk = /Late blight|virus|Haunglongbing/i.test(normalized.disease)
  const severity = uncertain ? text.review : category === 'healthy' ? text.low : highRisk ? text.high : text.moderate

  return {
    crop: uncertain ? text.unknownCrop : cropName(normalized.crop, language),
    disease: uncertain ? text.uncertain : diseaseName(normalized.disease, language),
    summary: uncertain
      ? text.uncertainSummary
      : category === 'healthy'
        ? text.healthy
        : text[`${category}Summary`],
    confidence: `${confidence}% ${text.confidence}`,
    severity,
    symptomTitle: text.symptomTitle,
    symptoms: uncertain ? text.uncertainTreatment : text[`${category}Symptoms`],
    treatment: text[`${uncertain ? 'uncertain' : category}Treatment`],
    tips: text.tips,
    modelNote: text.modelNote,
    alternativesTitle: uncertain ? text.likely : text.alternatives,
    alternatives: [localizedMatch(prediction, language), ...prediction.alternatives.slice(0, 2).map((match) => localizedMatch(match, language))],
    uncertain,
    healthy: category === 'healthy',
  }
}


