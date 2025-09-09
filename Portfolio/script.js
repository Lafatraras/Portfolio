// Effet fade-in au scroll
const faders = document.querySelectorAll(".fade-in");

const appearOnScroll = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Validation formulaire
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Merci ! Votre message a été envoyé.");
  this.reset();
});
// Animation barres de compétences
document.addEventListener("DOMContentLoaded", () => {
  const skillsSection = document.querySelector("#skills");
  const skillBars = document.querySelectorAll(".progress-bar div");

  const options = {
    root: null,
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const targetWidth = bar.getAttribute("data-width");
          bar.style.width = targetWidth;
        });
        observer.unobserve(skillsSection); // évite de rejouer l’anim
      }
    });
  }, options);

  observer.observe(skillsSection);
});
// Sélection du formulaire
const form = document.querySelector(".contact-form");

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // empêche l'envoi classique

  // Récupérer les valeurs des champs
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  // Vérification simple
  if (!name || !email || !message) {
    alert("⚠️ Merci de remplir tous les champs !");
    return;
  }

  // Vérification email avec regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("⚠️ Merci de saisir une adresse email valide !");
    return;
  }

  // Envoi via Formspree
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      alert("✅ Merci " + name + "! Votre message a bien été envoyé.");
      form.reset(); // vide les champs
    } else {
      alert("❌ Une erreur est survenue, merci de réessayer.");
    }
  } catch (error) {
    alert("❌ Impossible de contacter le serveur.");
  }
});
