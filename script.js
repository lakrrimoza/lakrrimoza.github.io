
// Находим форму обратной связи
const contactForm = document.getElementById("contact-form");

// Находим место для вывода сообщения
const formStatus = document.getElementById("form-status");

// Обрабатываем отправку формы
contactForm.addEventListener("submit", function(event) {

    // Отменяем стандартную отправку формы
    event.preventDefault();

    // Получаем данные из полей
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Проверяем заполнение полей
    if (name === "" || email === "" || message === "") {
        formStatus.textContent = "Пожалуйста, заполните все поля.";
        formStatus.style.color = "#ff7777";
        return;
    }

    // Проверяем корректность электронной почты
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Введите корректный Email.";
        formStatus.style.color = "#ff7777";
        return;
    }

    // Выводим сообщение об успешной проверке
    formStatus.textContent = "Спасибо, " + name + "! Данные заполнены правильно.";
    formStatus.style.color = "#77cc88";

    // Очищаем форму
    contactForm.reset();
});


// Плавная прокрутка по ссылкам меню
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
