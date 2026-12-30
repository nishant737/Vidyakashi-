// Facts about Alva's institutions, taken from official / news sources (checked Dec 2026).
// Keep these accurate and update when new results are announced.

export const alvasSchool = {
  name: "Alva's English Medium High School",
  shortName: "Alva's High School",
  place: "Moodubidire (Moodbidri), Dakshina Kannada",
  website: "https://alvasschools.com/alvas-english-medium-high-school/",
  address: {
    street: "Vivekanandanagara, Puthige Sampige Post",
    locality: "Moodubidire",
    region: "Karnataka",
    postalCode: "574227",
  },
  phone: "+91 77602 72525",
  email: "ao-schools@alvas.org",
  syllabus: "NCERT",
  started: 2011,
  students: "2,500",
  teachers: "85",
  maxClassSize: 35,
  timings: "9:00 AM – 4:00 PM",
};

export const alvasPu = {
  name: "Alva's Pre-University College",
  website: "https://alvaspucollege.org",
};

export const nudisiri = {
  name: "Alva's Nudisiri",
  combinedName: "Alva's Nudisiri-Virasat",
  dates: "6 – 10 January 2027",
  place: "Moodbidri",
  nudisiriEdition: "17th",
  /** Reports differ on the Virasat edition (31st or 32nd), so the site does not state it. */
  theme: "Kannada Manassu: Bhavishyada Kanasu",
  website: "https://alvas.org",
  /** Delegate registration opened 5-6 Dec 2026 (Udayavani, 6 Dec 2026). Public entry is free. */
  delegateFee: "₹500",
  registrationUrl: "https://nudisiri.alvas.org/#portal",
  registrationPhone: "81477 21532",
  registrationSource: "https://udayavani.com/dakshina-kannada-news/alvas-nudisiri-virasat-2027-delegate-registration-begins-319603",
  /** Udayavani, 8 Oct 2026. */
  president: "Dr. Narahalli Balasubrahmanya",
  inaugurator: "Vishweshwar Bhat",
  programmeSource: "https://udayavani.com/karnataka/alvas-nudisiri-virasat-2027-five-day-national-cultural-festival-to-be-held-in-moodbidri-from-january-6-to-10-274367?lang=en",
  /** Udayavani, 12 Dec 2026. */
  vidyarthisiri: { inaugurator: "T.S. Nagabharana", president: "Vishnupriya of Alva's Central School", source: "https://udayavani.com/karnataka/moodbidri-t-s-nagabharana-to-inaugurate-alvas-vidyarthisiri-2027-literary-conference-982887?lang=en" },
  /** Udayavani, 26 Dec 2026. Presented at the Virasat opening, 6 Jan, 5.30-7 pm. */
  virasatAward: { name: "Alva's Virasat Award 2027", recipients: ["Pandit Vishwa Mohan Bhatt", "Patla Satish Shetty"], prize: "₹1 lakh", source: "https://udayavani.com/karnataka/alvas-virasat-2027-pandit-vishwa-mohan-bhatt-patla-satish-shetty-to-receive-awards-588265?lang=en" },
  /** Star of Mysore, 22 Dec 2026. */
  award: { name: "Alva's Nudisiri Honorary Award 2027", recipient: "Dr. S.P. Yoganna", source: "https://starofmysore.com/dr-s-p-yoganna-to-receive-alvas-nudisiri-award/" },
  source: "https://newskarnataka.com/mangaluru/alvas-nudisiri-virasat-to-be-held-in-moodbidri-from-january-6-to-10/09102026/",
};

export const alvasFoundation = {
  name: "Alva's Education Foundation",
  website: "https://alvas.org",
  founded: 1995,
  founder: "Dr. M. Mohan Alva",
  /** Groups the foundation says receive free education with boarding and lodging. */
  adoptionScheme: [
    "Meritorious students",
    "Physically challenged students",
    "Students with cultural or sports talent",
    "Students from the Koraga and other selected tribes",
    "Students from Mijar village and the local area",
  ],
  artsCentres: [
    { name: "Deemkita Yakshagana Adhyayana Kendra", focus: "Yakshagana, the folk theatre of coastal Karnataka" },
    { name: "Lalithakala Adhyayana Kendra", focus: "Bharatanatyam, Carnatic music and painting" },
    { name: "Ranga Adhyayana Kendra", focus: "Drama and theatre" },
  ],
  visionSource: "https://alvascollege.org/about/foundation/vision/",
  aboutSource: "https://alvasschools.com/about/",
};

