// Import project thumbnails

import medicinefinderThumbnail from "../assets/images/projects/medicine-finder-application/thumbnail.webp";
import medicinefinderPopupBanner from "../assets/images/projects/medicine-finder-application/popup-banner.png";
import helloBuddyThumbnail from "../assets/images/projects/hello-buddy/thumbnail.webp";
import helloBuddyPopupBanner from "../assets/images/projects/hello-buddy/popup-banner.png";
import smartInventoryThumbnail from "../assets/images/projects/smart-inventory/thumbnail.webp";
import smartInventoryPopupBanner from "../assets/images/projects/smart-inventory/popup-banner.png";
import medicineThumbnail from "../assets/images/projects/medicine-finder/thumbnail.webp";
import medicinePopupBanner from "../assets/images/projects/medicine-finder/popup-banner.png";
import pathBuddyThumbnail from "../assets/images/projects/pathbuddy/thumbnail.png";
import pathBuddyPopupBanner from "../assets/images/projects/pathbuddy/popup-banner.png";

const projects = [
  {
    id: 5,
    slug: "pathbuddy",
    title: "PathBuddy",
    category: "App",
    thumbnail: pathBuddyThumbnail,
    popupImage: pathBuddyPopupBanner,

    description:
      "PathBuddy is a pilgrimage group coordination app based on an idea proposed by another individual and independently designed and developed by me. It enables group management, day-by-day itinerary planning, announcements, and location-based check-ins.",
    features: [
      "Group coordination",
      "Trip planning",
      "Announcements",
      "Location-based check-ins",
    ],
    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Expo Router",
      "JWT Authentication",
    ],

    github: "https://github.com/krishnakumarb-dev/Pathbuddy",

    live: "",

    featured: true,
  },

  {
    id: 1,
    slug:"medicine-finder-application",
    title: "Medicine Finder App",
    category: "App",
    thumbnail: medicinefinderThumbnail,
    popupImage: medicinefinderPopupBanner,
    

    description:
      "A cross-platform MERN application that enables users to search medicines, locate nearby pharmacies, reserve medicines, and manage reservation history through a modern mobile interface.",
    features:[
    "Medicine Search",
    "Nearby Pharmacy Finder",
    "Medicine Reservation",
    "Reservation History"
],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    github:
      "https://github.com/krishnakumarb-dev/Medicine-finder-Application",

    live: "",

    featured: true,
  },

  {
    id: 2,
    slug:"medicine-finder",
    title: "Medicine Finder Web",
    category: "Web",
    thumbnail: medicineThumbnail,
    popupImage: medicinePopupBanner,

    description:
      "The original web-based version of Medicine Finder that allows users to search medicines, discover nearby pharmacies, reserve medicines, and view reservation history.",
features:[
    "Search Medicines",
    "Nearby Pharmacy Search",
    "Reservation System",
    "Responsive Interface"
],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    github:
      "https://github.com/krishnakumarb-dev/Medicine-finder",

    live: "",

    featured: true,
  },

  {
    id: 3,
    slug:"hello-buddy",

    title: "Hello Buddy",
    category: "Web",

    thumbnail: helloBuddyThumbnail,
    popupImage: helloBuddyPopupBanner,

    description:
      "A modern responsive website built using React and Tailwind CSS with a premium user interface.",
features:[
    "Premium UI",
    "Responsive Design",
    "Modern Components",
    "Smooth Animations"
],
    technologies: [
      "React",
      "Tailwind",
    ],

    github:
      "https://github.com/krishnakumarb-dev/HelloBuddy-Dynamic-website",

    live: "",

    featured: true,
  },

  {
    id: 4,
    slug:"smart-inventory",


    title: "Smart Inventory",
    category: "Web",

    thumbnail: smartInventoryThumbnail,
    popupImage: smartInventoryPopupBanner,

    description:
      "Inventory management system with analytics dashboard and product management features.",
features:[
    "Responsive Design",
    "Modern Components",
    "CRUD operations",
    "Smooth Animations"
],
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
    ],

    github:
      "https://github.com/krishnakumarb-dev/Smart-Inventory-Management-System",

    live: "",

    featured: true,
  },

];

export default projects;
