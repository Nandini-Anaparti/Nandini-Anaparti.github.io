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