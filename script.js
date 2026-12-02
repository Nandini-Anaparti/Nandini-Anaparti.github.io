// Mobile navigation

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navLinks.classList.toggle('open');

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? '✕' : '☰';

    });

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded',
                'false'
            );

            menuToggle.textContent = '☰';

        });

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {

            navLinks.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded',
                'false'
            );

            menuToggle.textContent = '☰';

        }

    });

}


// Reflection word count

const reflection = document.querySelector('#reflection-text');
const wordCountDisplay = document.querySelector('#word-count');

if (reflection && wordCountDisplay) {

    const text = reflection.innerText.trim();

    const words = text
        .split(/\s+/)
        .filter(word => word.length > 0);

    wordCountDisplay.textContent =
        `Word count: ${words.length}`;

}

/* Technical Skills */

const technicalSkills = [

    {
        title: "Programming Languages",
        skills: [
            "Python",
            "Java",
            "C++",
            "C#",
            "JavaScript",
            "SQL",
            "MATLAB",
            "R",
            "HTML/CSS"
        ]
    },

    {
        title: "Software Engineering",
        skills: [
            "Backend Development",
            "REST APIs",
            "FastAPI",
            "React.js",
            "PyQt5",
            "SOLID Principles",
            "Software Architecture",
            "Legacy Software",
            "Software Maintenance"
        ]
    },

    {
        title: "Software Quality & Testing",
        skills: [
            "Test-First Development",
            "Regression Testing",
            "Automated Testing",
            "Unit Testing",
            "Integration Testing",
            "Debugging",
            "pytest"
        ]
    },

    {
        title: "Industrial Automation & Control Systems",
        skills: [
            "PLC Programming",
            "Siemens TIA Portal",
            "OPC UA",
            "HMI Development",
            "MES",
            "RFID",
            "Cyber-Physical Systems",
            "System Integration"
        ]
    },

    {
        title: "Databases & Data Integration",
        skills: [
            "Microsoft SQL",
            "SQLite",
            "Firebase Realtime Database",
            "JSON",
            "Data Integration",
            "Database Debugging"
        ]
    },

    {
        title: "Machine Learning & Data Analysis",
        skills: [
            "scikit-learn",
            "Supervised Learning",
            "PCA",
            "Logistic Regression",
            "Multi-Layer Perceptron",
            "Image Classification",
            "Data Preprocessing",
            "Model Evaluation"
        ]
    },

    {
        title: "IoT & Embedded Systems",
        skills: [
            "Raspberry Pi",
            "MIT App Inventor",
            "Internet of Things",
            "Sensor Integration",
            "Logisim"
        ]
    },

    {
        title: "Development Tools & Practices",
        skills: [
            "Git",
            "GitHub",
            "Docker",
            "GitHub Actions",
            "CI/CD",
            "Agile Development",
            "Code Reviews"
        ]
    },

    {
        title: "UI & Application Development",
        skills: [
            "User Interface Design",
            "UI Modernization",
            "Web Application Development",
            "Mobile Application Development",
            "Usability"
        ]
    },

    {
        title: "Engineering & Documentation",
        skills: [
            "Knowledge Management",
            "Technical Writing",
            "Software Documentation",
            "Requirements Engineering",
            "System Design",
            "Risk Assessment",
            "Project Scheduling",
            "Work Breakdown Structures",
            "Multidisciplinary Collaboration"
        ]
    }

];

const skillsContainer =
    document.getElementById("technical-skills");

if (skillsContainer) {

    technicalSkills.forEach(category => {

        const card = document.createElement("article");
        card.className = "card";

        const heading = document.createElement("h3");
        heading.textContent = category.title;

        const skillGroup = document.createElement("div");
        skillGroup.className = "skills";

        category.skills.forEach(skill => {

            const tag = document.createElement("span");
            tag.className = "skill";
            tag.textContent = skill;

            skillGroup.appendChild(tag);

        });

        card.appendChild(heading);
        card.appendChild(skillGroup);
        skillsContainer.appendChild(card);

    });

}