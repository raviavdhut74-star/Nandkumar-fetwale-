// Nandkumar Fetewale - script.js
let currentLang = 'mr';
let currentCategory = 'all';

// १. ३२ फेट्यांचा डीफॉल्ट डेटा (products.json लोड न झाल्यास हा डेटा थेट काम करेल)
const defaultProducts = [
  {
    "id": 1,
    "name": "शाही लाल वेलव्हेट फेटा (Royal Red Velvet Feta)",
    "category": "नवरदेव फेटा",
    "description": "प्रिमियम रेड वेलव्हेट कापड, सोनेरी जरी बॉर्डर, पांढरा तुरा आणि स्टोन कलगी ब्रोचसह नवरदेवासाठी खास शाही लूक.",
    "price": 0,
    "image": "images/navardev-surya-pankha.jpg"
  },
  {
    "id": 2,
    "name": "रजवाडी मरून व क्रीम फेटा (Rajwadi Maroon & Cream Feta)",
    "category": "नवरदेव फेटा",
    "description": "वाईन मरून वेलव्हेट आणि ऑफ-व्हाईट कॉम्बिनेशन, गोल जरीचा पंखा, मोत्यांची माळ आणि डिझायनर कलगी ब्रोच.",
    "price": 0,
    "image": "images/navardev-maroon-rajwadi.jpg"
  },
  {
    "id": 3,
    "name": "नवरदेव स्पेशल डिझायनर कलेक्शन (Groom Special Collection)",
    "category": "नवरदेव फेटा",
    "description": "सिल्व्हर, गोल्डन आणि स्काय-ब्लू शेड्समधील नवरदेवासाठी हाताने तयार केलेले खास डिझायनर फेटे.",
    "price": 0,
    "image": "images/navardev-collection-set.jpg"
  },
  {
    "id": 4,
    "name": "क्लासिक ऑफ-व्हाईट व रेड बॉर्डर फेटा (Classic Off-White & Red Border Feta)",
    "category": "नवरदेव फेटा",
    "description": "शेरवानीवर खुलून दिसणारा शांत ऑफ-व्हाईट रंग, लाल व सोनेरी सिक्विन बॉर्डर, मोर डिझाईन ब्रोच आणि पांढरा तुरा.",
    "price": 0,
    "image": "images/navardev-offwhite-red.jpg"
  },
  {
    "id": 5,
    "name": "रॉयल सिल्व्हर ब्रोकेड फेटा (Royal Silver Brocade Feta)",
    "category": "नवरदेव फेटा",
    "description": "चकचकीत सिल्व्हर ब्रोकेड कापड, वाईन वेलव्हेट बॉर्डरवर जरीकाम, माणिक खडा कलगी आणि मोत्यांची सर.",
    "price": 0,
    "image": "images/navardev-silver-brocade.jpg"
  },
  {
    "id": 6,
    "name": "व्हाईट अँड राणी पिंक फेटा (White & Rani Pink Designer Feta)",
    "category": "नवरदेव फेटा",
    "description": "पांढऱ्या सिल्क ब्रोकेडवर राणी गुलाबी रंगाचा वेलव्हेट पंखा, सोनेरी लेस, पांढरा तुरा आणि आकर्षक ब्रोच.",
    "price": 0,
    "image": "images/navardev-rani-pink.jpg"
  },
  {
    "id": 7,
    "name": "हेवी रजवाडी मरून वेलव्हेट फेटा (Heavy Rajwadi Maroon Zari Feta)",
    "category": "नवरदेव फेटा",
    "description": "हेवी जरी वर्क, मरून वेलव्हेट, डबल लेयर मोत्यांची माळ आणि रुबाबदार पांढऱ्या तुऱ्यासह परिपूर्ण नवरदेव फेटा.",
    "price": 0,
    "image": "images/navardev-heavy-maroon.jpg"
  },
  {
    "id": 8,
    "name": "लाँग शेमला सिल्क फेटा (Long Shemla Silk Groom Feta)",
    "category": "नवरदेव फेटा",
    "description": "खांद्यावर रुबाबदारपणे सोडण्यासाठी लांब शेमला (पदर), क्रीम सिल्क फॅब्रिक, मरून बॉर्डर आणि शाही ब्रोच.",
    "price": 0,
    "image": "images/navardev-long-shemla.jpg"
  },
  {
    "id": 9,
    "name": "पारंपरिक कोयरी ब्रोच फेटा (Traditional Koyari Brooch Feta)",
    "category": "नवरदेव फेटा",
    "description": "पारंपरिक कोयरी (कैरी) आकाराचा डिझायनर ब्रोच, नक्षीदार वेलव्हेट लेस आणि व्हाईट-गोल्डन कॉम्बिनेशन.",
    "price": 0,
    "image": "images/navardev-koyari-brooch.jpg"
  },
  {
    "id": 10,
    "name": "क्रीम व रेड फेटा विथ मॅचिंग उपरणे (Cream & Red Feta with Matching Dupatta)",
    "category": "नवरदेव फेटा",
    "description": "प्रिमियम क्रीम फॅब्रिक, लाल व सोनेरी नक्षीदार बॉर्डर, शाही कलगी, तुरा आणि सोबत नवरदेवासाठी खास मॅचिंग उपरणे (दुपट्टा).",
    "price": 0,
    "image": "images/navardev-feta-with-dupatta.jpg"
  },
  {
    "id": 11,
    "name": "शाही रेड सिक्विन वेलव्हेट फेटा (Shahi Red Sequin Velvet Feta)",
    "category": "नवरदेव फेटा",
    "description": "लाल वेलव्हेटवर बारीक सिक्विन वर्क, सोनेरी मोत्यांचा ब्रोच, पांढरा तुरा आणि गोल पंख्यासह रुबाबदार नवरदेव फेटा.",
    "price": 0,
    "image": "images/navardev-red-sequin.jpg"
  },
  {
    "id": 12,
    "name": "रॉयल रेड फेटा विथ पिंक तुरा (Royal Red Feta with Pink Plume)",
    "category": "नवरदेव फेटा",
    "description": "लाल वेलव्हेट आणि पांढऱ्या कपड्याचे कॉम्बिनेशन, सोनेरी नक्षीकाम, मोत्यांची माळ आणि आकर्षक गुलाबी रंगाचा तुरा.",
    "price": 0,
    "image": "images/navardev-red-pink-plume.jpg"
  },
  {
    "id": 13,
    "name": "सूर्य पंखा रेड व गोल्डन फेटा (Surya Pankha Red & Gold Shahi Feta)",
    "category": "नवरदेव फेटा",
    "description": "सूर्यकिरणांप्रमाणे उठावदार सोनेरी पंखा, लाल वेलव्हेटवर जरीकाम, पांढरा तुरा आणि मध्यभागी रुबाबदार खड्यांची कलगी.",
    "price": 0,
    "image": "images/navardev-surya-pankha.jpg"
  },
  {
    "id": 14,
    "name": "राणी पिंक व व्हाईट वेलव्हेट फेटा (Rani Pink & White Velvet Feta)",
    "category": "नवरदेव फेटा",
    "description": "आकर्षक राणी गुलाबी वेलव्हेट, मोती बॉर्डर, चौकोनी खड्यांचा ब्रोच, पांढरा तुरा आणि शेरवानीला शोभून दिसणारा रॉयल लूक.",
    "price": 0,
    "image": "images/navardev-maroon-blue-plume.jpg"
  },
  {
    "id": 15,
    "name": "रॉयल जांभळा पैठणी सिल्क फेटा (Royal Purple Paithani Silk Feta)",
    "category": "नवरदेव फेटा",
    "description": "पारंपरिक जांभळा (Purple) रंग, पैठणी पद्धतीची सोनेरी जरी बॉर्डर, लाल खड्याचा कोयरी ब्रोच आणि पांढरा तुरा.",
    "price": 0,
    "image": "images/navardev-royal-purple.jpg"
  },
  {
    "id": 16,
    "name": "पर्ल व्हाईट व सिल्व्हर फेटा (Pearl White & Silver Elegant Feta)",
    "category": "नवरदेव फेटा",
    "description": "संपूर्ण पांढऱ्या व सिल्व्हर शेडमधील सोबर लूक, नाजूक लेस, मोत्यांची दुहेरी माळ आणि सिल्व्हर ब्रोचसह शांत व देखणा फेटा.",
    "price": 0,
    "image": "images/navardev-pearl-white.jpg"
  },
  {
    "id": 17,
    "name": "व्हाईट व मरून सिक्विन डिझायनर फेटा (White & Maroon Sequin Designer Feta)",
    "category": "नवरदेव फेटा",
    "description": "ऑफ-व्हाइट कपड्यावर मरून सिक्विन वेलव्हेट पट्टी, सोनेरी पंखा, कोयरी ब्रोच आणि मोत्यांची सर असलेला क्लासी फेटा.",
    "price": 0,
    "image": "images/navardev-white-maroon-sequin.jpg"
  },
  {
    "id": 18,
    "name": "पुढारी प्रिंटेड फेटा - तयार पंख्यासहित (पिस्ता ग्रीन)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "पिस्ता ग्रीन फुलांची प्रिंट, सोनेरी जरी बॉर्डर असलेला तयार पंखा, लग्न व स्वागतासाठी लोकप्रिय फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-ready-sample.jpg"
  },
  {
    "id": 19,
    "name": "पुढारी प्रिंटेड फेटा - डार्क रेड (Dark Red Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "गडद लाल रंगावर बारीक फुलांची डिझाईन, पाहुणे व वऱ्हाडी मंडळींच्या स्वागतासाठी पारंपरिक फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-dark-red.jpg"
  },
  {
    "id": 20,
    "name": "पुढारी प्रिंटेड फेटा - क्रीम / बदामी (Cream Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "शांत व देखणा क्रीम / बदामी रंग, नाजूक फ्लोरल प्रिंट, कोणत्याही कपड्यावर शोभून दिसणारा फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-cream.jpg"
  },
  {
    "id": 21,
    "name": "पुढारी प्रिंटेड फेटा - राणी पिंक (Rani Pink Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "उठावदार राणी गुलाबी रंग, सोनेरी फ्लोरल बुट्टी, लग्नकार्यात खास उठून दिसणारा फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-rani-pink.jpg"
  },
  {
    "id": 22,
    "name": "पुढारी प्रिंटेड फेटा - बेबी पिंक (Baby Pink Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "फिकट नाजूक गुलाबी रंग, आकर्षक प्रिंट, सत्कार आणि स्वागत समारंभासाठी उत्तम निवड.",
    "price": 0,
    "image": "images/pudhari-feta-baby-pink.jpg"
  },
  {
    "id": 23,
    "name": "पुढारी प्रिंटेड फेटा - लेमन येलो (Bright Yellow Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "चमकदार पिवळा रंग, शुभकार्यासाठी आणि हळदी समारंभासाठी अत्यंत लोकप्रिय फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-yellow.jpg"
  },
  {
    "id": 24,
    "name": "पुढारी प्रिंटेड फेटा - मस्टर्ड / केशरी पिवळा (Mustard Gold)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "गडद मस्टर्ड पिवळा रंग, पारंपरिक फ्लोरल नक्षी, मंगलकार्यासाठी आकर्षक लूक.",
    "price": 0,
    "image": "images/pudhari-feta-mustard.jpg"
  },
  {
    "id": 25,
    "name": "पुढारी प्रिंटेड फेटा - पीच / केशरी (Peach Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "ट्रेंडी पीच (फिकट केशरी) रंग, नाजूक डिझाईन, पाहुण्यांच्या आदरातिथ्यासाठी खास फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-peach.jpg"
  },
  {
    "id": 26,
    "name": "पुढारी प्रिंटेड फेटा - लॅव्हेंडर / जांभळट गुलाबी (Lavender Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "युनिक लॅव्हेंडर जांभळट शेड, फ्लोरल प्रिंट, आधुनिक व पारंपरिकतेचा सुरेख संगम.",
    "price": 0,
    "image": "images/pudhari-feta-light-purple.jpg"
  },
  {
    "id": 27,
    "name": "पुढारी प्रिंटेड फेटा - स्काय ब्लू (Sky Blue Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "आकर्षक आकाशी (स्काय ब्लू) रंग, ताजेतवाने लुक देणारी फ्लोरल प्रिंट.",
    "price": 0,
    "image": "images/pudhari-feta-sky-blue.jpg"
  },
  {
    "id": 28,
    "name": "पुढारी प्रिंटेड फेटा - टोमॅटो रेड (Tomato Red Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "उठावदार टोमॅटो रेड रंग, फ्लोरल बुट्टी, राजकीय सत्कार व विवाह सोहळ्यांसाठी उत्तम.",
    "price": 0,
    "image": "images/pudhari-feta-red.jpg"
  },
  {
    "id": 29,
    "name": "पुढारी प्रिंटेड फेटा - मिंट / सी ग्रीन (Mint Green Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "थंड व फ्रेश मिंट ग्रीन रंग, सुबक नक्षी, उन्हाळी व डे-वेडिंगसाठी परफेक्ट फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-mint-green.jpg"
  },
  {
    "id": 30,
    "name": "पुढारी प्रिंटेड फेटा - रोझ पिंक / मॅजेन्टा (Rose Pink Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "रोझ पिंक शेड, ठळक फ्लोरल प्रिंट, वऱ्हाडी फेट्यांमध्ये नेहमी मागणीत असणारा रंग.",
    "price": 0,
    "image": "images/pudhari-feta-rose-pink.jpg"
  },
  {
    "id": 31,
    "name": "पुढारी प्रिंटेड फेटा - व्हाईट / सिल्व्हर ग्रे (White Floral)",
    "category": "पुढारी / वऱ्हाडी फेटा",
    "description": "पांढऱ्या बेसवर रंगीबेरंगी बारीक फुले, प्रतिष्ठित व सोबर लुक देणारा फेटा.",
    "price": 0,
    "image": "images/pudhari-feta-white.jpg"
  }
];

