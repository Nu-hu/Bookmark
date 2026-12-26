
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

// OPEN MENU

function openMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.add("show");

  document.body.classList.add("menu-open");

  menuToggle.setAttribute("aria-expanded", "true");

  menuToggle.setAttribute("aria-label", "Close navigation");
}

// CLOSE MENU

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("show");

  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute("aria-label", "Open navigation");
}

// TOGGLE MENU

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // CLOSE MENU WHEN A LINK IS CLICKED

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // CLOSE MENU WITH ESCAPE KEY

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // CLOSE MENU WHEN RESIZING TO DESKTOP

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });
}


/* =========================================
   2. FEATURES TABS
========================================= */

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

const featureDescription = document.querySelector(
  "#featureDescription"
);

const featurePanel = document.querySelector("#feature-panel");

// CHANGE FEATURE CONTENT

function changeFeature(tab) {
  const selectedFeature = featureContent[tab.dataset.feature];

  if (!selectedFeature) return;

  // UPDATE ACTIVE TAB

  featureTabs.forEach((item) => {
    const selected = item === tab;

    item.classList.toggle("active", selected);

    item.setAttribute("aria-selected", String(selected));

    item.setAttribute("tabindex", selected ? "0" : "-1");
  });

  // UPDATE FEATURE PANEL

  if (featurePanel) {
    featurePanel.setAttribute("aria-labelledby", tab.id);
  }

  // UPDATE CONTENT

  if (featureTitle) {
    featureTitle.textContent = selectedFeature.title;
  }

  if (featureDescription) {
    featureDescription.textContent = selectedFeature.description;
  }

  if (featureImage) {
    featureImage.src = selectedFeature.image;

    featureImage.alt = selectedFeature.alt;
  }
}

// FEATURE TAB CLICK EVENTS

featureTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    changeFeature(tab);
  });
});

// KEYBOARD NAVIGATION FOR TABS

featureTabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % featureTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + featureTabs.length) % featureTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = featureTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextTab = featureTabs[nextIndex];

    nextTab.focus();

    changeFeature(nextTab);
  });
});


/* =========================================
   3. FAQ ACCORDION
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    // Only close other questions when one opens

    if (!item.open) return;

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});


/* =========================================
   4. NEWSLETTER EMAIL VALIDATION
========================================= */

const newsletterForm = document.querySelector("#newsletterForm");

const emailInput = document.querySelector("#email");

const emailField = document.querySelector(".email-field");

const emailError = document.querySelector("#emailError");

const successMessage = document.querySelector("#successMessage");

// DISPLAY EMAIL ERROR

function showEmailError(message) {
  if (!emailField || !emailInput || !emailError) return;

  emailField.classList.add("invalid");

  emailInput.setAttribute("aria-invalid", "true");

  emailError.textContent = message;

  emailError.setAttribute("role", "alert");

  if (successMessage) {
    successMessage.textContent = "";
  }
}

// CLEAR EMAIL ERROR

function clearEmailError() {
  if (!emailField || !emailInput || !emailError) return;

  emailField.classList.remove("invalid");

  emailInput.removeAttribute("aria-invalid");

  emailError.textContent = "";

  emailError.removeAttribute("role");
}

// CLEAR ERROR WHEN USER TYPES

if (emailInput) {
  emailInput.addEventListener("input", clearEmailError);
}

// VALIDATE EMAIL

if (newsletterForm && emailInput) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // CHECK EMPTY EMAIL

    if (!email) {
      showEmailError("Please enter your email address.");

      emailInput.focus();

      return;
    }

    // CHECK INVALID EMAIL

    if (!validEmail) {
      showEmailError("Whoops, make sure it's a valid email.");

      emailInput.focus();

      return;
    }

    // SUCCESS

    clearEmailError();

    if (successMessage) {
      successMessage.textContent =
        "Thanks for signing up!";
    }

    newsletterForm.reset();
  });
}


/* =========================================
   5. INITIALIZATION
========================================= */

// SET DEFAULT MOBILE MENU STATE

if (menuToggle) {
  menuToggle.setAttribute("aria-expanded", "false");
}

// SET DEFAULT FEATURE TAB

const activeFeatureTab = document.querySelector(
  '.feature-tab[aria-selected="true"]'
);

if (activeFeatureTab) {
  featureTabs.forEach((tab) => {
    tab.setAttribute(
      "tabindex",
      tab === activeFeatureTab ? "0" : "-1"
    );
  });
}