/** Olympians linked to Alva's, as reported by The Tribune (19 July 2021). */
export const alvasOlympians = {
  source: "https://www.tribuneindia.com/news/schools/from-atlanta-to-tokyo-this-karnataka-institute-has-sent-7-olympians-285380",
  athletes: [
    { name: "Satheesha Rai", sport: "Weightlifting", games: "Atlanta 1996" },
    { name: "MR Poovamma", sport: "Athletics", games: "Beijing 2008, Rio 2016" },
    { name: "Dharun", sport: "Athletics", games: "Rio 2016" },
    { name: "Mohan Kumar", sport: "Athletics", games: "Rio 2016" },
    { name: "Ashwini Akkunji", sport: "Athletics", games: "Rio 2016" },
    { name: "Shubha Venkateshan", sport: "Athletics", games: "Tokyo 2020" },
    { name: "Dhanalakshmi Shekar", sport: "Athletics", games: "Tokyo 2020" },
  ],
};

/** SSLC highlights for Alva's schools, from news reports. */
export const alvasSslc = {
  /** The Mangalore Today domain was later taken over by a spam site, so these link the archived copy. */
  /** Karnataka SSLC 2026, results announced 23 April 2026 (Mangalore Today, 24 April 2026). */
  y2026: {
    statePass: "94.1%",
    dkPass: "98.40%",
    alvasTopper: { name: "Shadhvi P V", school: "Alva's School, Moodbidri", marks: 622 },
    source: "https://web.archive.org/web/20260424054903/https://www.mangaloretoday.com/main/SSLC-2026-results-Dakshina-Kannada-tops-Karnataka-with-98-40-Udupi-student-scores-perfect-625.html",
    taluk: "https://newskarnataka.com/mangaluru/moodabidri-tops-dakshina-kannada-in-sslc-2026-sullia-second/26042026",
  },
  /** SSLC 2018 (Daijiworld, 9 May 2018). */
  y2018: {
    topper: { name: "Pranshula Prashanth", school: "Alva's English Medium School", marks: 624, rank: "State 2nd rank, district 1st" },
    above600: 46,
    combinedPass: "98.66%",
    source: "https://www.daijiworld.com/news/newsDisplay.aspx?newsID=508753",
  },
};

/** SSLC results of the high school's first five batches, from the school website. */
export const sslcFirstBatches = [
  { year: "2011-12", students: 8, pass: "100%", top: "574" },
  { year: "2012-13", students: 39, pass: "100%", top: "612" },
  { year: "2013-14", students: 69, pass: "100%", top: "612" },
  { year: "2014-15", students: 136, pass: "100%", top: "618" },
  { year: "2015-16", students: 251, pass: "100%", top: "618" },
];

/** Alva's II PUC state rank holders in 2025 (Alva's PU College). */
export const pu2025RankHolders = {
  source: "https://alvaspucollege.org/blog/who-secured-the-top-ranks-in-karnataka-2nd-puc-2025/",
  students: [
    { name: "Bindu Navale", stream: "Science", marks: 598 },
    { name: "Vijet G Gowda", stream: "Science", marks: 598 },
    { name: "Raja Yadu V Yadav", stream: "Science", marks: 598 },
    { name: "Pranay B. Alagouda", stream: "Commerce", marks: 597 },
  ],
};