let allProducts = defaultProducts;

// मराठी, हिंदी, इंग्रजी आणि तेलुगू (Telugu) संपूर्ण डिक्शनरी
const i18n = {
  mr: {
    shopTitle: "नंदकुमार फेटेवाले",
    tagline: "शाही व पारंपारिक फेटे आणि नवरदेव स्पेशल मेकअप",
    owner: "प्रो.प्रा. गायकवाड | 📍 आखाडा बाळापूर, ता. कळमनुरी, जि. हिंगोली",
    heroTitle: "लग्नसराई, सण-उत्सव आणि शुभकार्यासाठी फेटे उपलब्ध!",
    heroSub: "नवरदेवाचा स्पेशल मेकअप व फेटा प्रत्यक्ष जागेवर येऊन बांधून मिळेल.",
    heroBtn: "आमची उत्पादने पहा",
    productsTitle: "आमचे खास फेटे",
    filterAll: "सर्व फेटे (All)",
    filterGroom: "नवरदेव फेटा",
    filterGuest: "पुढारी / वऱ्हाडी फेटा",
    pkgMainTitle: "स्पेशल लग्न पॅकेजेस (Wedding Packages)",
    pkg1Title: "नवरदेव रॉयल पॅकेज",
    pkg1Desc: "शाही डिझायनर फेटा + मॅचिंग उपरणे + कलगी व तुरा + नवरदेव स्पेशल प्रोफेशनल मेकअप.",
    pkg2Title: "वऱ्हाडी / पुढारी पॅकेज",
    pkg2Desc: "लग्न किंवा सत्कार समारंभासाठी ५० ते ५००+ व्हीआयपी पुढारी फेटे लग्नाच्या जागेवर येऊन बांधून मिळतील.",
    pkg3Title: "नवरदेव मेकअप सर्विस",
    pkg3Desc: "हळद, लग्न आणि रिसेप्शनसाठी नवरदेवाचा एचडी (HD) व नॅचरल मेकअप प्रत्यक्ष मंडपात येऊन केला जाईल.",
    whyMainTitle: "आमची वैशिष्ट्ये (Why Choose Us?)",
    why1Title: "थेट मंडपात सेवा",
    why1Desc: "हिंगोली, नांदेड, परभणी व आसपासच्या परिसरात लग्नाच्या ठिकाणी वेळेवर येऊन फेटे बांधून मिळतील.",
    why2Title: "प्रिमियम व स्वच्छ कापड",
    why2Desc: "उच्च दर्जाचे वेलव्हेट, पैठणी सिल्क, ब्रोकेड कापड आणि आकर्षक पारंपरिक ब्रोच व तुऱ्यांचा वापर.",
    why3Title: "योग्य आणि परवडणारे दर",
    why3Desc: "किरकोळ आणि घाऊक ऑर्डरसाठी अत्यंत माफक दर व अनुभवी कारागिरांकडून जलद सेवा.",
    bookMainTitle: "झटपट बुकिंग / चौकशी करा",
    lblName: "तुमचे नाव (Your Name):",
    lblVillage: "गाव / ठिकाण (Village / City):",
    lblDate: "कार्यक्रमाची तारीख (Event Date):",
    lblService: "कशासाठी ऑर्डर करायची आहे?",
    opt1: "नवरदेव फेटा व मेकअप",
    opt2: "फक्त नवरदेव फेटा",
    opt3: "वऱ्हाडी / पुढारी फेटे (एकत्रित ऑर्डर)",
    opt4: "नवरदेव + वऱ्हाडी फेटे पूर्ण पॅकेज",
    lblQty: "अंदाजे किती फेटे हवे आहेत?",
    bookSubmitBtn: "WhatsApp वर बुकिंग पाठवा",
    contactTitle: "संपर्क केंद्र",
    address: '<i class="fas fa-map-marker-alt"></i> पत्ता: आखाडा बाळापूर, ता. कळमनुरी, जि. हिंगोली',
    phoneLabel: "संपर्क:",
    waBtn: "WhatsApp वर संपर्क करा",
    mapBtn: "Google Map वर पत्ता पहा",
    copy: "© २०२६ नंदकुमार फेटेवाले. सर्व हक्क राखीव.",
    orderBtn: "WhatsApp वर Order करा",
    contactPrice: "किंमतीसाठी संपर्क करा",
    waPriceLabel: "दर",
    waCatLabel: "प्रकार",
    waDescLabel: "माहिती",
    waPhotoLabel: "फोटो",
    waMsg: "नमस्कार नंदकुमार फेटेवाले,\nमला या फेट्याची ऑर्डर / चौकशी करायची आहे:\n\n",
    waFooter: "\nकृपया हा फेटा उपलब्ध आहे का आणि याची किंमत काय आहे ते सांगा."
  },
  hi: {
    shopTitle: "नंदकुमार फेंटेवाले",
    tagline: "शाही और पारंपरिक फेंटे तथा दूल्हा स्पेशल मेकअप",
    owner: "प्रो. गायकवाड़ | 📍 आखाडा बाळापूर, ता. कळमनुरी, जि. हिंगोली",
    heroTitle: "शादी-ब्याह, त्योहारों और शुभ अवसरों के लिए फेंटे उपलब्ध!",
    heroSub: "दूल्हे का स्पेशल मेकअप और फेंटा मौके पर आकर बांधकर मिलेगा।",
    heroBtn: "हमारे उत्पाद देखें",
    productsTitle: "हमारे खास फेंटे",
    filterAll: "सभी फेंटे (All)",
    filterGroom: "दूल्हा स्पेशल फेंटा",
    filterGuest: "बाराती / मेहमान फेंटा",
    pkgMainTitle: "स्पेशल शादी पैकेज (Wedding Packages)",
    pkg1Title: "दूल्हा रॉयल पैकेज",
    pkg1Desc: "शाही डिजाइनर फेंटा + मैचिंग दुपट्टा + कलगी और तुरा + दूल्हा स्पेशल प्रोफेशनल मेकअप।",
    pkg2Title: "बाराती / मेहमान पैकेज",
    pkg2Desc: "शादी या स्वागत समारोह के लिए ५० से ५००+ वीआईपी फेंटे शादी के मंडप पर आकर बांधे जाएंगे।",
    pkg3Title: "दूल्हा मेकअप सर्विस",
    pkg3Desc: "हल्दी, शादी और रिसेप्शन के लिए दूल्हे का एचडी (HD) और नेचुरल मेकअप मंडप पर आकर किया जाएगा।",
    whyMainTitle: "हमारी विशेषताएं (Why Choose Us?)",
    why1Title: "सीधे मंडप पर सेवा",
    why1Desc: "हिंगोली, नांदेड, परभणी और आसपास के इलाकों में शादी के स्थान पर समय पर आकर फेंटे बांधे जाते हैं।",
    why2Title: "प्रीमियम और स्वच्छ कपड़ा",
    why2Desc: "उच्च गुणवत्ता वाले वेलवेट, पैठणी सिल्क, ब्रोकेड कपड़े और आकर्षक पारंपरिक ब्रोच का उपयोग।",
    why3Title: "उचित और किफायती दाम",
    why3Desc: "रिटेल और थोक ऑर्डर के लिए बेहद किफायती दरें और अनुभवी कारीगरों द्वारा तेज़ सेवा।",
    bookMainTitle: "तुरंत बुकिंग / पूछताछ करें",
    lblName: "आपका नाम (Your Name):",
    lblVillage: "गांव / शहर (Village / City):",
    lblDate: "कार्यक्रम की तारीख (Event Date):",
    lblService: "किस सेवा के लिए ऑर्डर करना है?",
    opt1: "दूल्हा फेंटा और मेकअप",
    opt2: "केवल दूल्हा फेंटा",
    opt3: "बाराती / मेहमान फेंटे (Bulk Order)",
    opt4: "दूल्हा + बाराती फेंटे पूर्ण पैकेज",
    lblQty: "लगभग कितने फेंटे चाहिए?",
    bookSubmitBtn: "WhatsApp पर बुकिंग भेजें",
    contactTitle: "संपर्क केंद्र",
    address: '<i class="fas fa-map-marker-alt"></i> पता: आखाडा बाळापूर, ता. कळमनुरी, जि. हिंगोली',
    phoneLabel: "संपर्क:",
    waBtn: "WhatsApp पर संपर्क करें",
    mapBtn: "Google Map पर पता देखें",
    copy: "© २०२६ नंदकुमार फेंटेवाले। सर्वाधिकार सुरक्षित।",
    orderBtn: "WhatsApp पर Order करें",
    contactPrice: "कीमत के लिए संपर्क करें",
    waPriceLabel: "कीमत",
    waCatLabel: "प्रकार",
    waDescLabel: "विवरण",
    waPhotoLabel: "फोटो",
    waMsg: "नमस्ते नंदकुमार फेंटेवाले,\nमुझे इस फेंटे का ऑर्डर / पूछताछ करनी है:\n\n",
    waFooter: "\nकृपया बताएं क्या यह उपलब्ध है।"
  },
  en: {
    shopTitle: "Nandkumar Fetewale",
    tagline: "Royal & Traditional Turbans | Groom Special Makeup",
    owner: "Prop. Gaikwad | 📍 Akhada Balapur, Tal. Kalamnuri, Dist. Hingoli",
    heroTitle: "Turbans (Fetas) Available for Weddings & Special Occasions!",
    heroSub: "Special groom makeup and on-site turban tying service available.",
    heroBtn: "View Our Products",
    productsTitle: "Our Exclusive Fetas",
    filterAll: "All Turbans",
    filterGroom: "Groom Special Feta",
    filterGuest: "VIP / Guest Feta",
    pkgMainTitle: "Special Wedding Packages",
    pkg1Title: "Groom Royal Package",
    pkg1Desc: "Royal Designer Feta + Matching Dupatta + Kalgi & Plume + Professional Groom Makeup.",
    pkg2Title: "Guest / Barati Package",
    pkg2Desc: "On-site turban tying service for 50 to 500+ VIP guests at weddings and felicitations.",
    pkg3Title: "Groom Makeup Service",
    pkg3Desc: "HD & Natural Groom Makeup service directly at the wedding venue for Haldi, Wedding & Reception.",
    whyMainTitle: "Why Choose Us?",
    why1Title: "On-Venue Service",
    why1Desc: "Prompt on-site turban tying service across Hingoli, Nanded, Parbhani, and nearby areas.",
    why2Title: "Premium & Hygienic Fabric",
    why2Desc: "High-quality Velvet, Paithani Silk, Brocade fabrics with royal traditional brooches and plumes.",
    why3Title: "Affordable Pricing",
    why3Desc: "Reasonable rates for individual and bulk wedding orders with fast service by expert artists.",
    bookMainTitle: "Quick Booking / Inquiry",
    lblName: "Your Name:",
    lblVillage: "Village / City:",
    lblDate: "Event Date:",
    lblService: "Select Service Type:",
    opt1: "Groom Feta & Makeup",
    opt2: "Only Groom Feta",
    opt3: "VIP / Guest Fetas (Bulk Order)",
    opt4: "Full Wedding Package (Groom + Guests)",
    lblQty: "Approximate Number of Fetas:",
    bookSubmitBtn: "Send Booking on WhatsApp",
    contactTitle: "Contact Us",
    address: '<i class="fas fa-map-marker-alt"></i> Address: Akhada Balapur, Tal. Kalamnuri, Dist. Hingoli',
    phoneLabel: "Contact:",
    waBtn: "Contact on WhatsApp",
    mapBtn: "View on Google Maps",
    copy: "© 2026 Nandkumar Fetewale. All rights reserved.",
    orderBtn: "Order on WhatsApp",
    contactPrice: "Contact for Price",
    waPriceLabel: "Price",
    waCatLabel: "Category",
    waDescLabel: "Details",
    waPhotoLabel: "Photo",
    waMsg: "Hello Nandkumar Fetewale,\nI want to order / inquire about this turban:\n\n",
    waFooter: "\nPlease let me know if this is available."
  },
  te: {
    shopTitle: "నందకుమార్ ఫేటేవాలే",
    tagline: "రాచరిక & సంప్రదాయ ఫేటాలు మరియు పెళ్లికొడుకు స్పెషల్ మేకప్",
    owner: "ప్రొ. గాయక్వాడ్ | 📍 ఆఖాడా బాలాపూర్, తా. కలమ్నూరి, జి. హింగోలి",
    heroTitle: "వివాహాలు, పండుగలు మరియు శుభకార్యాల కోసం ఫేటాలు లభించును!",
    heroSub: "పెళ్లికొడుకు స్పెషల్ మేకప్ మరియు ఫేటా నేరుగా వేదిక వద్దకే వచ్చి కట్టబడును.",
    heroBtn: "మా ఉత్పత్తులను చూడండి",
    productsTitle: "మా ప్రత్యేక ఫేటాలు",
    filterAll: "అన్ని ఫేటాలు (All)",
    filterGroom: "పెళ్లికొడుకు ఫేటా",
    filterGuest: "అతిథుల / బంధువుల ఫేటా",
    pkgMainTitle: "స్పెషల్ వెడ్డింగ్ ప్యాకేజీలు",
    pkg1Title: "పెళ్లికొడుకు రాయల్ ప్యాకేజీ",
    pkg1Desc: "రాయల్ డిజైనర్ ఫేటా + మ్యాచింగ్ దుపట్టా + కల్గి & తురా + పెళ్లికొడుకు ప్రొఫెషనల్ మేకప్.",
    pkg2Title: "అతిథుల / బంధువుల ప్యాకేజీ",
    pkg2Desc: "వివాహాలు మరియు సన్మాన కార్యక్రమాల కోసం 50 నుండి 500+ VIP ఫేటాలు మండపం వద్దకు వచ్చి కట్టబడును.",
    pkg3Title: "పెళ్లికొడుకు మేకప్ సర్వీస్",
    pkg3Desc: "హల్దీ, పెళ్లి మరియు రిసెప్షన్ కోసం నేరుగా మండపం వద్దే HD & నేచురల్ మేకప్ చేయబడును.",
    whyMainTitle: "మా ప్రత్యేకతలు (Why Choose Us?)",
    why1Title: "నేరుగా వేదిక వద్దకే సేవ",
    why1Desc: "హింగోలి, నాందేడ్, పర్భని మరియు పరిసర ప్రాంతాలలో పెళ్లి మండపం వద్ద సమయానికి సేవ.",
    why2Title: "ప్రీమియం & శుభ్రమైన వస్త్రం",
    why2Desc: "అత్యుత్తమ వెల్వెట్, పైఠాణీ సిల్క్, బ్రోకేడ్ వస్త్రాలు మరియు ఆకర్షణీయమైన బ్రోచెస్.",
    why3Title: "సరసమైన ధరలు",
    why3Desc: "రిటైల్ మరియు బల్క్ ఆర్డర్ల కోసం తక్కువ ధరలు మరియు నిపుణులచే వేగవంతమైన సేవ.",
    bookMainTitle: "త్వరిత బుకింగ్ / విచారణ",
    lblName: "మీ పేరు (Your Name):",
    lblVillage: "గ్రామం / నగరం (Village / City):",
    lblDate: "కార్యక్రమం తేదీ (Event Date):",
    lblService: "దేనికోసం ఆర్డర్ చేయాలి?",
    opt1: "పెళ్లికొడుకు ఫేటా & మేకప్",
    opt2: "పెళ్లికొడుకు ఫేటా మాత్రమే",
    opt3: "అతిథుల ఫేటాలు (బల్క్ ఆర్డర్)",
    opt4: "పూర్తి వెడ్డింగ్ ప్యాకేజీ",
    lblQty: "సుమారుగా ఎన్ని ఫేటాలు కావాలి?",
    bookSubmitBtn: "WhatsApp లో బుకింగ్ పంపండి",
    contactTitle: "సంప్రదింపుల కేంద్రం",
    address: '<i class="fas fa-map-marker-alt"></i> చిరునామా: ఆఖాడా బాలాపూర్, తా. కలమ్నూరి, జి. హింగోలి',
    phoneLabel: "ఫోన్:",
    waBtn: "WhatsApp లో సంప్రదించండి",
    mapBtn: "Google Map లో చిరునామా చూడండి",
    copy: "© 2026 నందకుమార్ ఫేటేవాలే. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
    orderBtn: "WhatsApp లో ఆర్డర్ చేయండి",
    contactPrice: "ధర కోసం సంప్రదించండి",
    waPriceLabel: "ధర",
    waCatLabel: "రకం",
    waDescLabel: "వివరాలు",
    waPhotoLabel: "ఫోటో",
    waMsg: "నమస్కారం నందకుమార్ ఫేటేవాలే,\nనాకు ఈ ఫేటా ఆర్డర్ / విచారణ చేయాలి:\n\n",
    waFooter: "\nదయచేసి ఇది అందుబాటులో ఉందా తెలియజేయండి."
  }
};

