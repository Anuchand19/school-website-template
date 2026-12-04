// School website template — Institutional Configuration & Content Data Model
// Replace every placeholder value in SCHOOL_CONFIG with your school's own details.

export const SCHOOL_CONFIG = {
  name: "School Name",
  shortName: "School Name",
  fullName: "School Name Higher Secondary School",
  tagline: "Excellence Through Education",
  subtagline: "An education built around curiosity, character and the confidence to explore what comes next.",
  logo: "/placeholder-logo.svg",
  location: "Your City, Your State, India",
  locationBadge: "Your City, Your State",
  estYear: "2000",
  cityCountry: "Your City, India",
  locationFull: "Your City, Your State, India",
  fullAddress: "123, School Road, Your Area, Your City, Your State 000000",
  phone: "+91 98765 43210",
  phoneAlt: "+91 98765 43211",
  email: "hello@yourschool.edu",
  admissionsEmail: "hello@yourschool.edu",
  website: "",
  established: "2000",
  board: "State Board",
  classesOffered: "Pre-KG to Std XII",
  management: "Private Unaided (Recognised)",
  medium: "English",
  hours: "Monday – Saturday 9:30 AM – 5:00 PM · Sunday Closed",
  isDemoNotice: "School Name · Excellence Through Education",
  philosophy: "Learning should give students the confidence to ask better questions, explore their interests and contribute meaningfully to the world around them.",
  stats: [
    { value: "2000", label: "ESTABLISHED", sub: "Private, recognised school" },
    { value: "Pre-KG–XII", label: "CLASSES", sub: "Pre-Primary to Std XII" },
    { value: "State Board", label: "AFFILIATION", sub: "State Board of Secondary Education" }
  ]
};

// Re-export as SCHOOL_INFO for backward compatibility
export const SCHOOL_INFO = SCHOOL_CONFIG;

// 5 Institutional Values for About Page
export const INSTITUTIONAL_VALUES = [
  {
    id: "curiosity",
    name: "Curiosity",
    short: "01",
    tagline: "Learning starts with wondering why.",
    description: "Students are encouraged to explore their interests, ask thoughtful questions and see learning as an ongoing adventure of discovery.",
    quote: "Questions are the beginning of all meaningful learning."
  },
  {
    id: "character",
    name: "Character",
    short: "02",
    tagline: "Doing the right thing when nobody is looking.",
    description: "Integrity, kindness and accountability form the foundation of how our students treat one another and interact with the wider world.",
    quote: "Character is built through everyday decisions and habits."
  },
  {
    id: "respect",
    name: "Respect",
    short: "03",
    tagline: "Valuing different perspectives, backgrounds and experiences.",
    description: "We listen generously, communicate with empathy and celebrate the diverse viewpoints and traditions within our school community.",
    quote: "Respect begins with the humility to listen carefully to others."
  },
  {
    id: "courage",
    name: "Courage",
    short: "04",
    tagline: "Trying new things and learning from mistakes.",
    description: "Growth requires stepping into unfamiliar territory, testing new ideas, asking for help, and treating setbacks as necessary steps forward.",
    quote: "The courage to try is where genuine confidence is formed."
  },
  {
    id: "community",
    name: "Community",
    short: "05",
    tagline: "Growing together and supporting one another.",
    description: "A school thrives when students, educators and families collaborate with mutual trust, shared responsibility and genuine care.",
    quote: "We learn best in a community where everyone belongs."
  }
];

// Three Core Pillars for Homepage
export const PILLARS = [
  {
    number: "01",
    title: "CURIOSITY",
    subtitle: "Inquiry without boundaries",
    description: "Questions are the beginning of meaningful learning. Students are encouraged to investigate, experiment and look beyond the obvious.",
    image: "/images/placeholder.svg"
  },
  {
    number: "02",
    title: "CHARACTER",
    subtitle: "Ethical agency & empathy",
    description: "Learning is also about how we treat others, respond to challenges and contribute to the communities around us.",
    image: "/images/placeholder.svg"
  },
  {
    number: "03",
    title: "CAPABILITY",
    subtitle: "Turning ideas into action",
    description: "Students develop the knowledge, skills and confidence to turn ideas into action across academic disciplines and real-world challenges.",
    image: "/images/placeholder.svg"
  }
];

