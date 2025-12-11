// ====== MENU ICON ======
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// ====== EmailJS Contact Form Integration ======
(function () {
    const SERVICE_ID = "service_fozmodj";
    const TEMPLATE_ID = "template_ql8pq9j";  // NEW TEMPLATE ID
    const PUBLIC_KEY = "VKZ3bQpkJQ_6wKCSQ";

    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("statusMessage");

    function setStatus(text, color) {
        statusEl.textContent = text;
        statusEl.style.color = color;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        setStatus("Sending...", "blue");

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
            .then(() => {
                setStatus("Message sent successfully!", "green");
                form.reset();
            })
            .catch((err) => {
                console.error("EmailJS Error:", err);
                setStatus("Failed to send message. Please try again!", "red");
            });
    });
})();