const WA_NUMBER = "919766114461";

// तुमचा WhatsApp ग्रुप लिंक इथे टाका (उदा. "https://chat.whatsapp.com/XXXX"). रिकामी ठेवल्यास तो विभाग दिसणार नाही.
const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/IGsH04BKo0cJKjtEAlt9U3";

// ग्राहकांचे खरे अभिप्राय इथे जोडा. रिकामे असल्यास विभाग दिसणार नाही.
// उदा. { name: "राहुल पाटील", place: "कळमनुरी", text: "फेटा खूप सुंदर होता." }
const REVIEWS = [];

let searchText = "";
let userLoc = null; // ग्राहकाचे लोकेशन (Google Maps लिंक)

const i18nExtra = {
  mr: { locBtn: "📍 माझे लोकेशन जोडा", locDone: "✅ लोकेशन जोडले (ऑर्डरसोबत जाईल)", locFail: "लोकेशन मिळाले नाही. फोनचे Location चालू करून परवानगी द्या.", locLabel: "माझे लोकेशन", locHint: "ऑर्डर देण्याआधी लोकेशन जोडा, म्हणजे आम्हाला तुमच्या ठिकाणी पोहोचणे सोपे होईल.", searchPlaceholder: "फेटा शोधा (उदा. मरून, पिंक)", noResults: "कोणताही फेटा सापडला नाही", galleryTitle: "फोटो गॅलरी", reviewsTitle: "आमचे ग्राहक काय म्हणतात", groupTitle: "आमच्या WhatsApp ग्रुपमध्ये सामील व्हा", groupBtn: "ग्रुप जॉईन करा", mapTitle: "आमचा पत्ता (नकाशा)", installBtn: "अॅप इन्स्टॉल करा", tagNew: "नवीन", tagPopular: "लोकप्रिय" },
  hi: { locBtn: "📍 मेरी लोकेशन जोड़ें", locDone: "✅ लोकेशन जुड़ गई (ऑर्डर के साथ जाएगी)", locFail: "लोकेशन नहीं मिली। फोन की Location चालू करके अनुमति दें।", locLabel: "मेरी लोकेशन", locHint: "ऑर्डर से पहले लोकेशन जोड़ें, ताकि हमें आपके स्थान पर पहुंचना आसान हो।", searchPlaceholder: "फेंटा खोजें (जैसे मरून, पिंक)", noResults: "कोई फेंटा नहीं मिला", galleryTitle: "फोटो गैलरी", reviewsTitle: "हमारे ग्राहक क्या कहते हैं", groupTitle: "हमारे WhatsApp ग्रुप से जुड़ें", groupBtn: "ग्रुप जॉइन करें", mapTitle: "हमारा पता (नक्शा)", installBtn: "ऐप इंस्टॉल करें", tagNew: "नया", tagPopular: "लोकप्रिय" },
  en: { locBtn: "📍 Add my location", locDone: "✅ Location added (sent with your order)", locFail: "Could not get location. Turn on phone Location and allow permission.", locLabel: "My location", locHint: "Add your location before ordering so we can reach you easily.", searchPlaceholder: "Search turbans (e.g. maroon, pink)", noResults: "No turban found", galleryTitle: "Photo Gallery", reviewsTitle: "What Our Customers Say", groupTitle: "Join Our WhatsApp Group", groupBtn: "Join Group", mapTitle: "Our Location (Map)", installBtn: "Install App", tagNew: "New", tagPopular: "Popular" },
  te: { locBtn: "📍 నా లొకేషన్ జోడించండి", locDone: "✅ లొకేషన్ జోడించబడింది (ఆర్డర్‌తో వెళ్తుంది)", locFail: "లొకేషన్ దొరకలేదు. ఫోన్ Location ఆన్ చేసి అనుమతి ఇవ్వండి.", locLabel: "నా లొకేషన్", locHint: "ఆర్డర్ ఇచ్చే ముందు లొకేషన్ జోడించండి, మేము సులభంగా చేరుకోగలము.", searchPlaceholder: "ఫేటా వెతకండి (ఉదా. మెరూన్, పింక్)", noResults: "ఏ ఫేటా దొరకలేదు", galleryTitle: "ఫోటో గ్యాలరీ", reviewsTitle: "మా కస్టమర్లు ఏమంటున్నారు", groupTitle: "మా WhatsApp గ్రూప్‌లో చేరండి", groupBtn: "గ్రూప్ చేరండి", mapTitle: "మా చిరునామా (మ్యాప్)", installBtn: "యాప్ ఇన్‌స్టాల్ చేయండి", tagNew: "కొత్త", tagPopular: "ప్రసిద్ధ" }
};
Object.keys(i18nExtra).forEach(l => Object.assign(i18n[l], i18nExtra[l]));