// Academics Stages (The 4 V4 Learning Stages)
export const ACADEMIC_DIVISIONS = [
  {
    id: "early-years",
    title: "EARLY YEARS",
    navLabel: "EARLY YEARS",
    subtitle: "Curiosity, Movement & Discovery",
    ageRange: "Ages 3 – 5",
    grades: "Pre-KG – UKG",
    focus: "Play, Language, Early numeracy, Social development, Creative exploration",
    description: "The early years are built around curiosity, movement, conversation and discovery.",
    learningApproach: "Children learn through structured play, storytelling, sensory exploration and hands-on investigation. Educators foster natural curiosity and early language development in warm, welcoming classrooms.",
    coreSubjects: [
      "Early Literacy & Storytelling",
      "Foundational Numeracy & Patterning",
      "Sensory & Nature Exploration",
      "Creative Arts & Music",
      "Social-Emotional Development",
      "Physical Movement & Motor Skills"
    ],
    activities: [
      "Play-based discovery in the school grounds",
      "Sensory water and sand investigation",
      "Collaborative block and model building",
      "Daily circle reflection and expressive arts"
    ],
    environment: "Bright classrooms with child-height materials, dedicated outdoor play spaces, and cozy reading corners.",
    image: "/images/placeholder.svg"
  },
  {
    id: "primary",
    title: "PRIMARY",
    navLabel: "PRIMARY",
    subtitle: "Foundational Mastery & Broad Inquiry",
    ageRange: "Ages 6 – 10",
    grades: "Std I – V",
    focus: "Literacy, Numeracy, Science, Languages, Arts, Physical education",
    description: "Students develop strong foundations while beginning to make connections across different areas of learning.",
    learningApproach: "Curiosity is channeled into structured inquiry. Students build solid mathematical reasoning, reading fluency, scientific inquiry habits, and expressive communication through project work and collaborative investigations.",
    coreSubjects: [
      "English Language & Literature",
      "Second Language",
      "Conceptual Mathematics",
      "Inquiry Science & Nature Studies",
      "Social Studies & General Awareness",
      "Visual Arts, Music & Physical Education"
    ],
    activities: [
      "Hands-on science activities",
      "Creative writing and storytelling workshops",
      "Reading and library time",
      "Games and physical education"
    ],
    environment: "Light-filled classrooms with writeable surfaces, class mini-libraries, and immediate access to outdoor green courtyards.",
    image: "/images/placeholder.svg"
  },
  {
    id: "middle-school",
    title: "MIDDLE SCHOOL",
    navLabel: "MIDDLE SCHOOL",
    subtitle: "Ownership, Research & Problem Solving",
    ageRange: "Ages 11 – 13",
    grades: "Std VI – VIII",
    focus: "Independent learning, Research, Problem solving, Collaboration, Technology, Creative expression",
    description: "Students begin taking greater ownership of their learning and exploring more complex questions.",
    learningApproach: "Subject specialists guide students through laboratory sciences, analytical reading, historical research, and computational thinking, helping young people develop independent work habits and personal voice.",
    coreSubjects: [
      "Integrated Sciences (Physics, Chemistry, Biology)",
      "Algebra, Geometry & Applied Mathematics",
      "English & Second Language Literature",
      "History, Civics & Geography",
      "Computer Science",
      "Arts, Music & Physical Education"
    ],
    activities: [
      "Science and mathematics clubs",
      "Debate and elocution",
      "Music, dance and drama",
      "Athletics and team games"
    ],
    environment: "Science and computer laboratories, design and activity rooms, collaborative study spaces, and quiet reading areas.",
    image: "/images/placeholder.svg"
  },
  {
    id: "secondary",
    title: "SECONDARY & HIGHER SECONDARY",
    navLabel: "SECONDARY",
    subtitle: "Depth, Independence & Perspective",
    ageRange: "Ages 14 – 18",
    grades: "Std IX – XII",
    focus: "Secondary & Higher Secondary, Research, Career exploration, Leadership",
    description: "Std IX–X follow the Secondary curriculum and Std XI–XII the Higher Secondary curriculum of the State Board.",
    learningApproach: "Seminars, advanced subject coursework, independent study, and career guidance prepare students for the board examinations and for higher studies.",
    coreSubjects: [
      "Advanced Mathematics & Statistics",
      "Physics, Chemistry, Biology",
      "Computer Science",
      "Commerce, Accountancy & Economics",
      "English & Second Language Literature",
      "Social Science & General Studies"
    ],
    activities: [
      "Student council and leadership roles",
      "Community and environmental activities",
      "Sports and cultural events",
      "Career guidance for higher studies"
    ],
    environment: "Seminar rooms, quiet study areas, science and computer laboratories, and a college and career guidance corner.",
    image: "/images/placeholder.svg"
  }
];

