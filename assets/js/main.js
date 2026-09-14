document.documentElement.classList.add("js");

document.querySelectorAll(".site-header").forEach((header) => {
  const toggle = header.querySelector(".menu-toggle");
  const links = header.querySelectorAll(".header-links a");
  const desktopQuery = window.matchMedia("(min-width: 721px)");

  if (!toggle) {
    return;
  }

  const setOpen = (isOpen) => {
    header.classList.toggle("is-menu-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setOpen(!header.classList.contains("is-menu-open"));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  const handleDesktopChange = (event) => {
    if (event.matches) {
      setOpen(false);
    }
  };

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", handleDesktopChange);
  } else {
    desktopQuery.addListener(handleDesktopChange);
  }

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOpen(false);
    }
  });
});

document.querySelectorAll("[data-download-selector]").forEach((selector) => {
  const select = selector.querySelector("[data-image-choice-select]");
  const title = selector.querySelector("[data-download-title-output]");
  const description = selector.querySelector("[data-download-description-output]");
  const link = selector.querySelector("[data-download-link]");
  const checksumLink = selector.querySelector("[data-download-checksum-link]");
  const unavailable = selector.querySelector("[data-download-unavailable]");

  if (!select || !title || !description || !link || !checksumLink || !unavailable) {
    return;
  }

  const setChoice = (option) => {
    const available = option.dataset.downloadAvailable === "true";
    const downloadTitle = option.dataset.downloadTitle || "";
    const downloadDescription = option.dataset.downloadDescription || "";
    const downloadUrl = option.dataset.downloadUrl || "";
    const checksumUrl = option.dataset.downloadChecksumUrl || "";
    const downloadLabel = option.dataset.downloadLabel || "Download ISO";

    title.textContent = downloadTitle;
    description.textContent = downloadDescription;

    if (available && downloadUrl) {
      link.href = downloadUrl;
      link.textContent = downloadLabel;
      link.classList.remove("is-hidden");
      if (checksumUrl) {
        checksumLink.href = checksumUrl;
        checksumLink.classList.remove("is-hidden");
      } else {
        checksumLink.removeAttribute("href");
        checksumLink.classList.add("is-hidden");
      }
      unavailable.classList.add("is-hidden");
    } else {
      link.removeAttribute("href");
      link.classList.add("is-hidden");
      checksumLink.removeAttribute("href");
      checksumLink.classList.add("is-hidden");
      unavailable.classList.remove("is-hidden");
    }
  };

  select.addEventListener("change", () => {
    setChoice(select.options[select.selectedIndex]);
  });

  setChoice(select.options[select.selectedIndex] || select.options[0]);
});

document.querySelectorAll("[data-contact-user][data-contact-domain][data-contact-tld]").forEach((target) => {
  const address = `${target.dataset.contactUser}@${target.dataset.contactDomain}.${target.dataset.contactTld}`;
  const link = document.createElement("a");

  link.href = `mailto:${address}`;
  link.textContent = address;
  target.replaceChildren(link);
});