function esc(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// admin पॅनेलमधून जोडलेले (याच मोबाईलवरचे) अतिरिक्त फेटे
function getExtraProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem("nk_products") || "[]");
    return saved.map((p, i) => ({
      id: "extra" + i,
      name: p.name,
      category: p.category || "नवरदेव फेटा",
      description: "",
      price: p.price,
      image: String(p.image).includes("/") ? p.image : "images/" + p.image
    }));
  } catch (e) {
    return [];
  }
}

function priceText(p, t) {
  if (typeof p.price === "number") return p.price > 0 ? "₹" + p.price : t.contactPrice;
  const v = String(p.price || "").trim();
  if (!v || v === "0" || v === "₹0") return t.contactPrice;
  return v;
}

function hasPrice(p) {
  if (typeof p.price === "number") return p.price > 0;
  const v = String(p.price || "").trim();
  return !!v && v !== "0" && v !== "₹0";
}

function buildWaLink(p, t) {
  let msg = t.waMsg + p.name + "\n";
  msg += t.waCatLabel + ": " + p.category + "\n";
  if (p.description) msg += t.waDescLabel + ": " + p.description + "\n";
  msg += t.waPriceLabel + ": " + priceText(p, t) + "\n";
  try {
    msg += t.waPhotoLabel + ": " + new URL(p.image, location.href).href + "\n";
  } catch (e) {}
  if (userLoc) msg += t.locLabel + ": " + userLoc + "\n";
  msg += t.waFooter;
  return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const t = i18n[currentLang] || i18n.mr;
  const q = searchText.trim().toLowerCase();
  const list = allProducts.filter(p =>
    (currentCategory === "all" || p.category === currentCategory) &&
    (!q || (p.name + " " + (p.description || "")).toLowerCase().includes(q))
  );
  if (!list.length) {
    grid.innerHTML = `<p class="no-results">${esc(t.noResults)}</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="card product-card" data-category="${esc(p.category)}">
      <div class="img-wrap">
        ${p.tag === "new" ? `<span class="tag tag-new">${esc(t.tagNew)}</span>` : ""}
        ${p.tag === "popular" ? `<span class="tag tag-popular">${esc(t.tagPopular)}</span>` : ""}
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.visibility='hidden'">
      </div>
      <div class="card-info">
        <div>
          <h4>${esc(p.name)}</h4>
          <div class="price">${esc(t.contactPrice)}</div>
          ${hasPrice(p) ? `<div class="price-amount">${esc(priceText(p, t))}</div>` : ""}
        </div>
        <a class="order-btn" href="${buildWaLink(p, t)}" target="_blank" rel="noopener">
          <i class="fab fa-whatsapp"></i> ${esc(t.orderBtn)}
        </a>
      </div>
    </div>`).join("");
}

