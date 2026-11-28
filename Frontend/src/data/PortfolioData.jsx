// // Author: Audrey Anulegeh
// // lastly modified: 3 October 2026
// // Description: This file contains the portfolio data for the website, including personal information, navigation links, projects, services, testimonials, and technologies. It imports various images and documents used throughout the portfolio.

// //images/icons credits: I acknowledge that icons sued in this portfolio website are sourced from Flaticon (https://www.flaticon.com/) and are used under the Creative Commons Attribution 3.0 Unported (CC BY 3.0) license. 
// //images used in the services section of the portfolio was gotten from pinterest.com.
// //all other images used in this portfolio website icluding my logo and all my project logos are created by me, Audrey Anulegeh, and are original works.

// //some data in this file are not real and are used for demonstration purposes only.

// import logo from "../assets/images/logo.png";
// import profile from "../assets/images/profile.png";
// import hopelink from "../assets/images/hopelink.png";
// import realtor from "../assets/images/realtor.png";
// import retailDatabase from "../assets/images/retailDatabase.png";
// import frontend from "../assets/images/frontend.png";
// import fullStack from "../assets/images/fullStack.png";
// import ui from "../assets/images/Ui.png";
// import bdd from "../assets/images/bdd.png"; 
// import html from "../assets/images/html.png";
// import css from "../assets/images/css.png";
// import javascript from "../assets/images/js.png";
// import react from "../assets/images/react.png";
// import python from "../assets/images/python.png";
// import csharp from "../assets/images/cSharp.png";
// import cpp from "../assets/images/cpp.png";
// import sql from "../assets/images/sql.png"; 
// import resume from "../assets/documents/resume.pdf";

// const portfolioData = {
//   personal: {
//     name: "Audrey Anulegeh",
//     role: "Software Engineering Student",
//     location: "Toronto, Canada",
//     email: "aanulege@my.centennialcollege.ca",
//     phone: "+1 (123) 456-7890",
//     github: "https://github.com/anuaudrey",
//     linkedin: "https://www.linkedin.com/in/audrey-anulegeh",
//     introduction:
//       "I build clean, intuitive and purposeful digital experiences where thoughtful design meets meaningful technology.",
//     mission:
//       "I believe great software should be functional, intuitive and thoughtfully designed.",
//       bio: [
//         "I’m Audrey Anulegeh, a Software Engineering student based in Toronto with a strong interest in building digital experiences that are both technically sound and genuinely intuitive to use. I enjoy turning ideas and real-world problems into thoughtful software solutions, combining full-stack development with a strong appreciation for UI/UX and the details that make technology easier to understand and use.",

//         "My experience spans frontend and full-stack development, database design, and collaborative software projects. Through projects such as HopeLink, a full-stack platform created to connect victims of social injustice with relevant support services, I’ve gained hands-on experience developing functional applications while thinking carefully about accessibility, usability, and the people behind the technology. I’ve also led a team database project, strengthening my ability to communicate ideas, organize technical work, and contribute effectively in a collaborative environment.",

//         "What sets me apart is the way I approach software development: I don’t just want to make something work, I want to understand why it should exist, who it is serving, and how it can be made better. I bring curiosity, analytical thinking, attention to detail, and a willingness to keep learning to every project I take on. My goal is to grow as a software developer while creating technology that is purposeful, polished, and meaningful."
//     ],
//     profileImage: profile,
//     resume: resume,
//     logo: logo,
//   },

//   navigation: [
//     { label: "Home", path: "/" },
//     { label: "About", path: "/about" },
//     { label: "Projects", path: "/projects" },
//     { label: "Services", path: "/services" },
//     { label: "References", path: "/references" },
//     { label: "Contact", path: "/contact" },
//     { label: "Admin Dashboard", path: "/admin" }
//   ],

//   projects: [
//     {
//       id: 1,
//       title: "HopeLink",
//       description:
//         "A full-stack support platform designed to connect victims of social injustice with relevant support services.",
//       role: "Full-Stack Developer",
//       outcome:
//         "Developed a functional platform for submitting reports, sharing testimonies and connecting users with support services.",
//       completionDate: "July 2025",
//       image: hopelink,
//       technologies: ["Next.js", "JavaScript", "Laravel", "MySQL"],
//     },

//     {
//       id: 2,
//       title: "Realtor Website",
//       description:
//         "A responsive real-estate website focused on clean layouts, intuitive navigation and responsive user interfaces.",
//       role: "Frontend Developer",
//       outcome:
//         "Created a responsive interface with structured layouts and navigation designed for a smooth browsing experience.",
//       completionDate: "December 2025",
//       image: realtor,
//       technologies: ["HTML", "CSS", "JavaScript"],
//     },

