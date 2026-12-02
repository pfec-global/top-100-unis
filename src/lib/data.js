import { asset } from "./asset";

export const marqueeUniversities = [
  { src: asset("/all_uni/uni7.png"), name: "UNSW Sydney – 19th in the World", w: 464 },
  { src: asset("/all_uni/uni8.png"), name: "The University of Sydney – 28th in the World", w: 521 },
  { src: asset("/all_uni/uni3.png"), name: "Monash University – 31st in the World", w: 521 },
  { src: asset("/all_uni/uni14.png"), name: "Monash University Malaysia – 31st in the World", w: 481 },
  { src: asset("/all_uni/uni2.png"), name: "The University of Queensland – 40th in the World", w: 524 },
  { src: asset("/all_uni/uni12.png"), name: "The University of Manchester – 40th in the World", w: 342 },
  { src: asset("/all_uni/uni1.png"), name: "Australian National University – 45th in the World", w: 521 },
  { src: asset("/all_uni/uni9.png"), name: "The University of British Columbia – 45th in the World", w: 531 },
  { src: asset("/all_uni/uni10.png"), name: "University of Bristol – 57th in the World", w: 342 },
  { src: asset("/all_uni/uni11.png"), name: "University of Birmingham – 68th in the World", w: 342 },
  { src: asset("/all_uni/uni4.png"), name: "The University of Western Australia – 77th in the World", w: 521 },
  { src: asset("/all_uni/uni5.png"), name: "Adelaide University – 79th in the World", w: 521 },
  { src: asset("/all_uni/uni13.png"), name: "University of Glasgow – 80th in the World", w: 342 },
  { src: asset("/all_uni/uni6.png"), name: "University of Technology Sydney – 87th in the World", w: 521 },
];

export const destinations = [
  {
    id: "australia",
    country: "Australia",
    flag: asset("/country_flag/australia.png"),
    unis: [
      { src: asset("/au_uni/au_uni_1.png"), name: "Australian National University – 45th in the World" },
      { src: asset("/au_uni/au_uni_2.png"), name: "The University of Queensland – 40th in the World" },
      { src: asset("/au_uni/au_uni_3.png"), name: "Monash University – 31st in the World" },
      { src: asset("/au_uni/au_uni_4.png"), name: "The University of Western Australia – 77th in the World" },
      { src: asset("/au_uni/au_uni_5.png"), name: "Adelaide University – 79th in the World" },
      { src: asset("/au_uni/au_uni_6.png"), name: "University of Technology Sydney – 87th in the World" },
      { src: asset("/au_uni/au_uni_7.png"), name: "UNSW Sydney – 19th in the World" },
      { src: asset("/au_uni/au_uni_8.png"), name: "The University of Sydney – 28th in the World" },
    ],
  },
  {
    id: "uk",
    country: "United Kingdom",
    flag: asset("/country_flag/united%20kingdom.png"),
    unis: [
      { src: asset("/uk_uni/uk_uni_3.png"), name: "The University of Manchester – 40th in the World" },
      { src: asset("/uk_uni/uk_uni_1.png"), name: "University of Bristol – 57th in the World" },
      { src: asset("/uk_uni/uk_uni_2.png"), name: "University of Birmingham – 68th in the World" },
      { src: asset("/uk_uni/uk_uni_4.png"), name: "University of Glasgow – 80th in the World" },
    ],
  },
  // `half: true` — two consecutive half entries show as two separate cards side by side
  {
    id: "canada",
    country: "Canada",
    flag: asset("/country_flag/canada.png"),
    half: true,
    unis: [{ src: asset("/ca_uni/ca_uni.png"), name: "The University of British Columbia – 45th in the World", w: 345, h: 98 }],
  },
  {
    id: "malaysia",
    country: "Malaysia",
    flag: asset("/country_flag/malaysia.png"),
    half: true,
    unis: [{ src: asset("/my_uni/Monash-Malaysia.png"), name: "Monash University Malaysia – 31st in the World", w: 576, h: 198 }],
  },
];

export const benefits = [
  {
    title: ["Instant Profile Assessment", "& Expert Guidance"],
    text: "Our experts will help you understand the best choices that match your career aspirations. Apply and secure your visa with free expert guidance.",
  },
  {
    title: ["Personalised", "admission strategy"],
    text: "Get university and course recommendations aligned with your academic profile.",
  },
  {
    title: ["Expert-led", "application support"],
    text: "Get professional guidance at every stage of your application.",
  },
  {
    title: ["Zero Service fee", "for expert assistance"],
    text: "Eligible students receive complimentary end-to-end admission assistance.",
  },
];

export const steps = [
  {
    title: "Understand your profile",
    text: "We assess your academic background, strengths, qualifications and future ambitions to understand your admission possibilities.",
  },
  {
    title: "Identify the right opportunities",
    text: "We shortlist universities and courses based on your profile, entry requirements, career interests and preferred destinations.",
  },
  {
    title: "Build a strong application",
    text: "We guide you through application requirements, documentation and presenting your academic profile effectively.",
  },
  {
    title: "Navigate the admission process",
    text: "We assist with application submissions, offer management, next steps and relevant university requirements.",
  },
  {
    title: "Prepare for your next chapter",
    text: "From visa application guidance to pre-departure preparation, we support you as you get ready to study abroad.",
  },
];

