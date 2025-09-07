const btn = document.querySelector('.menu_btn');
const phone_menu = document.querySelector('.phone_menu');

btn.addEventListener('click', () => {
    phone_menu.classList.toggle('active');
});

document.addEventListener('click', (event) => {
    const isClickInsideMenu = phone_menu.contains(event.target);
    const isClickOnButton = btn.contains(event.target);
    if (!isClickInsideMenu && !isClickOnButton && phone_menu.classList.contains('active')) {
        phone_menu.classList.remove('active');
    }
});

// slider

const images =  ["img/home1.png" ,"img/home2.png","img/home3.png" ];
let current = 0;

setInterval(function nextImage() {
  current = (current + 1) % images.length; // تغییر ایندکس
  document.getElementById("slider").src = images[current]; // تنظیم تصویر
}, 1500);


document.querySelectorAll('.phone_menu ul li a, .pc_menu li a').forEach(link => {
    link.addEventListener('click', () => {
        phone_menu.classList.remove('active');
        const sectionId = link.textContent.toLowerCase(); 
        const section = document.getElementById(sectionId);
        if (section) {
            const offset = 120;
            const elementPosition = section.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });
        }
    });
});