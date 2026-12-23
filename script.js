
const contactForm = document.querySelector("#contact-form");
// Preencha futuramente com código do país, DDD e número, somente dígitos.
const whatsappPhone = "";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        navLinks.classList.remove("is-open");
    });
});

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const service = document.querySelector("#service").value;
    const message = document.querySelector("#message").value.trim();
    const feedback = document.querySelector("#form-feedback");
    const whatsappLink = document.querySelector("#whatsapp-link");

    whatsappLink.hidden = true;
    whatsappLink.removeAttribute("href");

    if (!name || !email || !service || !message) {
        feedback.textContent = "Preencha todos os campos para preparar sua mensagem.";
        return;
    }

    const phone = whatsappPhone.replace(/\D/g, "");

    if (!phone) {
        feedback.textContent = "O WhatsApp ainda precisa ser configurado. Adicione o número autorizado no início do arquivo script.js.";
        return;
    }

    const text = `Olá! Meu nome é ${name}.
Meu e-mail: ${email}
Tipo de serviço: ${service}

Minha ideia:
${message}`;

    const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    feedback.textContent = "Mensagem preparada. Abra o WhatsApp pelo link abaixo, revise o conteúdo e toque em Enviar para concluir o contato.";
    whatsappLink.href = whatsappURL;
    whatsappLink.hidden = false;
});


const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .project-card, .process-step, .faq-item, .contact form"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});
} else {
    revealElements.forEach((element) => element.classList.add("active"));
}