// Academic Philosophy / "How We Teach" - 4 Editorial Blocks (ASK, EXPLORE, CREATE, REFLECT)
export const ACADEMIC_PHILOSOPHY_BLOCKS = [
  {
    id: "ask",
    step: "01",
    title: "ASK",
    headline: "Students begin with questions.",
    description: "Every meaningful inquiry begins with curiosity. Students are taught to look beneath the surface, question initial assumptions, and formulate problems clearly before jumping to answers."
  },
  {
    id: "explore",
    step: "02",
    title: "EXPLORE",
    headline: "They investigate ideas through different perspectives.",
    description: "Students gather evidence, test ideas against data, examine multiple viewpoints, and read widely to build deep conceptual understanding across disciplines."
  },
  {
    id: "create",
    step: "03",
    title: "CREATE",
    headline: "They apply knowledge through projects and experiences.",
    description: "Knowledge becomes real when put into practice. Students design prototypes, write papers, create artwork, conduct experiments, and collaborate on shared solutions."
  },
  {
    id: "reflect",
    step: "04",
    title: "REFLECT",
    headline: "They consider what they learned and where it can take them next.",
    description: "Learning is completed through thoughtful reflection. Students assess what worked, analyze setbacks, recognize their growth, and connect their learning to the wider community."
  }
];

// Campus Areas (6 Purpose-Built Zones)
export const CAMPUS_AREAS = [
  {
    id: "classrooms",
    tag: "LEARNING SPACES",
    title: "THE CLASSROOMS",
    description: "Bright, flexible spaces designed for discussion and focused study, with adaptable furniture for both collaborative teamwork and independent study.",
    caption: "Learning in Action · School Name",
    image: "/images/placeholder.svg"
  },
  {
    id: "library",
    tag: "KNOWLEDGE HUB",
    title: "THE LIBRARY & STUDY AREAS",
    description: "A quiet heart of the school with a library, reading areas and study zones, where students browse books and read in calm corners.",
    caption: "Library & Study Areas · School Name",
    image: "/images/placeholder.svg"
  },
  {
    id: "science-tech",
    tag: "CAMPUS ARCHITECTURE",
    title: "MAIN ACADEMIC BUILDING",
    description: "The multi-storey main building, with classrooms, science and computer laboratories, and the school office.",
    caption: "Main Academic Building & Facilities · School Name",
    image: "/images/placeholder.svg"
  },
  {
    id: "arts",
    tag: "CREATIVE & PERFORMING ARTS",
    title: "STAGE & CULTURAL VENUE",
    description: "The school stage for Annual Day, music, dance and drama — where students perform for parents and the school community.",
    caption: "Cultural Performing Stage & Festivities",
    image: "/images/placeholder.svg"
  },
  {
    id: "sport",
    tag: "STUDENT LIFE",
    title: "STUDENT RECREATION & COMMUNITY",
    description: "High-quality open spaces and facilities supporting vibrant school life, physical activities, and student camaraderie.",
    caption: "Student Community & School Spirit",
    image: "/images/placeholder.svg"
  },
  {
    id: "outdoors",
    tag: "CAMPUS GROUNDS",
    title: "ENTRANCE & OUTDOOR SPACES",
    description: "Open courtyards, trees and gardens where students and families are welcomed each morning under our iconic entrance arch.",
    caption: "Campus Entrance & Green Environs",
    image: "/images/placeholder.svg"
  }
];

// Alias for backwards compatibility
export const CAMPUS_TOUR_SECTIONS = CAMPUS_AREAS;

