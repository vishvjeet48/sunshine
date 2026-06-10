import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "mr" | "en";

type Dict = typeof en;

const STORAGE_KEY = "sunshine-lang";

const I18nContext = createContext<{
  lang: Lang | null;
  setLang: (l: Lang) => void;
  t: Dict;
}>({ lang: null, setLang: () => {}, t: {} as Dict });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved === "mr" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  };

  const t = (lang === "mr" ? mr : en) as Dict;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);

export const en = {
  nav: {
    home: "Home",
    about: "About",
    courses: "Courses",
    process: "Training Process",
    mcq: "MCQ Practice",
    gallery: "Gallery",
    reviews: "Reviews",
    contact: "Contact",
    enroll: "Enroll Now",
  },
  hero: {
    badge: "Pune's Premium Driving Academy",
    title: "Learn Driving With Confidence And Safety",
    subtitle:
      "Certified trainers, modern vehicles and complete RTO assistance. Begin your journey towards safe, confident driving today.",
    enroll: "Enroll Now",
    consult: "Free Consultation",
    badges: ["Certified Trainers", "RTO Assistance", "Flexible Timings", "Safe Learning"],
  },
  quick: {
    title: "Quick Actions",
    subtitle: "Everything you need, one tap away",
    items: [
      { t: "Book Trial Class", d: "Reserve a free trial drive" },
      { t: "Call Now", d: "Talk to our team instantly" },
      { t: "WhatsApp", d: "Chat with us anytime" },
      { t: "Get Directions", d: "Navigate to our office" },
      { t: "Practice MCQ", d: "Learner license practice" },
      { t: "RTO Information", d: "Process & document help" },
    ],
  },
  about: {
    tag: "About Sunshine",
    title: "Driving Excellence Since Day One",
    body: "Sunshine Motor Driving School was founded with one mission — to make every learner a safe, confident and responsible driver. Based in the heart of Pune, we blend modern teaching methods with disciplined, real-world practice.",
    points: [
      { t: "10+ Years", d: "Of trusted training experience" },
      { t: "Safety First", d: "Defensive driving fundamentals" },
      { t: "Our Mission", d: "Confident drivers, safer roads" },
      { t: "Certified", d: "RTO recognised methodology" },
    ],
  },
  why: {
    tag: "Why Choose Us",
    title: "A Premium Learning Experience",
    items: [
      { t: "Experienced Trainers", d: "Patient, certified professionals." },
      { t: "Modern Vehicles", d: "Well-maintained dual-control cars." },
      { t: "Female Instructors", d: "Comfortable learning for everyone." },
      { t: "Flexible Timing", d: "Morning to evening batches." },
      { t: "One-on-One Training", d: "Personalised attention always." },
      { t: "RTO Guidance", d: "End-to-end license support." },
    ],
  },
  journey: {
    tag: "Learning Journey",
    title: "Your Roadmap To A License",
    steps: [
      "Registration",
      "Learner Guidance",
      "Traffic Rules",
      "Vehicle Understanding",
      "Practical Training",
      "Mock Test",
      "License Ready",
    ],
  },
  courses: {
    tag: "Driving Courses",
    title: "Choose Your Course",
    enroll: "Enroll",
    items: [
      { t: "Beginner Driving", d: "Start from absolute basics with full confidence." },
      { t: "Advanced Driving", d: "Master complex traffic and city driving." },
      { t: "Highway Training", d: "Safe high-speed and expressway skills." },
      { t: "Refresher Course", d: "Get back behind the wheel with ease." },
      { t: "Women's Special Batch", d: "Dedicated batch with female instructors." },
      { t: "Senior Citizen Batch", d: "Relaxed pace, extra patience and care." },
      { t: "Corporate Training", d: "Fleet & employee driving programs." },
    ],
  },
  vehicles: {
    tag: "Our Fleet",
    title: "Meet Our Vehicles",
    manual: "Manual",
    automatic: "Automatic",
    items: [
      { t: "Maruti Swift", type: "Manual", f: "Dual controls • Hatchback" },
      { t: "Hyundai i20", type: "Automatic", f: "Easy clutch-free learning" },
      { t: "Maruti Dzire", type: "Manual", f: "Sedan • Highway ready" },
    ],
  },
  instructors: {
    tag: "Our Team",
    title: "Meet Our Instructors",
    exp: "experience",
    items: [
      { n: "Rajesh Patil", e: "12 years", c: "RTO Certified", l: "Marathi, Hindi, English" },
      { n: "Sneha Kulkarni", e: "8 years", c: "Defensive Driving", l: "Marathi, Hindi" },
      { n: "Amit Deshmukh", e: "15 years", c: "Highway Specialist", l: "Marathi, English" },
    ],
  },
  mcq: {
    tag: "Learner License",
    title: "MCQ Practice Center",
    subtitle: "Prepare for your learner license test with real practice questions.",
    start: "Start Practice",
    open: "Open Practice Center",
    categories: ["Traffic Rules", "Road Signs", "Safety", "Parking", "Highway Driving", "Signals"],
    score: "Score",
    question: "Question",
    next: "Next",
    restart: "Restart",
    timer: "Time",
    result: "Your Result",
    correct: "Correct",
    of: "of",
    backHome: "Back to Home",
    chooseCategory: "Choose a category",
    finish: "Finish",
  },
  signs: {
    tag: "Traffic Signs",
    title: "Traffic Sign Library",
    search: "Search signs...",
    all: "All",
    mandatory: "Mandatory",
    warning: "Warning",
    informational: "Informational",
  },
  tips: {
    tag: "Driving Tips",
    title: "Driving Tips Hub",
    read: "Read More",
    items: [
      { t: "Rain Driving", d: "Stay safe on wet and slippery roads." },
      { t: "Night Driving", d: "Master visibility and headlight use." },
      { t: "Highway Driving", d: "Confidence at higher speeds." },
      { t: "Smart Parking", d: "Parallel and reverse parking made easy." },
      { t: "Fuel Efficiency", d: "Drive smoother, save more fuel." },
      { t: "Defensive Driving", d: "Anticipate and avoid risks." },
    ],
  },
  testimonials: {
    tag: "Success Stories",
    title: "Student Success Stories",
    items: [
      { n: "Priya Sharma", c: "Beginner Driving", r: "I was terrified of driving. Sunshine's patient trainers made me a confident driver in just 3 weeks!" },
      { n: "Rahul Jadhav", c: "Highway Training", r: "The highway training was incredible. I now drive long distances without any fear." },
      { n: "Anjali More", c: "Women's Batch", r: "Having a female instructor made me so comfortable. Highly recommended for women!" },
    ],
  },
  wall: {
    tag: "Hall of Fame",
    title: "Passout Student Wall",
    subtitle: "Proud drivers who started their journey with us.",
    licensed: "Licensed",
  },
  office: {
    tag: "Our Space",
    title: "Visit Our Office",
    subtitle: "A modern, welcoming space built for learning.",
    items: ["Reception", "Registration Desk", "Training Area", "Our Staff"],
  },
  location: {
    tag: "Find Us",
    title: "Location & Contact",
    name: "Sunshine Motor Driving School",
    address:
      "Shop No. 1A, Kushal Sagar Plaza, 30, opp. Jain Mandir, near Jadhav Bakers, Somwar Peth, Pune, Maharashtra 411011",
    phone: "+91 85529 29660",
    directions: "Get Directions",
    call: "Call Now",
    whatsapp: "WhatsApp",
    reach: "How To Reach Us",
    reachItems: [
      { t: "By Bus", d: "PMPML buses stop near Somwar Peth." },
      { t: "By Auto", d: "Autos available across the city." },
      { t: "By Bike", d: "Easy parking near the office." },
      { t: "By Car", d: "Reachable via main city roads." },
    ],
  },
  reviews: {
    tag: "Google Reviews",
    title: "What Pune Says About Us",
  },
  stats: {
    tag: "By The Numbers",
    title: "Our Track Record",
    items: [
      { n: 5000, suffix: "+", t: "Students Trained" },
      { n: 98, suffix: "%", t: "Pass Rate" },
      { n: 1200, suffix: "+", t: "Reviews" },
      { n: 12, suffix: "", t: "Vehicles" },
      { n: 15, suffix: "+", t: "Trainers" },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      { q: "What are the course fees?", a: "Fees vary by course. Beginner packages start affordably — contact us for the latest pricing and offers." },
      { q: "How long is the training?", a: "Most beginner courses run 21 days with daily one-on-one sessions. Flexible plans are available." },
      { q: "How does the license process work?", a: "We assist end-to-end — learner license, document help, mock tests and final RTO test guidance." },
      { q: "What are the timings?", a: "We offer morning to evening batches, 7 days a week, to fit your schedule." },
      { q: "Are vehicles always available?", a: "Yes, we maintain a modern fleet of dual-control cars, both manual and automatic." },
    ],
  },
  contact: {
    tag: "Get In Touch",
    title: "Book Your Free Consultation",
    name: "Full Name",
    mobile: "Mobile Number",
    course: "Select Course",
    time: "Preferred Time",
    message: "Message",
    submit: "Send Request",
    success: "Thank you! We'll call you back shortly.",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
  },
  fab: {
    call: "Call",
    directions: "Directions",
    whatsapp: "WhatsApp",
    trial: "Book Trial",
  },
  footer: {
    tagline: "Your trusted partner for safe and confident driving in Pune.",
    quickLinks: "Quick Links",
    courses: "Courses",
    contact: "Contact",
    hours: "Office Hours",
    hoursValue: "Mon – Sun: 7:00 AM – 8:00 PM",
    follow: "Follow Us",
    rights: "All rights reserved.",
  },
  langSelect: {
    heading: "Choose Your Language",
    mrTitle: "मराठी",
    mrDesc: "वेबसाइट पूर्णपणे मराठीत पाहा",
    mrBtn: "मराठीत सुरू करा",
    enTitle: "English",
    enDesc: "View the entire website in English",
    enBtn: "Continue in English",
  },
  loader: {
    name: "Sunshine Motor Driving School",
    tagline: "Your Journey Towards Safe Driving Begins",
  },
};

