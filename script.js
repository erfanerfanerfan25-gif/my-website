// منو موبایل
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('nav ul');
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// اعتبارسنجی فرم
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "لطفاً همه فیلدها را پر کنید!";
    } else {
        formMessage.style.color = "green";
        formMessage.textContent = "پیام شما با موفقیت ارسال شد!";
        form.reset();
    }
});

// افکت ساده Scroll Reveal
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + window.innerHeight - 100;
    sections.forEach(section => {
        if(scrollY > section.offsetTop) {
            section.style.opacity = 1;
            section.style.transform = "translateY(0)";
            section.style.transition = "all 0.8s ease-out";
        } else {
            section.style.opacity = 0;
            section.style.transform = "translateY(50px)";
        }
    });
});