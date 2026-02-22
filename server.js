const express = require('express');
const { engine } = require('express-handlebars');
const layouts = require('handlebars-layouts');
const Handlebars = require('handlebars');
const path = require('path');

// Import custom helpers
const helpers = require('./helpers/handlebars-helpers');

const app = express();
const PORT = process.env.PORT || 3000;

// Register handlebars helpers
helpers.register(Handlebars);

// Register handlebars-layouts helpers
layouts.register(Handlebars);

// Setup Handlebars view engine
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: {
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Resume data
const resumeData = {
    name: "FONG Bunsong",
    title: "Student | Information Technology Management & Computer Science",
    contact: {
        email: "2023276fong@aupp.edu.kh",
        phone: "+855 12 829 644",
        location: "Phnom Penh, Cambodia",
        linkedin: "https://www.linkedin.com/in/bunsong-fong-3bb74628a/",
        github: "https://github.com/FongBunsong"
    },
    summary: "Dedicated IT Management and Computer Science student with a passion for software engineering, cloud computing, and cybersecurity. Currently pursuing dual degrees at American University of Phnom Penh and Fort Hays State University. Experienced in cybersecurity through internship at the Anti-Cyber Crime Police Department. Committed to leveraging technology to solve complex problems and enhance digital security.",
    skillLevels: ["Intermediate", "Advanced", "Beginner", "Intermediate", "Beginner", "Intermediate"],
    education: [
        {
            degree: "Bachelor of Information Technology Management",
            institution: "American University of Phnom Penh",
            year: "2023 - Present",
            description: "Focus on IT strategy, project management, and business analytics",
            image: "/images/aupp-building.jpg"
        },
        {
            degree: "Bachelor of Computer Science",
            institution: "Fort Hays State University",
            year: "2023 - Present",
            description: "Emphasis on algorithms, systems programming, and software development",
            image: "/images/fhsu-campus.jpg"
        },
        {
            degree: "Grade 12 'A' National Baccalaureate Exam",
            institution: "Westgate International School",
            year: "2022",
            description: "Specialization in Mathematics, Physics, and Computer Science",
            image: "/images/westgate-school.jpg"
        }
    ],
    experience: [
        {
            title: "Cyber Security Analyst Intern",
            company: "Anti-Cyber Crime Police Department",
            organization: "Ministry of Interior, Cambodia",
            period: "Summer 2025",
            responsibilities: [
                "Assisted citizens with digital awareness and online safety practices",
                "Learned investigative techniques for identifying and documenting digital crimes",
                "Gained hands-on experience with the Anti-Cyber Crime Department's operations and protocols",
                "Supported victim assistance programs by providing guidance on reporting cybercrimes",
                "Contributed to public education initiatives on cybersecurity and fraud prevention"
            ],
            image: "/images/cyber-crime-dept.jpg"
        },
        {
            title: "Learner & Intern",
            company: "Camcyber Digital Tech Team",
            organization: "",
            period: "2024 - 2025",
            responsibilities: [
                "Gained hands-on experience in full-stack development, including understanding CRUD operations and web application developments such as Point of Sale and Student Management Systems",
                "Worked on developing an application for the AMT association to efficiently record and manage scholarship student information"
            ],
            image: "/images/camcyber.jpg"
        },
        {
            title: "Participant",
            company: "9th NICC Startup Camp",
            organization: "",
            period: "2023",
            responsibilities: [
                "Developed basic understanding of technology and creating business as a young entrepreneur",
                "Learned how to link ICT fields (AI, Big data, Blockchain) to create a startup",
                "Improved entrepreneurial and critical thinking skills while expanding IT knowledge and passion"
            ],
            image: "/images/nicc.jpg.png"
        },
        {
            title: "Co-Leader",
            company: "AMT Scholarship Association",
            organization: "",
            period: "2022 - 2024",
            responsibilities: [
                "Represented AMT scholarship holders at AUPP, ensuring their concerns and needs are communicated effectively to the association",
                "Organized trips, volunteer opportunities, hosted events, and managed scholarship registrations",
                "Managed AMT Social Media Platforms and conducted system testing"
            ],
            image: "/images/amt.jpg"
        }
    ],
    skills: {
        technical: [
            { name: "Software Development", level: 3, icon: "/icons/code.svg", keywords: ["Python", "Java", "JavaScript"] },
            { name: "Cloud Computing", level: 2, icon: "/icons/cloud.svg", keywords: ["AWS", "Azure Basics"] },
            { name: "Network Security", level: 3, icon: "/icons/network.svg", keywords: ["Firewalls", "IDS/IPS"] },
            { name: "Database Management", level: 3, icon: "/icons/database.svg", keywords: ["MySQL", "MongoDB"] },
            { name: "Security Analysis", level: 2, icon: "/icons/security.svg", keywords: ["Risk Assessment", "Auditing"] },
            { name: "Digital Forensics", level: 2, icon: "/icons/forensics.svg", keywords: ["Evidence Collection", "Analysis"] }
        ],
        soft: [
            "Problem Solving",
            "Team Collaboration",
            "Analytical Thinking",
            "Communication",
            "Adaptability",
            "Attention to Detail",
            "Time Management",
            "Critical Thinking"
        ]
    },
    languages: [
        { name: "Khmer", level: "Native", proficiency: 100 },
        { name: "English", level: "Fluent", proficiency: 90 },
        { name: "Mandarin", level: "Conversational", proficiency: 60 }
    ],
    interests: [
        { name: "Ethical Hacking", description: "CTF competitions and security research" },
        { name: "Cloud Architecture", description: "AWS certified practitioner in progress" },
        { name: "AI Security", description: "Exploring ML security implications" },
        { name: "Digital Forensics", description: "OSINT and investigation techniques" },
        { name: "Tech Blogging", description: "Writing about cybersecurity trends" },
        { name: "Open Source", description: "Contributing to security tools" }
    ],
    references: [
        {
            name: "Dr. Tek Ming, NG",
            title: "Dean of Digital Technologies",
            organization: "Faculty of AUPP",
            phone: "096 455 1506",
            email: "n.ming@aupp.edu.kh"
        }
    ],
    profileImage: "/images/profile-bunsong.jpg",
    projects: []
};

// Routes
app.get('/', (req, res) => {
    res.render('home', {
        title: 'Home',
        name: resumeData.name,
        message: 'Professional Portfolio'
    });
});

app.get('/resume', (req, res) => {
    res.render('resume', {
        title: 'Professional Resume',
        layout: 'main',
        ...resumeData,
        showProfile: true
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`View resume at http://localhost:${PORT}/resume`);
});