/** Dated news and milestones for the "Alva's in 2026" timeline. Newest first. */
export const alvasNews = [
  {
    date: "6-10 Jan 2027",
    title: "Alva's Nudisiri-Virasat 2027: delegate registration open",
    text: "The 17th Nudisiri and Alva's Virasat run together for five days at Vidyagiri, with Vidyarthisiri for students on 8 January and Yuvasiri on 9 January. Public entry is free; delegates who want five days of stay and meals register online for ₹500.",
    source: { label: "Udayavani, 6 Dec 2026", url: "https://udayavani.com/dakshina-kannada-news/alvas-nudisiri-virasat-2027-delegate-registration-begins-319603" },
    upcoming: true,
  },
  {
    date: "Dec 2026",
    title: "Alva's are overall state weightlifting champions",
    text: "At the State Weightlifting Championship in Davangere, Alva's College won the overall team title, finishing first in the U-17 boys', U-17 girls', U-20 girls' and women's categories. Maithri and Monisha won Best Lifter awards.",
    source: { label: "Udayavani, 29 Dec 2026", url: "https://udayavani.com/karnataka/alvas-wins-overall-championship-at-state-weightlifting-competition-582756?lang=en" },
  },
  {
    date: "29 Dec 2026",
    title: "Radio Alva's 88.4 FM, the foundation's community radio station",
    text: "The station was scheduled to be inaugurated on 29 December at the Kuvempu Auditorium of Alva's College by Star Sports Kannada presenter Reena D'Souza, with Dr. M. Mohan Alva presiding.",
    source: { label: "Vartha Bharati, 28 Dec 2026", url: "https://english.varthabharati.in/karavali/radio-alvas-884-fm-to-be-inaugurated-in-moodbidri-on-december-29-2302330" },
  },
  {
    date: "Dec 2026",
    title: "Amrutha Mohanotsava: Dr. M. Mohan Alva's 75th birthday to fund healthcare",
    text: "The celebration aims to raise ₹16 crore for about 10,000 free dialysis treatments a year for poorer kidney patients and a palliative care hospital. The main event is on 13 February 2027.",
    source: { label: "The Hans India, 29 Dec 2026", url: "https://thehansindia.com/news/cities/bengaluru/dr-mohan-alvas-75th-birthday-to-champion-rs-16-crore-healthcare-mission-1157128" },
  },
  {
    date: "26 Dec 2026",
    title: "Virasat Award 2027 for Pandit Vishwa Mohan Bhatt and Patla Satish Shetty",
    text: "The Grammy-winning Mohan Veena maestro and the Yakshagana bhagavata will each receive ₹1 lakh, a citation and a memento at the Virasat opening on 6 January.",
    source: { label: "Udayavani, 26 Dec 2026", url: "https://udayavani.com/karnataka/alvas-virasat-2027-pandit-vishwa-mohan-bhatt-patla-satish-shetty-to-receive-awards-588265?lang=en" },
  },
  {
    date: "26 Dec 2026",
    title: "Alva's win the state ball badminton double for the 21st time",
    text: "Representing Dakshina Kannada at the state pre-university ball badminton tournament in Ballari, Alva's boys beat Hassan 2-0 and Alva's girls beat Bengaluru South 2-1.",
    source: { label: "Udayavani, 26 Dec 2026", url: "https://udayavani.com/karnataka/alvas-teams-win-double-titles-at-state-level-ball-badminton-tournament-797067?lang=en" },
  },
  {
    date: "Dec 2026",
    title: "Christmas at Alva's: 8,000 people and 350 student carol singers",
    text: "Archbishop Emeritus Bernard Blasius Moras of Bengaluru was chief guest at the foundation's Christmas celebration in the Vidyagiri auditorium, where about 350 students sang carols and staged a live Nativity scene.",
    source: { label: "Pingara, 23 Dec 2026", url: "https://pingara.com/english-news/christmas-spiriit-comes-alive-at-alvas-with-8000-participants-and-350-student-carol-singers/" },
  },
  {
    date: "22 Dec 2026",
    title: "Dr. S.P. Yoganna to receive the Alva's Nudisiri Award 2027",
    text: "The Mysuru medical writer and Suyog Hospital chairman, author of more than 90 works of Kannada medical literature, will receive the Alva's Nudisiri Honorary Award (₹25,000) on 9 January at Vidyagiri.",
    source: { label: "Star of Mysore, 22 Dec 2026", url: "https://starofmysore.com/dr-s-p-yoganna-to-receive-alvas-nudisiri-award/" },
  },
  {
    date: "19 Dec 2026",
    title: "Alva's PU College girls win 11 medals at the state meet",
    text: "At the state PU girls' athletics meet in Vijayapura, Alva's PU College won 5 gold, 2 silver and 4 bronze medals, including Bhanavi's 200 m and 400 m double and the 4x400 m relay; eight athletes qualified for nationals.",
    source: { label: "Udayavani, 19 Dec 2026", url: "https://udayavani.com/karnataka/alvas-pu-college-athletes-win-11-medals-at-state-level-athletics-meet-699656?lang=en" },
  },
  {
    date: "19 Dec 2026",
    title: "District Scouts and Guides sports meet in Moodbidri",
    text: "Dr. M. Mohan Alva, also Chief Commissioner of Bharat Scouts and Guides for Dakshina Kannada, opened the district-level sports meet at Swarajya Maidan, organised with Alva's Education Foundation.",
    source: { label: "Udayavani, 19 Dec 2026", url: "https://udayavani.com/karnataka/scouts-and-guides-sports-meet-provides-a-platform-to-showcase-students-talents-dr-m-mohan-alva-413964?lang=en" },
  },
  {
    date: "12 Dec 2026",
    title: "Vidyarthisiri 2027: T.S. Nagabharana to inaugurate, Alva's student to preside",
    text: "The students' literary conference on 8 January will be opened by the film director T.S. Nagabharana and presided over by Vishnupriya of Alva's Central School, at the Na. D'Souza Auditorium, Vidyagiri.",
    source: { label: "Udayavani, 12 Dec 2026", url: "https://udayavani.com/karnataka/moodbidri-t-s-nagabharana-to-inaugurate-alvas-vidyarthisiri-2027-literary-conference-982887?lang=en" },
  },
  {
    date: "Dec 2026",
    title: "New CBSE building and hostel under construction",
    text: "At the Alva's Kindergarten annual day, Dr. M. Mohan Alva said a new CBSE building and hostel are being built, an ICSE building is planned for next year, foundation classes for competitive exams start from Class 6, and admission needs no recommendation.",
    source: { label: "Udayavani, 5 Dec 2026", url: "https://udayavani.com/karnataka/alvas-prioritises-nurturing-responsible-and-value-driven-citizens-alongside-academic-education-dr-m-mohan-alva-005552?lang=en" },
  },
  {
    date: "Dec 2026",
    title: "Alva's English Medium School annual day 2026-27",
    text: "Dr. P.V. Bhandary of Dr. A.V. Baliga Memorial Hospital, Udupi opened the annual day on the Krishisiri stage at Vidyagiri, urging parents not to compare children and to limit mobile phone use.",
    source: { label: "Varthabharati, 4 Dec 2026", url: "https://www.varthabharati.in/dakshinakannada/alvas-english-medium-school-anniversary-2295944" },
  },
  {
    date: "Nov 2026",
    title: "Waste management knowledge centre planned for the campus",
    text: "At a Hasiru Samvada programme on 'Waste to Wealth', the foundation said it will set up a waste management knowledge centre at Moodbidri and send students to Indore on a field study.",
    source: { label: "Udayavani, 16 Nov 2026", url: "https://udayavani.com/karnataka/alvas-education-foundation-to-establish-waste-management-knowledge-centre-in-moodbidri-303686?lang=en" },
  },
  {
    date: "25-26 Nov 2026",
    title: "Ninasam theatre festival at Alva's",
    text: "Alva's Rangadhyayana Kendra hosted two free evenings of Kannada theatre at the V.S. Acharya Auditorium: Paduka Kireeti on 25 November and Kola on 26 November.",
    source: { label: "Pingara", url: "https://pingara.com/kannada-news/neenasam-theatre-festival-at-alvas-on-nov-25-and-26/" },
  },
  {
    date: "Nov 2026",
    title: "Alva's School are state U-17 athletics champions",
    text: "At the state school athletics meet at Sri Kanteerava Stadium, Bengaluru (1-3 November), Alva's School won the overall, boys' and girls' titles with 26 medals (11 gold), and 12 athletes qualified for the national school meet in Madhya Pradesh.",
    source: { label: "Pingara, 6 Nov 2026", url: "https://pingara.com/kannada-news/26-medals-for-alvas-school-12-athletes-qualify-for-national-level/" },
  },
  {
    date: "Oct 2026",
    title: "74 medals and 15 records at the district athletics meet",
    text: "Alva's School athletes won 35 gold, 31 silver and 8 bronze medals at the Dakshina Kannada U-14 and U-17 meet, taking the U-14 boys', U-17 boys' and U-17 girls' team titles.",
    source: { label: "Udayavani, 29 Oct 2026", url: "https://udayavani.com/karnataka/alvas-school-dominates-dakshina-kannada-district-athletics-74-medals-15-records-377687?lang=en" },
  },
  {
    date: "Sep 2026",
    title: "26 medals at the South Zone Junior Athletics",
    text: "Alva's athletes won 26 medals and set five meet records at the championship in Puducherry.",
    source: { label: "Udayavani", url: "https://udayavani.com/karnataka/alvas-athletes-win-26-medals-set-five-new-meet-records-466181?lang=en" },
  },
  {
    date: "Aug 2026",
    title: "Alva's Pragati 2026 job fair: 2,394 on-the-spot offers",
    text: "The 16th edition of the free two-day job fair at the Vidyagiri campus drew 15,539 job seekers and 332 companies.",
    source: { label: "Vaibhav News", url: "https://www.vaibhavnews.com/2026/08/2026-15539-2394.html" },
  },
  {
    date: "Jul 2026",
    title: "150 MBBS seats approved for a new Alva's medical college",
    text: "The National Medical Commission approved 150 MBBS seats from 2026-27 for Alva's Institute of Medical Sciences and Research Center on the Mijar campus.",
    source: { label: "Mega Media News", url: "https://megamedianews.com/milestone-achievement-national-medical-commission-approves-150-mbbs-seats-for-alvas-medical-college-moodbidri-from-academic-year-2026-27/" },
  },
  {
    date: "May 2026",
    title: "Yakshadhruva Mahaposaka Award for Dr. M. Mohan Alva",
    text: "Udayavani reported the award to the founder, with Polya receiving the Yakshadhruva Patla Award.",
    source: { label: "Udayavani", url: "https://udayavani.com/karnataka/dr-mohan-alva-conferred-yakshadhruva-mahaposaka-award-polya-honoured-with-yakshadhruva-patla-award-572892?lang=en" },
  },
  {
    date: "Apr 2026",
    title: "622/625 in SSLC, and Moodabidri tops the district",
    text: "Shadhvi P V of Alva's School scored 622, as Dakshina Kannada ranked first in Karnataka.",
    source: { label: "Mangalore Today, 24 Apr 2026 (archived copy)", url: "https://web.archive.org/web/20260424054903/https://www.mangaloretoday.com/main/SSLC-2026-results-Dakshina-Kannada-tops-Karnataka-with-98-40-Udupi-student-scores-perfect-625.html" },
  },
  {
    date: "Apr 2026",
    title: "II PUC state first rank in Commerce",
    text: "Disha of Alva's College, Moodbidri scored a perfect 600 out of 600.",
    source: { label: "Daijiworld", url: "https://www.daijiworld.com/news/newsDisplay?newsID=1311438" },
  },
  {
    date: "Mar 2026",
    title: "FRAV Fellowship for Dr. M. Mohan Alva",
    text: "The Rashtriya Ayurveda Vidyapeeth, under the Ministry of AYUSH, honoured his work in Ayurveda at its convocation at Banaras Hindu University.",
    source: { label: "The Hans India", url: "https://www.thehansindia.com/karnataka/ayurveda-educationist-conferred-frav-fellowship-1058113" },
  },
];

