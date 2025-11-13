const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('navMenu');
const overlay = document.querySelector('.overlay');
const closeBtn = document.getElementById('closeBtn');

// Function to open the menu
function openMenu() {
    navMenu.classList.add('active');
    overlay.classList.add('active');
}

// Function to close the menu
function closeMenu() {
    navMenu.classList.remove('active');
    overlay.classList.remove('active');
}

navToggle.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// Close when pressing Esc key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Close when clicking on any nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
});