// Student Life Six Core Categories
export const STUDENT_LIFE_DOMAINS = [
  {
    id: "sport",
    title: "SPORT & SCHOOL LIFE",
    label: "Student Spirit & Physical Wellbeing",
    subcategories: "Athletics · Physical Fitness · Team Activities · Sportsmanship",
    description: "Joyful celebrations, physical vitality, and teamwork fostering healthy habits and camaraderie across the school grounds.",
    image: "/images/placeholder.svg"
  },
  {
    id: "arts",
    title: "PERFORMING ARTS",
    label: "Cultural & Stage Productions",
    subcategories: "Music · Dance · Drama · Annual Day Festivities",
    description: "Dedicated stage performance spaces give students avenues to showcase artistic talent, drama, musical choreography, and stage presence.",
    image: "/images/placeholder.svg"
  },
  {
    id: "clubs",
    title: "STUDENT SOCIETIES",
    label: "Academic Recognition & Projects",
    subcategories: "Science · Reading · Debate · Creative Clubs",
    description: "Student societies and academic forums recognising student milestones and intellectual dedication.",
    image: "/images/placeholder.svg"
  },
  {
    id: "leadership",
    title: "LEADERSHIP & FORUMS",
    label: "Student Voice & Presentations",
    subcategories: "Student Council · Peer Mentoring · Presentations",
    description: "Through collaborative seminars and lecture presentations, students build the poise and clarity to express ideas with confidence.",
    image: "/images/placeholder.svg"
  },
  {
    id: "community",
    title: "COMMUNITY",
    label: "Faculty Mentorship & Family Partnerships",
    subcategories: "Mentorship · Community Celebrations · Parent Dialogues",
    description: "Engaged mentorship between experienced educators, caring staff, and families supporting every student's learning journey.",
    image: "/images/placeholder.svg"
  },
  {
    id: "trips",
    title: "CAMPUS TRADITIONS",
    label: "Festivals & Outdoor Gatherings",
    subcategories: "Campus Walkthroughs · Special Assemblies · Celebrations",
    description: "Memorable school traditions, annual assemblies, and gatherings under our welcoming campus arch in Your City.",
    image: "/images/placeholder.svg"
  }
];

// Student Life Institutional Events
export const STUDENT_EVENTS = [
  {
    date: "ANNUAL DAY",
    title: "ANNUAL DAY & STAGE PERFORMANCE",
    category: "Cultural Performance",
    description: "An evening of student music, dance and drama on the main campus stage, performed for parents and the school community.",
    image: "/images/placeholder.svg"
  },
  {
    date: "ADMISSIONS",
    title: "PRE-KG ADMISSIONS OPEN",
    category: "Admissions",
    description: "Pre-KG admissions open each year — update this with your school's admission season.",
    image: "/images/placeholder.svg"
  },
  {
    date: "THROUGH THE YEAR",
    title: "STUDENT TALENT COMPETITIONS",
    category: "Cultural & Academic",
    description: "Talent competitions and cultural contests where students perform and compete before the school community.",
    image: "/images/placeholder.svg"
  },
  {
    date: "MILESTONE",
    title: "YOUR SCHOOL'S MILESTONE",
    category: "School Milestone",
    description: "Replace with your school's milestone — for example, a founding anniversary or a decade of learning.",
    image: "/images/placeholder.svg"
  }
];

// Admissions 4-Step Roadmap
export const ADMISSIONS_4_STEPS = [
  {
    step: "01",
    title: "ENQUIRE",
    description: "Reach out to learn more about the school and ask any initial questions."
  },
  {
    step: "02",
    title: "VISIT",
    description: "Tour the campus, see classrooms in action, and speak with our educators about your child's learning journey."
  },
  {
    step: "03",
    title: "APPLY",
    description: "Complete the online application form and submit supporting academic records and documentation."
  },
  {
    step: "04",
    title: "JOIN",
    description: "Receive an admissions decision, attend family orientation, and prepare for your child's first day at school."
  }
];

// Admissions Required Documents Checklist
export const REQUIRED_DOCUMENTS_LIST = [
  "Copy of Student's Official Birth Certificate or Passport",
  "Academic Transcripts or Progress Reports from the previous two years",
  "Completed Teacher Recommendation or Evaluation Form",
  "Medical and Immunization History summary signed by a physician",
  "Recent passport-sized photographs of student and parents / guardians"
];