//     {
//       id: 3,
//       title: "Retail Database System",
//       description:
//         "A relational database project designed to manage retail operations and business data.",
//       role: "Project Lead",
//       outcome:
//         "Led a team of four in designing and implementing a structured SQL database based on business requirements and data relationships.",
//       completionDate: "2026",
//       image: retailDatabase,
//       technologies: ["SQL", "ERD", "Database Design"],
//     },
//   ],

//   services: [
//   {
//     id: 1,
//     title: "Frontend Development",
//     description:
//       "Building responsive and accessible interfaces with a focus on usability, visual hierarchy, and clean user experiences.",
//     image: frontend,
//   },

//   {
//     id: 2,
//     title: "Full-Stack Development",
//     description:
//       "Developing complete web applications that connect intuitive interfaces with reliable backend systems and structured data.",
//     image: fullStack,
//   },

//   {
//     id: 3,
//     title: "UI/UX Design",
//     description:
//       "Designing thoughtful digital experiences with attention to user needs, interaction, accessibility, and visual consistency.",
//     image: ui,
//   },

//   {
//     id: 4,
//     title: "Database Design",
//     description:
//       "Designing structured relational databases and data models that support organized, reliable, and scalable applications.",
//     image: bdd,
//   },
//   ],


//   testimonials: [
//     { id: 1, name: "Jordan Lee", company: "Northwind Labs", position: "Senior Developer", testimonial: "Reliable, curious, and a pleasure to collaborate with." },
//     { id: 2, name: "Sam Patel", company: "Maple University", position: "Course Instructor", testimonial: "Consistently delivered clean, well-documented work." },
//     { id: 3, name: "Alex Chen", company: "Bright Studio", position: "Product Designer", testimonial: "Brought our designs to life with real care for detail." },
//   ],
//   technologies: [
//   {
//     id: 1,
//     name: "HTML",
//     icon: html,
//   },
//   {
//     id: 2,
//     name: "CSS",
//     icon: css,
//   },
//   {
//     id: 3,
//     name: "JavaScript",
//     icon: javascript,
//   },
//   {
//     id: 4,
//     name: "React",
//     icon: react,
//   },

//   {
//     id: 5,
//     name: "Python",
//     icon: python,
//   },
//   {
//     id: 6,
//     name: "C#",
//     icon: csharp,
//   },
//   {
//     id: 7,
//     name: "C++",
//     icon: cpp,
//   },
//   {
//     id: 8,
//     name: "SQL",
//     icon: sql,
//   },
 

//   ],
// };

// export default portfolioData;


import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import { adminApi } from "../services/adminApi";

// ==========================================
// STATIC PORTFOLIO DATA
// ==========================================

const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Services", path: "/services" },
  { label: "References", path: "/references" },
  { label: "Contact", path: "/contact" },
  { label: "Admin Dashboard", path: "/admin" }
];

// Empty profile structure
export const emptyProfile = {
  name: "",
  title: "",
  email: "",
  location: "",
  welcomeStatement: "",
  about: "",
  mission: "",
  picture: "",
  linkedinUrl: "",
  githubUrl: "",
  resumeUrl: "",
  resumeFileName: ""
};

// ==========================================
// CREATE CONTEXT
// ==========================================

const PortfolioContext = createContext(null);

// ==========================================
// PORTFOLIO PROVIDER
// ==========================================

