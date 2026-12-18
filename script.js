// Nandkumar Fetewale - Complete Integrated script.js
let currentLang = 'mr';
let currentCategory = 'all';

// १. ३१ फेट्यांचा डीफॉल्ट डेटा (products.json लोड न झाल्यास हा डेटा थेट काम करेल)
const defaultProducts = [
  {
    "id": 1,
    "name": "शाही लाल वेलव्हेट फेटा (Royal Red Velvet Feta)",
    "category": "नवरदेव फेटा",
    "description": "प्रिमियम रेड वेलव्हेट कापड, सोनेरी जरी बॉर्डर, पांढरा तुरा आणि स्टोन कलगी ब्रोचसह नवरदेवासाठी खास शाही लूक.",
    "price": 2000,
    "image": "images/navardev-surya-pankha.jpg"
  },
  {
    "id": 2,
    "name": "रजवाडी मरून व क्रीम फेटा (Rajwadi Maroon & Cream Feta)",
    "category": "नवरदेव फेटा",
    "description": "वाईन मरून वेलव्हेट आणि ऑफ-व्हाईट कॉम्बिनेशन, गोल जरीचा पंखा, मोत्यांची माळ आणि डिझायनर कलगी ब्रोच.",
    "price": 2500,
    "image": "images/navardev-maroon-rajwadi.jpg"
  },
  {
    "id": 3,
    "name": "नवरदेव स्पेशल डिझायनर कलेक्शन (Groom Special Collection)",
    "category": "नवरदेव फेटा",
    "description": "सिल्व्हर, गोल्डन आणि स्काय-ब्लू शेड्समधील नवरदेवासाठी हाताने तयार केलेले खास डिझायनर फेटे.",
    "price": 1500,
    "image": "images/navardev-collection-set.jpg"
  },
  {
    "id": 4,
    "name": "क्लासिक ऑफ-व्हाईट व रेड बॉर्डर फेटा (Classic Off-White & Red Border Feta)",
    "category": "नवरदेव फेटा",
    "description": "शेरवानीवर खुलून दिसणारा शांत ऑफ-व्हाईट रंग, लाल व सोनेरी सिक्विन बॉर्डर, मोर डिझाईन ब्रोच आणि पांढरा तुरा.",
    "price": 2000,
    "image": "images/navardev-offwhite-red.jpg"
  },
  {
    "id": 5,
    "name": "रॉयल सिल्व्हर ब्रोकेड फेटा (Royal Silver Brocade Feta)",
    "category": "नवरदेव फेटा",
    "description": "चकचकीत सिल्व्हर ब्रोकेड कापड, वाईन वेलव्हेट बॉर्डरवर जरीकाम, माणिक खडा कलगी आणि मोत्यांची सर.",
    "price": 2000,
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
    productsTitle: "आमचे खास फेटे व ताजे अपडेट्स",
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
    productsTitle: "हमारे खास फेंटे व ताजा अपडेट्स",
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
    productsTitle: "Our Exclusive Fetas & Updates",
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
    owner: "ప్రొ. గాయక్వాడ్ | 📍అఖాడా బాలాపూర్, తా. కలమ్నూరి, జి. హింగోలి",
    heroTitle: "వివాహాలు, పండుగలు మరియు శుభకార్యాల కోసం ఫేటాలు లభించును!",
    heroSub: "పెళ్లికొడుకు స్పెషల్ మేకప్ మరియు ఫేటా నేరుగా వేదిక వద్దకే వచ్చి కట్టబడును.",
    heroBtn: "మా ఉత్పత్తులను చూడండి",
    productsTitle: "మా ప్రత్యేక ఫేటాలు & అప్‌డేట్స్",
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
    address: '<i class="fas fa-map-marker-alt"></i> చిరునామా: అఖాడా బాలాపూర్, తా. కలమ్నూరి, జి. హింగోలి',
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
const WHATSAPP_GROUP_LINK = "";
const REVIEWS = [];

let searchText = "";
let userLoc = null;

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
        ${p.videoUrl
          ? `<video src="${esc(p.videoUrl)}" poster="${esc(p.image)}" controls playsinline preload="none"></video>`
          : `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.visibility='hidden'">`}
      </div>
      <div class="card-info">
        <div>
          <h4>${esc(p.name)}</h4>
          ${p.description ? `<p class="card-desc">${esc(p.description)}</p>` : ""}
          ${hasPrice(p)
            ? `<div class="price-amount">${esc(priceText(p, t))}</div>`
            : `<div class="price">${esc(t.contactPrice)}</div>`}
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
  const imgs = allProducts.filter(p => !p.videoUrl && !seen.has(p.image) && seen.add(p.image));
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

// Supabase लाइव्ह पोस्ट + जुने ३१ फेटे एकत्र लोड करणे
let priceOverrides = {};
async function loadProducts() {
  let livePosts = [];

  try {
    if (window.isConfigured && window.isConfigured() && window.supabase) {
      const C = window.APP_CONFIG;
      const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
      let { data, error } = await sb.from("feta_posts")
        .select("id,feta_title,description_update,media_url,media_type,created_at,price")
        .order("created_at", { ascending: false });
      if (error) {
        // price column नसेल तर जुन्या पद्धतीने लोड करा
        ({ data, error } = await sb.from("feta_posts")
          .select("id,feta_title,description_update,media_url,media_type,created_at")
          .order("created_at", { ascending: false }));
      }
      // admin ने बदललेल्या जुन्या ३१ फेट्यांच्या किमती
      try {
        const pr = await sb.from("feta_prices").select("product_id,price");
        if (!pr.error && Array.isArray(pr.data)) pr.data.forEach(r => { priceOverrides[String(r.product_id)] = Number(r.price) || 0; });
      } catch (e) {}

      if (!error && Array.isArray(data)) {
        livePosts = data.map(p => ({
          id: "live-" + p.id,
          name: p.feta_title,
          category: "नवरदेव फेटा",
          description: p.description_update || "",
          price: Number(p.price) || 0,
          image: p.media_type === "video"
            ? optimizeUrl(p.media_url, "video", { poster: true, width: 720 })
            : optimizeUrl(p.media_url, "image", { width: 800 }),
          videoUrl: p.media_type === "video" ? optimizeUrl(p.media_url, "video", { width: 720 }) : null,
          tag: "new"
        }));
      }
    }
  } catch (e) {
    console.log("Supabase fetch fallback:", e);
  }

  let base = defaultProducts;
  try {
    const res = await fetch("products.json", { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) base = data;
    }
  } catch (e) {}

  base = base.map(p => Object.prototype.hasOwnProperty.call(priceOverrides, String(p.id))
    ? Object.assign({}, p, { price: priceOverrides[String(p.id)] }) : p);

  allProducts = livePosts.concat(getExtraProducts()).concat(base);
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
const INSTAGRAM_LINK = "";
const YOUTUBE_LINK   = "";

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

// फोटो झूम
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
