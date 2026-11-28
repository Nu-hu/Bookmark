// MOBILE NAVIGATION

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");

  navLinks.classList.remove("show");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Open navigation" : "Close navigation",
  );

  navLinks.classList.toggle("show", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// FEATURES TABS

const featureContent = {
  bookmark: {
    title: "Bookmark in one click",

    description:
      "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.",

    image: "images/illustration-features-tab-1.svg",

    alt: "Bookmark manager browser illustration",
  },

  search: {
    title: "Intelligent search",

    description:
      "Our powerful search feature will help you find saved sites in no time at all. No need to scroll through all of your bookmarks.",

    image: "images/illustration-features-tab-2.svg",

    alt: "Illustration showing a browser search feature",
  },

  sharing: {
    title: "Share your bookmarks",

    description:
      "Easily share your bookmarks and collections with others. Create a shared collection and keep everyone up to date.",

    image: "images/illustration-features-tab-3.svg",

    alt: "Illustration showing shared bookmarks",
  },
};

const featureTabs = document.querySelectorAll(".feature-tab");

const featureImage = document.querySelector("#featureImage");

const featureTitle = document.querySelector("#featureTitle");

const featureDescription = document.querySelector("#featureDescription");

const featurePanel = document.querySelector("#feature-panel");

featureTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedFeature = featureContent[tab.dataset.feature];

    if (!selectedFeature) return;

    featureTabs.forEach((item) => {
      const selected = item === tab;

      item.classList.toggle("active", selected);

      item.setAttribute("aria-selected", String(selected));
    });

    featurePanel.setAttribute("aria-labelledby", tab.id);

    featureTitle.textContent = selectedFeature.title;

    featureDescription.textContent = selectedFeature.description;

    featureImage.src = selectedFeature.image;

    featureImage.alt = selectedFeature.alt;
  });
});

// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});

// NEWSLETTER EMAIL VALIDATION

const newsletterForm = document.querySelector("#newsletterForm");

const emailInput = document.querySelector("#email");

const emailField = document.querySelector(".email-field");

const emailError = document.querySelector("#emailError");

const successMessage = document.querySelector("#successMessage");

function showEmailError(message) {
  emailField.classList.add("invalid");

  emailInput.setAttribute("aria-invalid", "true");

  emailError.textContent = message;

  successMessage.textContent = "";
}

function clearEmailError() {
  emailField.classList.remove("invalid");

  emailInput.removeAttribute("aria-invalid");

  emailError.textContent = "";
}

emailInput.addEventListener("input", clearEmailError);

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!email) {
    showEmailError("Please enter your email address.");

    emailInput.focus();

    return;
  }

  if (!validEmail) {
    showEmailError("Whoops, make sure it's a valid email.");

    emailInput.focus();

    return;
  }

  clearEmailError();

  successMessage.textContent = "Thanks for signing up!";

  newsletterForm.reset();
});