// Admissions Demo FAQs
export const ADMISSIONS_FAQS = [
  {
    q: "What ages do you accept?",
    a: "We welcome students from Pre-KG through Std XII: Early Years (Pre-KG–UKG), Primary (Std I–V), Middle School (Std VI–VIII), and Secondary & Higher Secondary (Std IX–XII)."
  },
  {
    q: "Can we visit the campus before applying?",
    a: "Yes, we encourage campus tours so families can see the school in person, observe classrooms in session, and meet our teachers."
  },
  {
    q: "What does the admissions process look like?",
    a: "It includes an initial inquiry, campus visit, application submission and a friendly interaction to understand your child's learning style."
  },
  {
    q: "When should we apply?",
    a: "Pre-KG admissions open each year — update this with your school's admission season. For other classes, please contact the school office on +91 98765 43210 or write to hello@yourschool.edu to check seat availability."
  }
];

// School Community & Faculty Leadership — replace with your school's own
// leadership. Photos: set image to a photo path, or keep null for a monogram tile.
export const SCHOOL_LEADERSHIP = [
  {
    name: "Founder Name",
    role: "Founder",
    initials: "FN",
    image: null,
    bio: "Founded School Name Higher Secondary School in Your Area in 2000."
  },
  {
    name: "Principal Name",
    role: "Principal",
    initials: "PN",
    image: null,
    bio: "Heads the school, guiding learning and daily life from Pre-KG to Std XII."
  },
  {
    name: "Secretary Name",
    role: "School Secretary",
    initials: "SN",
    image: null,
    bio: "School Secretary, supporting the administration and everyday running of the school."
  }
];

export const LEADERSHIP_TEAM = [
  {
    name: "Our Teaching Faculty",
    role: "Teachers & Mentors, Pre-KG to Std XII",
    degrees: "Experienced Educators & Subject Specialists",
    quote: "Our goal is to nurture thoughtful, capable young people who are ready to make a positive contribution to the world.",
    bio: "The faculty at School Name bring together experienced educators committed to academic depth, character formation, and patient mentorship.",
    image: "/images/placeholder.svg"
  },
  {
    name: "Secondary & Higher Secondary Teachers",
    role: "Std IX – XII Faculty",
    degrees: "Subject Specialists",
    quote: "Older students thrive when treated with intellectual respect and given real ownership of their learning.",
    bio: "Guiding students through the Secondary and Higher Secondary curriculum, board examination preparation, and higher studies.",
    image: "/images/placeholder.svg"
  },
  {
    name: "Primary & Early Years Teachers",
    role: "Pre-KG – Std V Faculty",
    degrees: "Early Childhood Specialists",
    quote: "Foundations matter. When young children feel secure and curious, their ability to learn expands exponentially.",
    bio: "Fostering literacy, inquiry, and project work across the foundational years.",
    image: "/images/placeholder.svg"
  },
  {
    name: "Student Life & Wellbeing",
    role: "Co-Curricular & Student Support",
    degrees: "Mentorship & Pastoral Care",
    quote: "Character is forged not in theory, but in how we play, collaborate, and support one another each day.",
    bio: "Supporting student spirit, cultural celebrations, sports, and community activities.",
    image: "/images/placeholder.svg"
  }
];

// Editorial News / Campus Dispatches
export const EDITORIAL_NEWS = [
  {
    id: "news-1",
    featured: true,
    date: "ANNUAL DAY",
    category: "CULTURAL CELEBRATION",
    title: "Annual Stage Performance Lights Up School Name Campus",
    summary: "Students across grades captivated parents and faculty with an evening of music, dance, and dramatic expression on the illuminated main stage.",
    image: "/images/placeholder.svg"
  },
  {
    id: "news-2",
    featured: false,
    date: "ACADEMICS",
    category: "PRESENTATIONS",
    title: "Classroom Learning & Seminar Presentations",
    summary: "Inside our classrooms, where learners engage in lively dialogue, presentations, and collaborative academic discovery.",
    image: "/images/placeholder.svg"
  },
  {
    id: "news-3",
    featured: false,
    date: "STUDENT HONOURS",
    category: "RECOGNITION",
    title: "Academic Recognition & Book Awards Assembly",
    summary: "Faculty and leadership recognize student dedication, scholarly achievements, and reading milestones during the term honours ceremony.",
    image: "/images/placeholder.svg"
  }
];

