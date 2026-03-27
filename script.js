const portfolioConfig = {
  photoSrc: "assets/PROFILE.jpg",
  projectLinks: {
    bharatqr: {
      github: "https://github.com/Nikhiljha-11",
      external: "",
    },
    "flight-management": {
      github: "https://github.com/Nikhiljha-11",
      external: "",
    },
    "scalable-architecture": {
      github: "https://github.com/Nikhiljha-11",
      external: "",
    },
  },
};

const sectionIds = ["work", "skills", "experience", "contact"];
const navLinks = [...document.querySelectorAll(".nav-links a")];

const sectionMap = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const currentId = entry.target.id;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("is-active", isActive);
      });
    });
  },
  {
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0.01,
  }
);

sectionMap.forEach((section) => activeObserver.observe(section));

const profileContainer = document.querySelector(".profile-placeholder");
const profilePhoto = document.getElementById("profile-photo");

if (profilePhoto && profileContainer) {
  profilePhoto.src = portfolioConfig.photoSrc;

  profilePhoto.addEventListener("load", () => {
    profileContainer.classList.add("has-image");
  });

  profilePhoto.addEventListener("error", () => {
    profileContainer.classList.remove("has-image");
  });
}

const projectLinkEls = [...document.querySelectorAll(".project-links a")];

projectLinkEls.forEach((anchor) => {
  const project = anchor.dataset.project;
  const linkType = anchor.dataset.linkType;
  const configuredLink = project && linkType ? portfolioConfig.projectLinks?.[project]?.[linkType] : "";

  if (configuredLink) {
    anchor.href = configuredLink;
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
    anchor.classList.remove("is-disabled");
    anchor.removeAttribute("aria-disabled");
    return;
  }

  anchor.href = "#";
  anchor.classList.add("is-disabled");
  anchor.setAttribute("aria-disabled", "true");
  anchor.title = "Add this URL in script.js -> portfolioConfig.projectLinks";
  anchor.addEventListener("click", (event) => event.preventDefault());
});
