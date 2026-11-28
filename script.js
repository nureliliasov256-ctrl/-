
// Номер WhatsApp
const whatsappNumber = "996XXXXXXXXX";

// Подтверждение присутствия
document.getElementById("rsvp-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guest-name").value.trim();
    const attendance = document.getElementById("attendance").value;

    const message = `Ответ на свадебное приглашение!\nИмя: ${name}\n${attendance}`;

    if (whatsappNumber.includes("X")) {
        alert("Укажи номер WhatsApp в script.js");
        return;
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
});


// Появление текста и фотографий при прокрутке
const photoRevealElements = document.querySelectorAll(
    ".second-photo, .third-photo"
);

const textRevealElements = document.querySelectorAll(
    ".invitation p, .invitation h1, .invitation h2, .date span, .names span, .names b, " +
    ".calendar small, .calendar strong, .event, .map-link, .scroll, .photo-monogram, " +
    "footer small, .rsvp button"
);

const delaysByParent = new Map();
let textRevealIndex = 0;

textRevealElements.forEach(element => {
    const parent = element.parentElement;
    const delay = delaysByParent.get(parent) || 0;
    element.style.setProperty("--text-reveal-delay", `${delay}ms`);
    delaysByParent.set(parent, delay + 55);
    const direction = textRevealIndex % 2 === 0
        ? "text-reveal--left"
        : "text-reveal--right";
    element.classList.add("text-reveal", direction);
    textRevealIndex += 1;
});

photoRevealElements.forEach(element => {
    element.classList.add("reveal");
});

const observeOnce = (elements, visibleClass) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(visibleClass);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

observeOnce(photoRevealElements, "show");
observeOnce(textRevealElements, "text-visible");