// Student Life Tabs on Homepage
export const STUDENT_LIFE_TABS = [
  {
    id: "sport",
    title: "COMMUNITY",
    label: "School Spirit, Friendship & Celebrations",
    image: "/images/placeholder.svg",
    description: "Students celebrating milestones, building lasting camaraderie, and thriving in an encouraging school environment."
  },
  {
    id: "art",
    title: "STAGE & ARTS",
    label: "Cultural Celebrations & Stage Productions",
    image: "/images/placeholder.svg",
    description: "Spectacular stage performances, musical dramas, and festive celebrations under illuminated concert lighting."
  },
  {
    id: "clubs",
    title: "LEARNING SESSIONS",
    label: "Lectures, Seminars & Presentations",
    image: "/images/placeholder.svg",
    description: "Interactive learning and collaborative academic seminars in our classrooms."
  },
  {
    id: "leadership",
    title: "ACHIEVEMENT",
    label: "Merit Recognition & Academic Honors",
    image: "/images/placeholder.svg",
    description: "Formal book prizes, academic honors, and teacher mentorship recognizing hard work and excellence."
  },
  {
    id: "community",
    title: "FESTIVALS",
    label: "Festivals & Evening Events",
    image: "/images/placeholder.svg",
    description: "Festive gatherings and celebrations on campus."
  }
];

// Campus Asymmetric Grid for Homepage
export const CAMPUS_ASYMMETRIC_GRID = [
  {
    label: "LEARNING STUDIOS",
    size: "large",
    image: "/images/placeholder.svg",
    caption: "Academic classrooms supporting interactive presentations and collaborative inquiry."
  },
  {
    label: "MAIN BUILDING",
    size: "small",
    image: "/images/placeholder.svg",
    caption: "Multi-storey campus building housing smart learning facilities and administration."
  },
  {
    label: "COURTYARD & GATE",
    size: "small",
    image: "/images/placeholder.svg",
    caption: "Historic entrance gates and paved courtyards greeting students every morning."
  },
  {
    label: "CAMPUS ENTRANCE",
    size: "large",
    image: "/images/placeholder.svg",
    caption: "Iconic entrance archway with lush hedges and evergreen trees in Your City."
  }
];

// DEDICATED SPORTS PROGRAM DATA
export const SPORTS_PROGRAM_DATA = {
  hero: {
    heading: "PLAY. PERFORM. EXCEL.",
    subheading: "Discover a culture of discipline, teamwork, confidence and sporting excellence.",
    tagline: "SPORTS AT School Name",
    image: "/images/placeholder.svg"
  },
  introduction: {
    badge: "ATHLETIC PHILOSOPHY",
    heading: "MORE THAN A GAME",
    narrative: "At School Name, sport is an indispensable cornerstone of character formation. We believe physical education instills values that last a lifetime—teaching students how to lead under pressure, support teammates in moments of difficulty, and pursue mastery with humility.",
    image: "/images/placeholder.svg",
    values: [
      { name: "Discipline", desc: "Consistency in training, respect for rules, and personal accountability." },
      { name: "Teamwork", desc: "Collaborative trust that places the group's success above personal glory." },
      { name: "Confidence", desc: "Self-assurance forged through rigorous preparation and overcoming challenges." },
      { name: "Leadership", desc: "Inspiring peers by example both on the pitch and in campus life." },
      { name: "Physical Fitness", desc: "Lifelong health, endurance, agility, and balanced physical wellbeing." },
      { name: "Competitive Spirit", desc: "Playing with passion, dignity, resilience, and gracious sportsmanship." }
    ]
  }
};

