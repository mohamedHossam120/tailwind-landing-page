const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
const openIcon = document.getElementById('menu-open');
const closeIcon = document.getElementById('menu-close');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    openIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});