export const guideUpdated = "30 December 2026";
/** Same date in ISO format, for structured data and the sitemap. Update both together. */
export const guideUpdatedISO = "2026-12-30";

/** Upcoming events, described as schema.org Events. Remove or update them once they have passed. */
export const alvasEvents = [
  {
    name: "Alva's Nudisiri-Virasat 2027",
    description: "The 17th Alva's Nudisiri literary festival and Alva's Virasat cultural festival, held together on the theme 'Kannada Manassu: Bhavishyada Kanasu'.",
    startDate: "2027-01-06",
    endDate: "2027-01-10",
    venue: "Vidyagiri campus, Moodbidri",
    free: true,
    source: "https://nudisiri.alvas.org/",
  },
];

/** Hostel and residential facts. Only what official pages or news reports state. */
export const alvasHostel = {
  /** The Tribune (IANS), 19 July 2021: Dr. M. Mohan Alva, foundation-wide figures. */
  residents: "18,000",
  totalStudents: "20,000",
  campusAcres: 200,
  campuses: 3,
  athletesAdoptedPerYear: "600-700",
  tribuneSource: "https://www.tribuneindia.com/news/schools/from-atlanta-to-tokyo-this-karnataka-institute-has-sent-7-olympians-285380",
  /** From the high school's website. */
  schoolFacts: [
    "A hostel is listed among the main facilities of Alva's Schools",
    "Separate hostels for boys and girls, with free food, accommodation and coaching for sports-quota students",
    "24×7 medical facility on campus",
    "Transport available, and a special fee concession for local students",
  ],
  schoolSource: "https://alvasschools.com/alvas-english-medium-high-school/",
  /** From the facilities page of Alva's PU College (checked 30 Dec 2026). Always label these as the PU College's. */
  pu: {
    totalSeats: "11,109",
    boysSeats: "6,521",
    girlsSeats: "4,588",
    facts: [
      "One warden for each floor, plus supervisors",
      "A mess and kitchen in each hostel",
      "Hostel medical unit with resident doctors, and a rest room for unwell students",
      "Student welfare officers who follow each student's health and academic progress",
      "24×7 electricity, water and hot water",
      "Daily housekeeping, and a paid laundry service",
    ],
    source: "https://alvaspucollege.org/facilities/",
  },
  /** Udayavani, 5 Dec 2026. */
  newHostel: "A new CBSE school building and hostel are under construction (December 2026)",
  newHostelSource: "https://udayavani.com/karnataka/alvas-prioritises-nurturing-responsible-and-value-driven-citizens-alongside-academic-education-dr-m-mohan-alva-005552?lang=en",
};