export const mr: typeof en = {
  nav: {
    home: "मुख्यपृष्ठ",
    about: "आमच्याबद्दल",
    courses: "कोर्सेस",
    process: "प्रशिक्षण प्रक्रिया",
    mcq: "MCQ सराव",
    gallery: "गॅलरी",
    reviews: "अभिप्राय",
    contact: "संपर्क",
    enroll: "आता नोंदणी करा",
  },
  hero: {
    badge: "पुण्यातील प्रीमियम ड्रायव्हिंग अकादमी",
    title: "आत्मविश्वासाने आणि सुरक्षितपणे वाहन चालवायला शिका",
    subtitle:
      "प्रमाणित प्रशिक्षक, आधुनिक वाहने आणि संपूर्ण RTO सहाय्य. सुरक्षित आणि आत्मविश्वासपूर्ण ड्रायव्हिंगचा प्रवास आजच सुरू करा.",
    enroll: "आता नोंदणी करा",
    consult: "मोफत सल्ला",
    badges: ["प्रमाणित प्रशिक्षक", "RTO सहाय्य", "लवचिक वेळा", "सुरक्षित शिक्षण"],
  },
  quick: {
    title: "त्वरित क्रिया",
    subtitle: "तुम्हाला हवे ते सर्व, एका क्लिकवर",
    items: [
      { t: "ट्रायल क्लास बुक करा", d: "मोफत ट्रायल ड्राइव्ह राखीव करा" },
      { t: "आता कॉल करा", d: "आमच्या टीमशी त्वरित बोला" },
      { t: "व्हॉट्सअ‍ॅप", d: "कधीही आमच्याशी चॅट करा" },
      { t: "दिशा मिळवा", d: "आमच्या कार्यालयात या" },
      { t: "MCQ सराव", d: "लर्नर लायसन्स सराव" },
      { t: "RTO माहिती", d: "प्रक्रिया व कागदपत्र मदत" },
    ],
  },
  about: {
    tag: "सनशाईन बद्दल",
    title: "पहिल्या दिवसापासून उत्कृष्ट प्रशिक्षण",
    body: "सनशाईन मोटर ड्रायव्हिंग स्कूलची स्थापना एका ध्येयाने झाली — प्रत्येक विद्यार्थ्याला सुरक्षित, आत्मविश्वासपूर्ण आणि जबाबदार चालक बनवणे. पुण्याच्या मध्यवर्ती भागात आम्ही आधुनिक शिक्षण पद्धती आणि शिस्तबद्ध सरावाची सांगड घालतो.",
    points: [
      { t: "१०+ वर्षे", d: "विश्वासार्ह प्रशिक्षण अनुभव" },
      { t: "सुरक्षा प्रथम", d: "बचावात्मक ड्रायव्हिंगची मूलतत्त्वे" },
      { t: "आमचे ध्येय", d: "आत्मविश्वासी चालक, सुरक्षित रस्ते" },
      { t: "प्रमाणित", d: "RTO मान्यताप्राप्त पद्धत" },
    ],
  },
  why: {
    tag: "आम्हाला का निवडावे",
    title: "एक प्रीमियम शिक्षण अनुभव",
    items: [
      { t: "अनुभवी प्रशिक्षक", d: "संयमी, प्रमाणित व्यावसायिक." },
      { t: "आधुनिक वाहने", d: "सुस्थितीतील ड्युअल-कंट्रोल कार." },
      { t: "महिला प्रशिक्षक", d: "प्रत्येकासाठी आरामदायक शिक्षण." },
      { t: "लवचिक वेळा", d: "सकाळ ते संध्याकाळ बॅचेस." },
      { t: "वैयक्तिक प्रशिक्षण", d: "नेहमी वैयक्तिक लक्ष." },
      { t: "RTO मार्गदर्शन", d: "संपूर्ण लायसन्स सहाय्य." },
    ],
  },
  journey: {
    tag: "शिक्षण प्रवास",
    title: "तुमचा लायसन्सपर्यंतचा मार्ग",
    steps: [
      "नोंदणी",
      "लर्नर मार्गदर्शन",
      "वाहतूक नियम",
      "वाहन समज",
      "प्रत्यक्ष प्रशिक्षण",
      "मॉक टेस्ट",
      "लायसन्स तयार",
    ],
  },
  courses: {
    tag: "ड्रायव्हिंग कोर्सेस",
    title: "तुमचा कोर्स निवडा",
    enroll: "नोंदणी",
    items: [
      { t: "नवशिक्या ड्रायव्हिंग", d: "पूर्ण आत्मविश्वासाने अगदी सुरुवातीपासून शिका." },
      { t: "प्रगत ड्रायव्हिंग", d: "गुंतागुंतीची वाहतूक व शहरी ड्रायव्हिंग शिका." },
      { t: "हायवे प्रशिक्षण", d: "सुरक्षित उच्च-गती व एक्सप्रेसवे कौशल्ये." },
      { t: "रिफ्रेशर कोर्स", d: "पुन्हा सहजतेने स्टिअरिंगवर या." },
      { t: "महिला विशेष बॅच", d: "महिला प्रशिक्षकांसह समर्पित बॅच." },
      { t: "ज्येष्ठ नागरिक बॅच", d: "आरामशीर वेग, अधिक संयम व काळजी." },
      { t: "कॉर्पोरेट प्रशिक्षण", d: "फ्लीट व कर्मचारी ड्रायव्हिंग कार्यक्रम." },
    ],
  },
  vehicles: {
    tag: "आमचा ताफा",
    title: "आमची वाहने पहा",
    manual: "मॅन्युअल",
    automatic: "ऑटोमॅटिक",
    items: [
      { t: "मारुती स्विफ्ट", type: "मॅन्युअल", f: "ड्युअल कंट्रोल • हॅचबॅक" },
      { t: "ह्युंदाई i20", type: "ऑटोमॅटिक", f: "क्लच-फ्री सोपे शिक्षण" },
      { t: "मारुती डिझायर", type: "मॅन्युअल", f: "सेदान • हायवे रेडी" },
    ],
  },
  instructors: {
    tag: "आमची टीम",
    title: "आमचे प्रशिक्षक भेटा",
    exp: "अनुभव",
    items: [
      { n: "राजेश पाटील", e: "१२ वर्षे", c: "RTO प्रमाणित", l: "मराठी, हिंदी, इंग्रजी" },
      { n: "स्नेहा कुलकर्णी", e: "८ वर्षे", c: "बचावात्मक ड्रायव्हिंग", l: "मराठी, हिंदी" },
      { n: "अमित देशमुख", e: "१५ वर्षे", c: "हायवे तज्ञ", l: "मराठी, इंग्रजी" },
    ],
  },
  mcq: {
    tag: "लर्नर लायसन्स",
    title: "MCQ सराव केंद्र",
    subtitle: "खऱ्या सराव प्रश्नांसह तुमच्या लर्नर लायसन्स परीक्षेची तयारी करा.",
    start: "सराव सुरू करा",
    open: "सराव केंद्र उघडा",
    categories: ["वाहतूक नियम", "रस्ता चिन्हे", "सुरक्षा", "पार्किंग", "हायवे ड्रायव्हिंग", "सिग्नल"],
    score: "गुण",
    question: "प्रश्न",
    next: "पुढे",
    restart: "पुन्हा सुरू करा",
    timer: "वेळ",
    result: "तुमचा निकाल",
    correct: "बरोबर",
    of: "पैकी",
    backHome: "मुख्यपृष्ठावर परत",
    chooseCategory: "एक श्रेणी निवडा",
    finish: "समाप्त",
  },
  signs: {
    tag: "वाहतूक चिन्हे",
    title: "वाहतूक चिन्ह संग्रह",
    search: "चिन्हे शोधा...",
    all: "सर्व",
    mandatory: "अनिवार्य",
    warning: "इशारा",
    informational: "माहितीपर",
  },
  tips: {
    tag: "ड्रायव्हिंग टिप्स",
    title: "ड्रायव्हिंग टिप्स हब",
    read: "अधिक वाचा",
    items: [
      { t: "पावसात ड्रायव्हिंग", d: "ओल्या व निसरड्या रस्त्यांवर सुरक्षित रहा." },
      { t: "रात्री ड्रायव्हिंग", d: "दृश्यमानता व हेडलाइट वापर शिका." },
      { t: "हायवे ड्रायव्हिंग", d: "जास्त वेगातही आत्मविश्वास." },
      { t: "स्मार्ट पार्किंग", d: "पॅरलल व रिव्हर्स पार्किंग सोपे." },
      { t: "इंधन कार्यक्षमता", d: "नितळ चालवा, अधिक इंधन वाचवा." },
      { t: "बचावात्मक ड्रायव्हिंग", d: "धोके ओळखा व टाळा." },
    ],
  },
  testimonials: {
    tag: "यशोगाथा",
    title: "विद्यार्थ्यांच्या यशोगाथा",
    items: [
      { n: "प्रिया शर्मा", c: "नवशिक्या ड्रायव्हिंग", r: "मला ड्रायव्हिंगची खूप भीती होती. सनशाईनच्या संयमी प्रशिक्षकांनी मला फक्त ३ आठवड्यांत आत्मविश्वासी चालक बनवले!" },
      { n: "राहुल जाधव", c: "हायवे प्रशिक्षण", r: "हायवे प्रशिक्षण अप्रतिम होते. आता मी कोणत्याही भीतीशिवाय लांब अंतर चालवतो." },
      { n: "अंजली मोरे", c: "महिला बॅच", r: "महिला प्रशिक्षक असल्याने मला खूप आरामदायक वाटले. महिलांसाठी अत्यंत शिफारसीय!" },
    ],
  },
  wall: {
    tag: "मानाचे स्थान",
    title: "उत्तीर्ण विद्यार्थी भिंत",
    subtitle: "आमच्यासोबत प्रवास सुरू केलेले अभिमानास्पद चालक.",
    licensed: "परवानाधारक",
  },
  office: {
    tag: "आमची जागा",
    title: "आमच्या कार्यालयाला भेट द्या",
    subtitle: "शिक्षणासाठी बनवलेली आधुनिक, स्वागतशील जागा.",
    items: ["रिसेप्शन", "नोंदणी डेस्क", "प्रशिक्षण क्षेत्र", "आमचे कर्मचारी"],
  },
  location: {
    tag: "आम्हाला शोधा",
    title: "स्थान व संपर्क",
    name: "सनशाईन मोटर ड्रायव्हिंग स्कूल",
    address:
      "शॉप नं. 1A, कुशल सागर प्लाझा, 30, जैन मंदिर समोर, जाधव बेकर्स जवळ, सोमवार पेठ, पुणे, महाराष्ट्र 411011",
    phone: "+91 85529 29660",
    directions: "दिशा मिळवा",
    call: "आता कॉल करा",
    whatsapp: "व्हॉट्सअ‍ॅप",
    reach: "आमच्यापर्यंत कसे पोहोचाल",
    reachItems: [
      { t: "बसने", d: "सोमवार पेठ जवळ PMPML बस थांबतात." },
      { t: "रिक्षाने", d: "शहरभर रिक्षा उपलब्ध." },
      { t: "बाईकने", d: "कार्यालयाजवळ सोपे पार्किंग." },
      { t: "कारने", d: "मुख्य शहर रस्त्यांनी पोहोचता येते." },
    ],
  },
  reviews: {
    tag: "गुगल अभिप्राय",
    title: "पुणे आमच्याबद्दल काय म्हणते",
  },
  stats: {
    tag: "आकड्यांमध्ये",
    title: "आमचा ट्रॅक रेकॉर्ड",
    items: [
      { n: 5000, suffix: "+", t: "प्रशिक्षित विद्यार्थी" },
      { n: 98, suffix: "%", t: "उत्तीर्ण दर" },
      { n: 1200, suffix: "+", t: "अभिप्राय" },
      { n: 12, suffix: "", t: "वाहने" },
      { n: 15, suffix: "+", t: "प्रशिक्षक" },
    ],
  },
  faq: {
    tag: "वारंवार विचारले जाणारे प्रश्न",
    title: "सामान्य प्रश्न",
    items: [
      { q: "कोर्सची फी किती आहे?", a: "फी कोर्सनुसार बदलते. नवशिक्या पॅकेजेस परवडणाऱ्या किमतीत सुरू होतात — ताज्या किमती व ऑफर्ससाठी संपर्क करा." },
      { q: "प्रशिक्षण किती दिवसांचे असते?", a: "बहुतेक नवशिक्या कोर्स २१ दिवस चालतात, दररोज वैयक्तिक सत्रांसह. लवचिक प्लॅन उपलब्ध आहेत." },
      { q: "लायसन्स प्रक्रिया कशी असते?", a: "आम्ही संपूर्ण मदत करतो — लर्नर लायसन्स, कागदपत्र मदत, मॉक टेस्ट व अंतिम RTO चाचणी मार्गदर्शन." },
      { q: "वेळा काय आहेत?", a: "तुमच्या वेळापत्रकानुसार आम्ही आठवड्याचे ७ दिवस सकाळ ते संध्याकाळ बॅचेस देतो." },
      { q: "वाहने नेहमी उपलब्ध असतात का?", a: "होय, आम्ही मॅन्युअल व ऑटोमॅटिक अशा आधुनिक ड्युअल-कंट्रोल कारचा ताफा ठेवतो." },
    ],
  },
  contact: {
    tag: "संपर्क साधा",
    title: "तुमचा मोफत सल्ला बुक करा",
    name: "पूर्ण नाव",
    mobile: "मोबाईल नंबर",
    course: "कोर्स निवडा",
    time: "पसंतीची वेळ",
    message: "संदेश",
    submit: "विनंती पाठवा",
    success: "धन्यवाद! आम्ही लवकरच तुम्हाला कॉल करू.",
    morning: "सकाळ",
    afternoon: "दुपार",
    evening: "संध्याकाळ",
  },
  fab: {
    call: "कॉल",
    directions: "दिशा",
    whatsapp: "व्हॉट्सअ‍ॅप",
    trial: "ट्रायल बुक करा",
  },
  footer: {
    tagline: "पुण्यात सुरक्षित व आत्मविश्वासपूर्ण ड्रायव्हिंगसाठी तुमचा विश्वासू साथीदार.",
    quickLinks: "त्वरित दुवे",
    courses: "कोर्सेस",
    contact: "संपर्क",
    hours: "कार्यालयीन वेळा",
    hoursValue: "सोम – रवि: सकाळी ७:०० – रात्री ८:००",
    follow: "आम्हाला फॉलो करा",
    rights: "सर्व हक्क राखीव.",
  },
  langSelect: {
    heading: "आपली भाषा निवडा",
    mrTitle: "मराठी",
    mrDesc: "वेबसाइट पूर्णपणे मराठीत पाहा",
    mrBtn: "मराठीत सुरू करा",
    enTitle: "English",
    enDesc: "View the entire website in English",
    enBtn: "Continue in English",
  },
  loader: {
    name: "सनशाईन मोटर ड्रायव्हिंग स्कूल",
    tagline: "तुमच्या सुरक्षित ड्रायव्हिंग प्रवासाची सुरुवात",
  },
};
