// Placeholder image registry for the school website template.
//
// Every image slot in the template points at /images/placeholder.svg — a
// neutral "Your photo here" block. Replace the placeholder paths below with
// your school's own photos (drop the files into public/images/ and update
// the paths), keeping the same keys so every page keeps working.

export const PLACEHOLDER_IMAGE = "/images/placeholder.svg";

export const PLACEHOLDER_IMAGES = {
  buildingExterior: PLACEHOLDER_IMAGE,
  entranceGate: PLACEHOLDER_IMAGE,
  pavilionPlayground: PLACEHOLDER_IMAGE,
  playgroundAerial: PLACEHOLDER_IMAGE,
  stageEvent: PLACEHOLDER_IMAGE,
  stageDance: PLACEHOLDER_IMAGE,
  sportsDay: PLACEHOLDER_IMAGE
};

export const IMAGES = {
  // Primary hero images
  hero: PLACEHOLDER_IMAGE,
  heroBuilding: PLACEHOLDER_IMAGE,
  heroCampus: PLACEHOLDER_IMAGE,

  // Featured story image
  featuredStory: PLACEHOLDER_IMAGE,

  // About page
  aboutHero: PLACEHOLDER_IMAGE,
  aboutCampusArch: PLACEHOLDER_IMAGE,
  aboutFounders: PLACEHOLDER_IMAGE,

  // Academics page
  academicsHero: PLACEHOLDER_IMAGE,
  academicsLab: PLACEHOLDER_IMAGE,
  academicsSeminar: PLACEHOLDER_IMAGE,

  // Campus page
  campusHero: PLACEHOLDER_IMAGE,
  campusAerial: PLACEHOLDER_IMAGE,
  campusLibrary: PLACEHOLDER_IMAGE,
  campusStudio: PLACEHOLDER_IMAGE,
  campusSports: PLACEHOLDER_IMAGE,

  // Admissions page
  admissionsHero: PLACEHOLDER_IMAGE,
  admissionsWalk: PLACEHOLDER_IMAGE,

  // Student life page
  studentLifeHero: PLACEHOLDER_IMAGE,
  studentLifeOrchestra: PLACEHOLDER_IMAGE,
  studentLifeRobotics: PLACEHOLDER_IMAGE,

  // Contact page
  contactHero: PLACEHOLDER_IMAGE,

  // Sports page
  sportsHero: PLACEHOLDER_IMAGE,
  sportsIntro: PLACEHOLDER_IMAGE,
  sportsCta: PLACEHOLDER_IMAGE,

  // Shared slots used across pages
  heroCampusBuilding: PLACEHOLDER_IMAGE,
  entranceDay: PLACEHOLDER_IMAGE,
  schoolGate: PLACEHOLDER_IMAGE,
  campusBuilding: PLACEHOLDER_IMAGE,
  studentsCelebration: PLACEHOLDER_IMAGE,
  staffCommunity: PLACEHOLDER_IMAGE,
  stagePerformance: PLACEHOLDER_IMAGE,
  studentAchievement: PLACEHOLDER_IMAGE,
  classroomSession: PLACEHOLDER_IMAGE,
  illuminatedEntrance: PLACEHOLDER_IMAGE,
  eveningCampus: PLACEHOLDER_IMAGE
};

// Sports category images — replace each with your school's own sports photo.
export const SPORTS_CATEGORY_IMAGES = {
  football: PLACEHOLDER_IMAGE,
  cricket: PLACEHOLDER_IMAGE,
  basketball: PLACEHOLDER_IMAGE,
  volleyball: PLACEHOLDER_IMAGE,
  badminton: PLACEHOLDER_IMAGE,
  tableTennis: PLACEHOLDER_IMAGE,
  athletics: PLACEHOLDER_IMAGE,
  swimming: PLACEHOLDER_IMAGE
};

// Sports facility images — replace each with your school's own facility photo.
export const SPORTS_FACILITY_IMAGES = {
  footballGround: PLACEHOLDER_IMAGE,
  basketballCourt: PLACEHOLDER_IMAGE,
  cricketGround: PLACEHOLDER_IMAGE,
  indoorSportsHall: PLACEHOLDER_IMAGE,
  athleticsTrack: PLACEHOLDER_IMAGE,
  swimmingPool: PLACEHOLDER_IMAGE
};

// Gallery tiles — replace the placeholder with your school's photos and
// update the titles, alt text and categories to match.
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: PLACEHOLDER_IMAGE,
    alt: "Your school's main campus building",
    title: "Main Campus Architecture",
    category: "Campus Architecture",
    aspect: "aspect-[3/2]"
  },
  {
    id: 2,
    src: PLACEHOLDER_IMAGE,
    alt: "Your school's entrance gate",
    title: "School Entrance Gate",
    category: "Campus Exterior",
    aspect: "aspect-[16/9]"
  },
  {
    id: 3,
    src: PLACEHOLDER_IMAGE,
    alt: "Covered pavilion and playground at your school",
    title: "Covered Pavilion & Playground",
    category: "Campus Grounds",
    aspect: "aspect-[4/3]"
  },
  {
    id: 4,
    src: PLACEHOLDER_IMAGE,
    alt: "School playground from above",
    title: "School Playground",
    category: "Sports",
    aspect: "aspect-[16/9]"
  },
  {
    id: 5,
    src: PLACEHOLDER_IMAGE,
    alt: "Sports day at your school",
    title: "Sports Day",
    category: "Sports",
    aspect: "aspect-[3/2]"
  },
  {
    id: 6,
    src: PLACEHOLDER_IMAGE,
    alt: "Stage event at your school",
    title: "Stage Event",
    category: "Events & Celebrations",
    aspect: "aspect-[3/2]"
  },
  {
    id: 7,
    src: PLACEHOLDER_IMAGE,
    alt: "Cultural dance performance on stage at your school",
    title: "Cultural Performance",
    category: "Events & Celebrations",
    aspect: "aspect-[3/2]"
  }
];