export const testimonials = [
  {
    img: asset("/testimonial/1.jpg"),
    w: 2518,
    h: 3358,
    name: "Bin Yeamin",
    university: "Asia Pacific University of Technology & Innovation (APU)",
    country: "Malaysia",
    subject: "Bachelor of IT",
    scholarship: "30% Merit Scholarship",
    intake: "November 2026",
    college: "Dhaka Residential Model College",
    quote:
      "I received my Malaysia student visa for Asia Pacific University in a very short time. Thank you PFEC Global, Dhanmondi branch, and especially Sharmin Akhter Nisha Apu, who handled everything from A to Z and answered every question with a smile. For anyone interested in Malaysia, visiting PFEC Global is practically a must.",
  },
  {
    img: asset("/testimonial/2.jpg"),
    w: 1200,
    h: 1600,
    name: "Al Mamun",
    university: "Thomas More University of Applied Sciences",
    country: "Belgium",
    subject: "Bachelor in Electronics-ICT",
    scholarship: null,
    intake: "September 2026",
    college: "Narsingdi Polytechnic Institute, Narsingdi",
    quote:
      "After my Diploma in Engineering and IELTS, I was confused about which university and subject to choose. Alhamdulillah, I have received my Belgium student visa. Sabrina Apu and PFEC Global Uttara made this journey smooth. I highly recommend the PFEC Global Uttara branch.",
  },
  {
    img: asset("/testimonial/3.jpg"),
    w: 1204,
    h: 1600,
    name: "Sultana Razia Sara",
    university: "University of Hull",
    country: "UK",
    subject: "BEng Biomedical Engineering with International Year One",
    scholarship: "GBP 6,480 Scholarship",
    intake: "September 2026",
    college: "Rajuk Uttara Model College",
    quote:
      "Alhamdulillah, I have received my UK student visa for the University of Hull, along with a GBP 6,480 scholarship! Sincere thanks to PFEC Global and Urmi Apu for their exceptional support. Their help made my journey completely smooth and stress-free. I highly recommend PFEC Global to anyone planning to study abroad.",
  },
  {
    img: asset("/testimonial/4.png"),
    w: 1088,
    h: 1445,
    name: "Md Saiful Islam",
    university: "University of Tasmania",
    country: "Australia",
    subject: "Bachelor of Engineering (Specialisation) with Honours",
    scholarship: "30% Tasmanian International Merit Scholarship",
    intake: "February 2027",
    college: "Dhaka Polytechnic Institute",
    quote:
      "I came to know about PFEC from my cousin in Melbourne. From day one, PFEC was so helpful to me. Saiful Bhai and PFEC Global helped me a lot to ease my path to becoming a student of the University of Tasmania. If you are planning to study abroad, I highly recommend PFEC Global.",
  },
  {
    img: asset("/testimonial/5.jpg"),
    w: 3072,
    h: 4080,
    name: "Md Abu Safian",
    university: "University of Wollongong Malaysia",
    country: "Malaysia",
    subject: "Bachelor of Business (Hons)",
    scholarship: null,
    intake: "October 2026",
    college: "Cephalon International School",
    quote:
      "I got my e-visa recently and I am going to the University of Wollongong Malaysia for my bachelor's. I found PFEC through my cousin and Facebook, where I saw many reviews from their students. Special thanks to Moyin Bhai for his guidance and professionalism. I would definitely recommend PFEC.",
  },
];

export const avatars = [
  asset("/avater/avatwe1.png"),
  asset("/avater/avater2.png"),
  asset("/avater/avater3.png"),
  asset("/avater/avater4.png"),
];

export const lifeBenefits = [
  {
    title: "Learn alongside the world's best",
    text: "Experience new perspectives, academic challenges and learning environments that push you to think bigger.",
  },
  {
    title: "Build a global network",
    text: "Connect with students, academics and professionals from different parts of the world.",
  },
  {
    title: "Open doors to new career possibilities",
    text: "Develop knowledge, practical skills and international exposure that can support your future career ambitions.",
  },
  {
    title: "Grow beyond the classroom",
    text: "Experience different cultures, become more independent and develop the confidence to navigate a global environment.",
  },
];

export const documents = [
  { label: "Academic documents & transcripts", icon: "cap" },
  { label: "Passport", icon: "passport" },
  { label: "Certificates", icon: "certificate" },
  { label: "IELTS/PTE certificate (if available)", icon: "monitor" },
  { label: "Job experience certificate (if any)", icon: "briefcase" },
];

export const audience = [
  { img: asset("/avater/avatwe1.png"), label: ["Students Planning", "to Study Abroad"] },
  { img: asset("/avater/avater3.png"), label: ["Students Preparing for IELTS,", "PTE, or Other English Tests"] },
  { img: asset("/avater/avater4.png"), label: ["Students Looking for", "Scholarships"] },
  { img: asset("/avater/avater2.png"), label: ["Parents Seeking", "Reliable Guidance"] },
];
