
const contactForm = document.querySelector("#contact-form");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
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
}

if (contactForm) {
    const fields = {
        name: contactForm.querySelector("#name"),
        email: contactForm.querySelector("#email"),
        service: contactForm.querySelector("#service"),
        message: contactForm.querySelector("#message")
    };
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const feedback = contactForm.querySelector("#form-feedback");
    const requiredElements = [...Object.values(fields), submitButton, feedback];

    if (requiredElements.every(Boolean)) {
        const submitButtonLabel = submitButton.textContent.trim();
        const submitButtonInitiallyDisabled = submitButton.disabled;

        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (contactForm.dataset.submitting === "true") return;

            const values = {
                name: fields.name.value.trim(),
                email: fields.email.value.trim(),
                service: fields.service.value.trim(),
                message: fields.message.value.trim()
            };

            if (!values.name || !values.email || !values.service || !values.message) {
                feedback.textContent = "Preencha todos os campos obrigatórios para enviar sua solicitação.";
                return;
            }

            Object.entries(values).forEach(([name, value]) => {
                fields[name].value = value;
            });

            contactForm.dataset.submitting = "true";
            contactForm.setAttribute("aria-busy", "true");
            submitButton.disabled = true;
            submitButton.textContent = "Enviando...";
            feedback.textContent = "Enviando sua solicitação...";

            try {
                if (typeof window.fetch !== "function" || typeof window.FormData !== "function") {
                    throw new Error("Este navegador não oferece suporte ao envio do formulário.");
                }

                const response = await window.fetch(contactForm.action, {
                    method: "POST",
                    body: new window.FormData(contactForm),
                    headers: { Accept: "application/json" }
                });

                if (!response.ok) throw new Error("Formspree respondeu com erro.");

                feedback.textContent = "Sua solicitação foi enviada com sucesso pelo formulário.";
                contactForm.reset();
            } catch {
                feedback.textContent = "Não foi possível enviar sua solicitação agora. Tente novamente mais tarde.";
            } finally {
                delete contactForm.dataset.submitting;
                contactForm.removeAttribute("aria-busy");
                submitButton.disabled = submitButtonInitiallyDisabled;
                submitButton.textContent = submitButtonLabel;
            }
        });
    }
}


const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .project-card, .process-step, .faq-item, .contact form"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const prefersReducedMotion = typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof window.IntersectionObserver === "function" && !prefersReducedMotion) {
    const observer = new window.IntersectionObserver((entries) => {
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