// 8 Official Sports Categories
export const SPORTS_CATEGORIES = [
  {
    id: "football",
    name: "Football",
    tagline: "Vision, Precision & Pitch Awareness",
    description: "Teamwork, stamina and ball skills on the school playground, coached by our physical education teachers.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "cricket",
    name: "Cricket",
    tagline: "Tradition, Technique & Strategic Prowess",
    description: "Batting, bowling and fielding skills, practised on the school ground with classmates and friends.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "basketball",
    name: "Basketball",
    tagline: "Agility, Speed & Transition Play",
    description: "Shooting, passing and teamwork on the school basketball court, for boys and girls.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "volleyball",
    name: "Volleyball",
    tagline: "Coordination, Spiking & Defensive Grit",
    description: "Serving, spiking and court play, building coordination and teamwork across age groups.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "badminton",
    name: "Badminton",
    tagline: "Reflexes, Precision & Footwork Speed",
    description: "Reflexes, footwork and stroke play in the school's indoor sports area.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "table-tennis",
    name: "Table Tennis",
    tagline: "Focus, Spin Dynamics & Rapid Reaction",
    description: "Spin, hand-eye coordination and rally play in the school's indoor sports area.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "athletics",
    name: "Athletics",
    tagline: "Pace, Power & Competitive Endurance",
    description: "Sprints, middle-distance running, jumps and relays on the school playground.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Std I–XII",
    teams: "School teams"
  },
  {
    id: "games",
    name: "Games & Fitness",
    tagline: "Movement, Fitness & Play",
    description: "Daily games, fitness and physical education on the school playground, building healthy habits for life.",
    image: "/images/placeholder.svg",
    season: "Through the year",
    grades: "Pre-KG–XII",
    teams: "School teams"
  }
];

// Sports Achievements Statistics
export const SPORTS_ACHIEVEMENTS = [
  {
    value: "2000",
    number: 2000,
    suffix: "",
    label: "ESTABLISHED",
    description: "A private, recognised school serving students since 2000."
  },
  {
    value: "70",
    number: 70,
    suffix: "",
    label: "CLASSROOMS",
    description: "Classrooms on campus, from Pre-KG to Std XII."
  },
  {
    value: "12",
    number: 12,
    suffix: "",
    label: "HIGHEST CLASS",
    description: "Std XII — classes run from Pre-Primary to Std XII under the State Board."
  },
  {
    value: "20",
    number: 20,
    suffix: "",
    label: "YEARS OF LEARNING",
    description: "Over two decades of schooling."
  }
];

// 6 Sporting Facilities
export const SPORTS_FACILITIES = [
  {
    id: "football-ground",
    title: "Football Ground",
    category: "Open Ground",
    specs: "Outdoor Ground",
    description: "The school playground, used for football, athletics and daily games and physical education.",
    image: "/images/placeholder.svg",
    badge: "OPEN GROUND"
  },
  {
    id: "basketball-court",
    title: "Basketball Court",
    category: "Outdoor & Indoor Courts",
    specs: "Outdoor & Indoor Courts",
    description: "The school basketball court, used for practice, physical education and inter-class games.",
    image: "/images/placeholder.svg",
    badge: "OUTDOOR COURT"
  },
  {
    id: "cricket-ground",
    title: "Cricket Ground",
    category: "Open Ground",
    specs: "Outdoor Ground",
    description: "Space on the school ground for cricket practice and friendly matches.",
    image: "/images/placeholder.svg",
    badge: "OPEN GROUND"
  },
  {
    id: "indoor-sports-hall",
    title: "Indoor Sports Pavilion",
    category: "Indoor Complex",
    specs: "Indoor Area",
    description: "The covered indoor sports area on campus, used for badminton, table tennis and indoor games.",
    image: "/images/placeholder.svg",
    badge: "INDOOR AREA"
  },
  {
    id: "athletics-track",
    title: "Athletics Ground",
    category: "Track & Field",
    specs: "Outdoor Ground",
    description: "Running and athletics on the school playground, used for sports days and daily physical education.",
    image: "/images/placeholder.svg",
    badge: "OPEN GROUND"
  },
  {
    id: "playground",
    title: "Playground & Assembly Ground",
    category: "Outdoor Ground",
    specs: "Outdoor Ground",
    description: "The open playground and assembly ground at the heart of the campus, used for assemblies, games and school gatherings.",
    image: "/images/placeholder.svg",
    badge: "OUTDOOR GROUND"
  }
];