export function PortfolioProvider({ children }) {

  // ----------------------------------------
  // 1. DATA STATES
  // ----------------------------------------

  const [profile, setProfile] = useState(emptyProfile);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [references, setReferences] = useState([]);
  const [users, setUsers] = useState([]);

  // ----------------------------------------
  // 2. LOADING STATES
  // ----------------------------------------

  const [loading, setLoading] = useState({
    profile: true,
    projects: true,
    services: true,
    references: true,
    users: false
  });

  // ----------------------------------------
  // 3. ERROR STATES
  // ----------------------------------------

  const [errors, setErrors] = useState({
    profile: "",
    projects: "",
    services: "",
    references: "",
    users: ""
  });

  // ----------------------------------------
  // 4. UPDATE RESOURCE STATE
  // ----------------------------------------

  const updateResourceState = useCallback(
    (resource, data) => {

      switch (resource) {

        case "profile":
          setProfile({
            ...emptyProfile,
            ...data
          });
          break;

        case "projects":
          setProjects(data);
          break;

        case "services":
          setServices(data);
          break;

        case "references":
          setReferences(data);
          break;

        case "users":
          setUsers(data);
          break;

        default:
          throw new Error(
            `Unknown resource: ${resource}`
          );
      }
    },
    []
  );

  // ----------------------------------------
  // 5. FETCH DATA FROM BACKEND
  // ----------------------------------------

  const fetchResource = useCallback(
    async (resource) => {

      setLoading(previous => ({
        ...previous,
        [resource]: true
      }));

      setErrors(previous => ({
        ...previous,
        [resource]: ""
      }));

      try {

        const data = resource === "profile"
          ? await adminApi.getProfile()
          : await adminApi.getAll(resource);

        // Validate the returned data
        if (resource === "profile") {

          if (!data || typeof data !== "object" ||
              Array.isArray(data)) {
            throw new Error("Invalid profile data.");
          }

        } else if (!Array.isArray(data)) {

          throw new Error(
            `Invalid ${resource} data received.`
          );
        }

        // Store backend data in React state
        updateResourceState(resource, data);

        return data;

      } catch (error) {

        // Allow creation if the profile does not exist
        if (
          resource === "profile" &&
          error.status === 404
        ) {
          setProfile(emptyProfile);
          return null;
        }

        setErrors(previous => ({
          ...previous,
          [resource]: error.message
        }));

        throw error;

      } finally {

        setLoading(previous => ({
          ...previous,
          [resource]: false
        }));
      }
    },
    [updateResourceState]
  );

  // ----------------------------------------
  // 6. FETCH ALL PUBLIC PORTFOLIO DATA
  // ----------------------------------------

  const fetchPortfolioData = useCallback(
    async () => {

      return Promise.allSettled([
        fetchResource("profile"),
        fetchResource("projects"),
        fetchResource("services"),
        fetchResource("references")
      ]);
    },
    [fetchResource]
  );

  // Automatically retrieve public portfolio data
  // when the application starts
  useEffect(() => {

    fetchPortfolioData();

  }, [fetchPortfolioData]);

  // ----------------------------------------
  // 7. GET A SINGLE RECORD
  // ----------------------------------------

  async function getRecord(resource, id) {

    return await adminApi.getOne(resource, id);
  }

  // ----------------------------------------
  // 8. CREATE A RECORD
  // ----------------------------------------

  async function addRecord(resource, data) {

    const result = await adminApi.create(
      resource,
      data
    );

    // Refresh shared state after saving
    await fetchResource(resource).catch(() => {});

    return result;
  }

  // ----------------------------------------
  // 9. UPDATE A RECORD
  // ----------------------------------------

  async function updateRecord(resource, id, data) {

    const result = await adminApi.update(
      resource,
      id,
      data
    );

    // Refresh shared state after updating
    await fetchResource(resource).catch(() => {});

    return result;
  }

  // ----------------------------------------
  // 10. DELETE A RECORD
  // ----------------------------------------

  async function deleteRecord(resource, id) {

    const result = await adminApi.remove(
      resource,
      id
    );

    // Refresh shared state after deleting
    await fetchResource(resource).catch(() => {});

    return result;
  }

  // ----------------------------------------
  // 11. CREATE OR UPDATE PROFILE
  // ----------------------------------------

  async function updateProfile(
    data,
    pictureFile = null,
    resumeFile = null,
    removePicture = false,
    removeResume = false
  ) {

    const formData = new FormData();

    // Text fields accepted by the backend
    const profileFields = [
      "name",
      "title",
      "email",
      "location",
      "welcomeStatement",
      "about",
      "mission",
      "linkedinUrl",
      "githubUrl"
    ];

    // Append text information
    profileFields.forEach(field => {

      if (data[field] !== undefined) {

        formData.append(
          field,
          data[field] ?? ""
        );
      }
    });

    // Upload or remove profile picture
    if (pictureFile) {

      formData.append("picture", pictureFile);

    } else if (removePicture) {

      formData.append("removePicture", "true");
    }

    // Upload or remove resume
    if (resumeFile) {

      formData.append("resume", resumeFile);

    } else if (removeResume) {

      formData.append("removeResume", "true");
    }

    // Save information in the backend
    const updatedProfile =
      await adminApi.updateProfile(formData);

    // Update centralized React state
    updateResourceState(
      "profile",
      updatedProfile
    );

    setErrors(previous => ({
      ...previous,
      profile: ""
    }));

    return updatedProfile;
  }

  // ----------------------------------------
  // 12. SHARED DATA AND FUNCTIONS
  // ----------------------------------------

  const value = {

    // Static information
    navigation,

    // Backend data
    profile,
    personal: profile,
    projects,
    services,
    references,
    users,

    // Loading and errors
    loading,
    errors,

    // Fetching functions
    fetchResource,
    fetchPortfolioData,
    getRecord,

    // CRUD functions
    addRecord,
    updateRecord,
    deleteRecord,

    // Profile management
    updateProfile
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

// ==========================================
// CUSTOM HOOK
// ==========================================

export function usePortfolio() {

  const context = useContext(PortfolioContext);

  if (!context) {

    throw new Error(
      "usePortfolio must be used inside PortfolioProvider."
    );
  }

  return context;
}

// Static data export for existing components
export default {
  navigation
};