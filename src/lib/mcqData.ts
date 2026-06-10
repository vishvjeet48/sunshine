export type MCQ = {
  cat: number; // index into categories
  en: { q: string; options: string[]; answer: number };
  mr: { q: string; options: string[]; answer: number };
};

export const MCQS: MCQ[] = [
  {
    cat: 0,
    en: { q: "At a roundabout, you should give way to traffic coming from?", options: ["Your left", "Your right", "Behind you", "Anywhere"], answer: 1 },
    mr: { q: "गोल चौकात (राउंडअबाउट) तुम्ही कोणत्या बाजूच्या वाहनाला रस्ता द्यावा?", options: ["तुमच्या डावीकडून", "तुमच्या उजवीकडून", "मागून", "कुठूनही"], answer: 1 },
  },
  {
    cat: 0,
    en: { q: "The maximum speed in a city zone for cars is generally?", options: ["80 km/h", "40-50 km/h", "100 km/h", "No limit"], answer: 1 },
    mr: { q: "शहरी भागात कारसाठी सामान्यतः कमाल वेग किती असतो?", options: ["८० किमी/ता", "४०-५० किमी/ता", "१०० किमी/ता", "मर्यादा नाही"], answer: 1 },
  },
  {
    cat: 1,
    en: { q: "A triangular sign with a red border usually indicates?", options: ["Mandatory order", "A warning / caution", "Information", "Parking"], answer: 1 },
    mr: { q: "लाल कडा असलेले त्रिकोणी चिन्ह सहसा काय दर्शवते?", options: ["अनिवार्य आदेश", "इशारा / सावधानता", "माहिती", "पार्किंग"], answer: 1 },
  },
  {
    cat: 1,
    en: { q: "A circular sign with a red border is a?", options: ["Warning sign", "Prohibitory / mandatory sign", "Guide sign", "Tourist sign"], answer: 1 },
    mr: { q: "लाल कडा असलेले वर्तुळाकार चिन्ह कोणते असते?", options: ["इशारा चिन्ह", "प्रतिबंधात्मक / अनिवार्य चिन्ह", "मार्गदर्शक चिन्ह", "पर्यटन चिन्ह"], answer: 1 },
  },
  {
    cat: 2,
    en: { q: "When should you wear a seatbelt?", options: ["Only on highways", "Always while driving", "Only at night", "Never needed"], answer: 1 },
    mr: { q: "सीटबेल्ट केव्हा लावावा?", options: ["फक्त हायवेवर", "वाहन चालवताना नेहमी", "फक्त रात्री", "कधीच गरज नाही"], answer: 1 },
  },
  {
    cat: 2,
    en: { q: "The safe following distance rule is the?", options: ["1-second rule", "3-second rule", "10-second rule", "No rule"], answer: 1 },
    mr: { q: "सुरक्षित अंतर राखण्याचा नियम कोणता?", options: ["१-सेकंद नियम", "३-सेकंद नियम", "१०-सेकंद नियम", "कोणताही नियम नाही"], answer: 1 },
  },
  {
    cat: 3,
    en: { q: "Where is parking generally NOT allowed?", options: ["Marked parking bay", "Near a corner / junction", "Open ground", "Designated lot"], answer: 1 },
    mr: { q: "सहसा पार्किंगला कुठे परवानगी नसते?", options: ["चिन्हांकित पार्किंग जागा", "कोपरा / चौकाजवळ", "मोकळ्या मैदानात", "नियुक्त जागा"], answer: 1 },
  },
  {
    cat: 3,
    en: { q: "Before reverse parking you must first check?", options: ["Radio volume", "Mirrors and surroundings", "Fuel gauge", "AC setting"], answer: 1 },
    mr: { q: "रिव्हर्स पार्किंग करण्यापूर्वी प्रथम काय तपासावे?", options: ["रेडिओचा आवाज", "आरसे आणि आजूबाजूचा परिसर", "इंधन गेज", "एसी सेटिंग"], answer: 1 },
  },
  {
    cat: 4,
    en: { q: "On a highway, the rightmost lane is meant for?", options: ["Slow vehicles", "Overtaking / faster traffic", "Parking", "Pedestrians"], answer: 1 },
    mr: { q: "हायवेवर सर्वात उजवी लेन कशासाठी असते?", options: ["हळू वाहनांसाठी", "ओव्हरटेक / वेगवान वाहतुकीसाठी", "पार्किंगसाठी", "पादचाऱ्यांसाठी"], answer: 1 },
  },
  {
    cat: 4,
    en: { q: "When tired on a long highway drive, you should?", options: ["Drive faster", "Take a rest break", "Drink coffee and continue", "Increase volume"], answer: 1 },
    mr: { q: "लांब हायवे प्रवासात थकवा आल्यास काय करावे?", options: ["वेगाने चालवा", "विश्रांती घ्या", "कॉफी पिऊन सुरू ठेवा", "आवाज वाढवा"], answer: 1 },
  },
  {
    cat: 5,
    en: { q: "A flashing amber/yellow traffic signal means?", options: ["Stop immediately", "Proceed with caution", "Go fast", "Reverse"], answer: 1 },
    mr: { q: "लुकलुकणारा पिवळा सिग्नल काय दर्शवतो?", options: ["ताबडतोब थांबा", "सावधगिरीने पुढे जा", "वेगाने जा", "मागे घ्या"], answer: 1 },
  },
  {
    cat: 5,
    en: { q: "To turn right, you should use the?", options: ["Left indicator", "Right indicator", "Hazard lights", "No signal"], answer: 1 },
    mr: { q: "उजवीकडे वळण्यासाठी कोणता इंडिकेटर वापरावा?", options: ["डावा इंडिकेटर", "उजवा इंडिकेटर", "हॅझार्ड लाइट्स", "इंडिकेटर नाही"], answer: 1 },
  },
];