function getMyLocation() {
  const t = i18n[currentLang] || i18n.mr;
  const setStatus = txt => document.querySelectorAll(".loc-status").forEach(el => el.textContent = txt);
  if (!navigator.geolocation) { setStatus(t.locFail); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    userLoc = "https://www.google.com/maps?q=" + pos.coords.latitude.toFixed(6) + "," + pos.coords.longitude.toFixed(6);
    setStatus(t.locDone);
    renderProducts();
  }, () => setStatus(t.locFail), { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
}

function searchFetas(value) {
  searchText = value || "";
  renderProducts();
}

function renderGallery() {
  const g = document.getElementById("galleryGrid");
  if (!g) return;
  const seen = new Set();
  const imgs = allProducts.filter(p => !seen.has(p.image) && seen.add(p.image));
  g.innerHTML = imgs.map(p =>
    `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none'">`
  ).join("");
}

function renderReviews() {
  const sec = document.getElementById("reviewsSection");
  const box = document.getElementById("reviewsGrid");
  if (!sec || !box) return;
  if (!REVIEWS.length) { sec.style.display = "none"; return; }
  sec.style.display = "";
  box.innerHTML = REVIEWS.map(r => `
    <div class="info-card">
      <p>“${esc(r.text)}”</p>
      <h3 style="margin-top:10px;font-size:15px;">${esc(r.name)}${r.place ? " · " + esc(r.place) : ""}</h3>
    </div>`).join("");
}

function setupGroup() {
  const sec = document.getElementById("groupSection");
  const btn = document.getElementById("groupBtn");
  if (!sec || !btn) return;
  if (!WHATSAPP_GROUP_LINK) { sec.style.display = "none"; return; }
  btn.href = WHATSAPP_GROUP_LINK;
  sec.style.display = "";
}

// अॅप इन्स्टॉल बटन
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstall = e;
  const b = document.getElementById("installBtn");
  if (b) b.style.display = "inline-block";
});
function installApp() {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  deferredInstall.userChoice.finally(() => {
    deferredInstall = null;
    const b = document.getElementById("installBtn");
    if (b) b.style.display = "none";
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

function filterFetas(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderProducts();
}

function setLanguage(lang) {
  if (!i18n[lang]) lang = "mr";
  currentLang = lang;
  const t = i18n[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  const active = document.getElementById("btn-" + lang);
  if (active) active.classList.add("active");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });
  const addr = document.getElementById("addressText");
  if (addr) addr.innerHTML = t.address;
  const si = document.getElementById("searchInput");
  if (si) si.placeholder = t.searchPlaceholder;
  try { localStorage.setItem("nk_lang", lang); } catch (e) {}
  renderProducts();
}

async function loadProducts() {
  let base = defaultProducts;
  try {
    const res = await fetch("products.json", { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) base = data;
    }
  } catch (e) {
    // products.json न मिळाल्यास डीफॉल्ट डेटा वापरला जाईल
  }
  allProducts = getExtraProducts().concat(base);
  renderProducts();
  renderGallery();
}

document.addEventListener("DOMContentLoaded", () => {
  let lang = "mr";
  try { lang = localStorage.getItem("nk_lang") || "mr"; } catch (e) {}
  setLanguage(lang);
  renderReviews();
  setupGroup();
  loadProducts();
});
  

/* ================= बहु-पेज सपोर्ट, नेव्हिगेशन, सोशल लिंक्स ================= */

// ★ इथे तुमच्या खऱ्या लिंक्स टाका (रिकाम्या ठेवल्यास बटन दिसणार नाही)
const INSTAGRAM_LINK = "https://www.instagram.com/nandkumar_fetewale?xtok=NjRnZ3pmcTJlMmRs";
const FACEBOOK_LINK = "https://www.facebook.com/share/19bWDBpFfC/";
const YOUTUBE_LINK   = "https://www.youtube.com/@nandkumar.fetewale..1985";   // उदा. "https://www.youtube.com/@तुमचे_चॅनेल"

Object.assign(i18n.mr, { navHome: "मुख्य पान", navProducts: "फेटे", navGallery: "गॅलरी", navContact: "संपर्क / बुकिंग", followTitle: "आम्हाला फॉलो करा" });
Object.assign(i18n.hi, { navHome: "होम", navProducts: "फेंटे", navGallery: "गैलरी", navContact: "संपर्क / बुकिंग", followTitle: "हमें फॉलो करें" });
Object.assign(i18n.en, { navHome: "Home", navProducts: "Turbans", navGallery: "Gallery", navContact: "Contact / Booking", followTitle: "Follow Us" });
Object.assign(i18n.te, { navHome: "హోమ్", navProducts: "ఫేటాలు", navGallery: "గ్యాలరీ", navContact: "సంప్రదించండి / బుకింగ్", followTitle: "మమ్మల్ని ఫాలో అవ్వండి" });

function renderNav() {
  const el = document.getElementById("siteNav");
  if (!el) return;
  const page = document.body.dataset.page;
  const items = [
    ["home", "index.html", "fa-home", "navHome", "मुख्य पान"],
    ["products", "products.html", "fa-store", "navProducts", "फेटे"],
    ["gallery", "gallery.html", "fa-images", "navGallery", "गॅलरी"],
    ["contact", "contact.html", "fa-phone-alt", "navContact", "संपर्क / बुकिंग"]
  ];
  el.innerHTML = '<nav class="site-nav">' + items.map(i =>
    `<a href="${i[1]}" class="${page === i[0] ? "active" : ""}"><i class="fas ${i[2]}"></i> <span data-i18n="${i[3]}">${i[4]}</span></a>`
  ).join("") + "</nav>";
}

function renderSocial() {
  const links = [];
  if (INSTAGRAM_LINK) links.push(`<a class="social-btn insta" href="${esc(INSTAGRAM_LINK)}" target="_blank" rel="noopener"><i class="fab fa-instagram"></i> Instagram</a>`);
  if (FACEBOOK_LINK) links.push(`<a class="social-btn fb" href="${esc(FACEBOOK_LINK)}" target="_blank" rel="noopener"><i class="fab fa-facebook-f"></i> Facebook</a>`);
  if (YOUTUBE_LINK) links.push(`<a class="social-btn yt" href="${esc(YOUTUBE_LINK)}" target="_blank" rel="noopener"><i class="fab fa-youtube"></i> YouTube</a>`);
  document.querySelectorAll(".social-links").forEach(box => box.innerHTML = links.join(""));
  if (!links.length) {
    document.querySelectorAll(".social-links").forEach(b => b.style.display = "none");
    const fs = document.getElementById("followSection");
    if (fs) fs.style.display = "none";
  }
}

renderNav();
renderSocial();

// बुकिंग फॉर्म (contact.html)
function sendBookingToWhatsApp(event) {
  event.preventDefault();
  const v = id => document.getElementById(id).value;
  const msg = "नमस्कार नंदकुमार फेटेवाले,\nमला फेट्याची ऑर्डर/चौकशी करायची आहे:\n\n" +
    "*नाव:* " + v("custName") + "\n*गाव:* " + v("custVillage") + "\n*तारीख:* " + v("eventDate") +
    "\n*सेवा:* " + v("serviceType") + "\n*एकूण फेटे:* " + v("fetaQty") +
    (userLoc ? "\n*लोकेशन:* " + userLoc : "");
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
}

// फोटो झूम (products.html, gallery.html)
document.addEventListener("click", function (e) {
  if (e.target && e.target.tagName === "IMG" && e.target.closest("#productGrid, #galleryGrid")) {
    const lb = document.getElementById("imageLightbox");
    if (!lb) return;
    lb.style.display = "flex";
    document.getElementById("lightboxImg").src = e.target.src;
    document.getElementById("lightboxCaption").innerText = e.target.alt || "";
  }
});
function closeLightbox() {
  const lb = document.getElementById("imageLightbox");
  if (lb) lb.style.display = "none";
}


// मालकाचा फोटो (थेट कोडमध्ये, वेगळी इमेज फाइल लागत नाही)
const OWNER_PHOTO = "data:image/jpeg;base64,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";
document.querySelectorAll(".logo-img").forEach(i => { i.src = OWNER_PHOTO; });
