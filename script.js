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
            "Python", "Java", "C++", "C#",
            "JavaScript", "SQL", "MATLAB", "R",
            "HTML/CSS"
        ]
    },

    {
        title: "Software Development",
        skills: [
            "FastAPI", "React.js", "REST APIs",
            "PyQt5", "JSON", "SOLID Principles"
        ]
    },

    {
        title: "Industrial Automation",
        skills: [
            "Siemens TIA Portal", "PLC Programming",
            "OPC UA", "HMI", "MES", "RFID",
            "Cyber-Physical Systems"
        ]
    },

    {
        title: "Databases",
        skills: [
            "Microsoft SQL", "SQLite",
            "Firebase Realtime Database"
        ]
    },

    {
        title: "Machine Learning",
        skills: [
            "scikit-learn", "Supervised Learning",
            "PCA", "Logistic Regression",
            "Multi-Layer Perceptron",
            "Image Classification",
            "Model Evaluation"
        ]
    },

    {
        title: "IoT & Embedded Systems",
        skills: [
            "Raspberry Pi", "MIT App Inventor",
            "Sensor Integration", "Logisim",
            "Mobile Application Development"
        ]
    },

    {
        title: "Development & Testing",
        skills: [
            "Git", "GitHub", "Docker",
            "GitHub Actions", "pytest",
            "CI/CD", "Unit Testing",
            "Integration Testing"
        ]
    },

    {
        title: "Engineering & Documentation",
        skills: [
            "Requirements Engineering",
            "System Design",
            "Knowledge Management",
            "Risk Assessment",
            "Technical Writing",
            "Software Documentation",
            "Project Scheduling",
            "Work Breakdown Structures"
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