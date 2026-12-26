(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    throw new Error("Portfolio content is missing. Check that portfolio-content.js loads before portfolio-app.js.");
  }

  const element = (tagName, className, text) => {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const appendText = (parent, tagName, className, text) => {
    if (!text) return;
    parent.appendChild(element(tagName, className, text));
  };

  const thumbnailImagePath = (path) => path.replace(/(\.(?:jpe?g|png))$/i, ".thumb$1");

  const setThumbnailImageSource = (image, source) => {
    const thumbnailPath = thumbnailImagePath(source);
    if (thumbnailPath === source) {
      image.src = source;
      return;
    }

    image.addEventListener("error", () => {
      image.src = source;
    }, { once: true });
    image.src = thumbnailPath;
  };

  const updateGalleryControls = (track) => {
    const buttons = track.parentElement.querySelectorAll(".gallery-arrow");
    buttons[0].disabled = track.scrollLeft <= 1;
    buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };

  const gallerySlides = (track) => [...track.querySelectorAll(".gallery-slide")];

  const getCenteredSlideIndex = (track) => {
    const slides = gallerySlides(track);
    if (slides.length === 0) return -1;

    const trackCenter = track.getBoundingClientRect().left + track.clientLeft + track.clientWidth / 2;
    return slides.reduce((closestIndex, slide, index) => {
      const closest = slides[closestIndex];
      const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2;
      const closestCenter = closest.getBoundingClientRect().left + closest.clientWidth / 2;
      return Math.abs(slideCenter - trackCenter) < Math.abs(closestCenter - trackCenter)
        ? index
        : closestIndex;
    }, 0);
  };

  const centerGallerySlide = (track, index, behavior) => {
    const slides = gallerySlides(track);
    const slide = slides[index];
    if (!slide) return;

    const trackCenter = track.getBoundingClientRect().left + track.clientLeft + track.clientWidth / 2;
    const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2;
    track.scrollBy({
      left: slideCenter - trackCenter,
      behavior
    });
  };

  document.querySelectorAll("[data-artist-name]").forEach((node) => {
    node.textContent = data.artist.toUpperCase();
  });

  const navigation = document.querySelector("[data-navigation]");
  data.navigation.filter((item) => item.hidden !== true).forEach((item) => {
    const listItem = element("li");
    const link = element("a", "", item.label);
    link.href = `#${item.id}`;
    listItem.appendChild(link);
    navigation.appendChild(listItem);
  });

  const featuredWork = document.querySelector("[data-featured-work]");
  const featuredImage = element("img", "featured-image");
  featuredImage.src = data.featuredWork.image;
  featuredImage.alt = [data.featuredWork.title, data.featuredWork.detail].filter(Boolean).join(", ");
  featuredImage.fetchPriority = "high";
  featuredImage.decoding = "async";
  featuredWork.appendChild(featuredImage);
  const featuredCaption = element("figcaption", "image-caption");
  appendText(featuredCaption, "em", "caption-title", data.featuredWork.title);
  appendText(featuredCaption, "span", "caption-detail", data.featuredWork.detail);
  featuredWork.appendChild(featuredCaption);

  const pagesRoot = document.querySelector("[data-pages]");
  const currentYear = document.querySelector("[data-current-year]");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  const projectPageId = (gallery, project) => `${gallery.id}--${project.id}`;

  const createWorkCaption = (gallery, item) => {
    const showPaintingDot = gallery.id === "peintures" && item.redDot === true;
    const caption = element(
      "figcaption",
      showPaintingDot ? "image-caption painting-dot-caption" : "image-caption"
    );
    if (showPaintingDot) {
      const dot = element("span", "painting-title-dot");
      dot.setAttribute("aria-hidden", "true");
      caption.appendChild(dot);
    }
    appendText(caption, "em", "caption-title", item.title);
    appendText(caption, "span", "caption-detail", item.detail);
    return caption;
  };

  const renderPaintingGalleryPage = (gallery, items, pageId, title) => {
    const page = element("section", "page-view gallery-page painting-gallery-page");
    page.id = pageId;
    page.dataset.page = "";
    page.setAttribute("aria-label", title || gallery.title);

    const heading = element("div", "gallery-heading");
    appendText(heading, "h2", "sr-only", title || gallery.title);
    const controls = element("div", "gallery-controls");
    const previous = element("button", "gallery-arrow", "←");
    previous.type = "button";
    previous.setAttribute("aria-label", "Œuvre précédente — Peintures");
    const next = element("button", "gallery-arrow", "→");
    next.type = "button";
    next.setAttribute("aria-label", "Œuvre suivante — Peintures");
    controls.append(previous, next);
    heading.appendChild(controls);
    page.appendChild(heading);

    const viewer = element("div", "painting-viewer");
    viewer.tabIndex = 0;
    viewer.setAttribute("role", "group");
    viewer.setAttribute("aria-label", "Œuvre sélectionnée — Peintures");
    viewer.setAttribute("aria-live", "polite");
    page.appendChild(viewer);

    const thumbnails = element("div", "painting-thumbnails");
    thumbnails.tabIndex = 0;
    thumbnails.setAttribute("role", "group");
    thumbnails.setAttribute("aria-label", "Choisir une peinture");
    const thumbnailButtons = items.map((item, index) => {
      const button = element("button", "painting-thumbnail");
      button.type = "button";
      button.setAttribute(
        "aria-label",
        `${item.title || `Œuvre ${index + 1}`}${item.redDot === true ? " — Vendue" : ""}`
      );
      button.setAttribute("aria-pressed", "false");

      if (item.image || item.poster) {
        const image = element("img", "painting-thumbnail-image");
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        setThumbnailImageSource(image, item.image || item.poster);
        button.appendChild(image);
      } else {
        button.appendChild(element("span", "painting-thumbnail-placeholder", "Œuvre"));
      }

      if (item.redDot === true) {
        const soldMarker = element("span", "painting-thumbnail-sold-marker");
        soldMarker.setAttribute("aria-hidden", "true");
        button.appendChild(soldMarker);
      }
      button.addEventListener("click", () => selectWork(index));
      thumbnails.appendChild(button);
      return button;
    });
    page.appendChild(thumbnails);

    let selectedIndex = -1;
    const selectWork = (index, scrollThumbnail = false) => {
      if (index < 0 || index >= items.length) return;
      selectedIndex = index;
      const item = items[index];
      viewer.replaceChildren();

      const figure = element("figure", "painting-current");
      if (item.vimeo) {
        const embedUrl = window.PORTFOLIO_MEDIA.getVimeoEmbedUrl(item.vimeo);
        if (embedUrl) {
          const iframe = element("iframe", "gallery-vimeo-embed painting-current-video");
          iframe.src = embedUrl;
          iframe.title = item.title || "Vimeo video player";
          iframe.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";
          iframe.allowFullscreen = true;
          iframe.referrerPolicy = "strict-origin-when-cross-origin";
          figure.appendChild(iframe);
        } else {
          figure.appendChild(element("p", "media-error", "This Vimeo video link is invalid."));
        }
      } else if (item.video) {
        const video = element("video", "gallery-video painting-current-video");
        video.controls = true;
        video.preload = "none";
        video.playsInline = true;
        video.setAttribute("aria-label", item.title || "Œuvre vidéo");
        if (item.poster) video.poster = item.poster;
        const source = element("source");
        source.src = item.video;
        const extension = item.video.split(".").pop().toLowerCase();
        if (extension === "mp4") source.type = "video/mp4";
        if (extension === "webm") source.type = "video/webm";
        video.appendChild(source);
        figure.appendChild(video);
      } else if (item.image) {
        const image = element("img", "painting-main-image");
        image.src = item.image;
        image.alt = item.title || "";
        image.fetchPriority = "high";
        image.decoding = "async";
        figure.appendChild(image);
      } else {
        figure.appendChild(element("p", "painting-thumbnail-placeholder", "Aucune image"));
      }
      figure.appendChild(createWorkCaption(gallery, item));
      viewer.appendChild(figure);

      thumbnailButtons.forEach((button, buttonIndex) => {
        const isSelected = buttonIndex === selectedIndex;
        button.classList.toggle("is-selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });
      previous.disabled = selectedIndex === 0;
      next.disabled = selectedIndex === items.length - 1;
      if (scrollThumbnail) {
        thumbnailButtons[selectedIndex].scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: "smooth"
        });
      }
    };

    previous.addEventListener("click", () => selectWork(selectedIndex - 1, true));
    next.addEventListener("click", () => selectWork(selectedIndex + 1, true));
    page.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.target instanceof HTMLVideoElement || event.target.closest(".gallery-controls")) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      selectWork(selectedIndex + direction, true);
    });

    if (items.length === 0) {
      viewer.appendChild(element("p", "gallery-empty-message", "Aucune œuvre pour le moment."));
      previous.disabled = true;
      next.disabled = true;
    } else {
      selectWork(0);
    }
    pagesRoot.appendChild(page);
  };

  const renderGalleryPage = (gallery, items, pageId, title, backLink, projectDescription = "") => {
    if (gallery.id === "peintures") {
      renderPaintingGalleryPage(gallery, items, pageId, title);
      return;
    }

    const page = element("section", "page-view gallery-page");
    page.id = pageId;
    page.dataset.page = "";
    const galleryLabel = title || gallery.title;
    page.setAttribute("aria-label", title ? `${gallery.title} — ${title}` : gallery.title);

    const heading = element("div", "gallery-heading");
    if (backLink) {
      const back = element("a", "project-back-link", `← ${gallery.title}`);
      back.href = `#${gallery.id}`;
      heading.appendChild(back);
    } else {
      appendText(heading, "h2", "sr-only", title);
    }
    const controls = element("div", "gallery-controls");
    const trackId = `gallery-${pageId}`;
    const previous = element("button", "gallery-arrow", "←");
    previous.type = "button";
    previous.setAttribute("aria-label", `Œuvre précédente — ${galleryLabel}`);
    previous.dataset.scroll = "-1";
    const next = element("button", "gallery-arrow", "→");
    next.type = "button";
    next.setAttribute("aria-label", `Œuvre suivante — ${galleryLabel}`);
    next.dataset.scroll = "1";
    controls.append(previous, next);
    heading.appendChild(controls);
    page.appendChild(heading);

    const track = element("div", "gallery-track");
    track.id = trackId;
    track.tabIndex = 0;
    track.setAttribute("role", "region");
    track.setAttribute("aria-label", `${galleryLabel} — galerie horizontale`);

    items.forEach((item) => {
      const hasMedia = item.image || item.video || item.vimeo;
      const figure = element("figure", hasMedia ? "gallery-slide" : "gallery-slide text-slide");

      if (item.vimeo) {
        const embedUrl = window.PORTFOLIO_MEDIA.getVimeoEmbedUrl(item.vimeo);
        if (embedUrl) {
          const iframe = element("iframe", "gallery-vimeo-embed");
          iframe.src = embedUrl;
          iframe.title = item.title || "Vimeo video player";
          iframe.loading = "lazy";
          iframe.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";
          iframe.allowFullscreen = true;
          iframe.referrerPolicy = "strict-origin-when-cross-origin";
          figure.appendChild(iframe);
        } else {
          figure.appendChild(element("p", "media-error", "This Vimeo video link is invalid."));
        }
      } else if (item.video) {
        const video = element("video", "gallery-video");
        video.controls = true;
        video.preload = "none";
        video.playsInline = true;
        video.setAttribute("aria-label", item.title || "Œuvre vidéo");
        if (item.poster) video.poster = item.poster;

        const source = element("source");
        source.src = item.video;
        const extension = item.video.split(".").pop().toLowerCase();
        if (extension === "mp4") source.type = "video/mp4";
        if (extension === "webm") source.type = "video/webm";
        video.appendChild(source);
        figure.appendChild(video);
      } else if (item.image) {
        const image = element("img", "gallery-image");
        image.src = item.image;
        image.alt = item.title || "";
        image.loading = "lazy";
        image.decoding = "async";
        figure.appendChild(image);
      }

      figure.appendChild(createWorkCaption(gallery, item));
      track.appendChild(figure);
    });

    if (items.length === 0) {
      track.classList.add("empty-gallery");
      track.appendChild(element("p", "gallery-empty-message", "Aucune œuvre pour le moment."));
    } else if (items.length > 1) {
      track.classList.add("has-multiple-slides");
    }
    const updateControls = () => updateGalleryControls(track);

    controls.querySelectorAll("[data-scroll]").forEach((button) => {
      button.addEventListener("click", () => {
        const index = getCenteredSlideIndex(track);
        const nextIndex = index + Number(button.dataset.scroll);
        centerGallerySlide(track, nextIndex, "smooth");
      });
    });

    track.addEventListener("click", (event) => {
      if (!(event.target instanceof Element) || event.target.closest("a, button")) return;
      const slide = event.target.closest(".gallery-slide");
      if (!slide || !track.contains(slide)) return;
      const slides = gallerySlides(track);
      centerGallerySlide(track, slides.indexOf(slide), "smooth");
    });

    track.addEventListener("scroll", updateControls, { passive: true });
    track.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      centerGallerySlide(track, getCenteredSlideIndex(track) + direction, "smooth");
    });
    window.addEventListener("resize", updateControls);
    page.appendChild(track);
    if (projectDescription) {
      const description = element("p", "project-description");
      const marker = element("span", "project-description-marker", "•");
      marker.setAttribute("aria-hidden", "true");
      description.append(marker, element("span", "project-description-text", projectDescription));
      page.appendChild(description);
    }
    pagesRoot.appendChild(page);
    requestAnimationFrame(updateControls);
  };

  data.galleries.forEach((gallery) => {
    if (!Array.isArray(gallery.projects)) {
      renderGalleryPage(gallery, gallery.items, gallery.id, gallery.title, false);
      return;
    }

    const page = element("section", "page-view project-index-page");
    page.id = gallery.id;
    page.dataset.page = "";
    page.setAttribute("aria-label", gallery.title);
    appendText(page, "h2", "project-index-title", gallery.title);

    if (gallery.projects.length === 0) {
      page.appendChild(element("p", "project-empty-message", "Aucun projet pour le moment."));
    } else {
      const grid = element("div", "project-grid");
      gallery.projects.forEach((project, index) => {
        const card = element("a", "project-card");
        card.href = `#${projectPageId(gallery, project)}`;
        if (!project.title && !project.detail) card.setAttribute("aria-label", `Project ${index + 1}`);
        const thumbnailPath = project.thumbnail ||
          project.items.find((item) => item.image)?.image ||
          project.items.find((item) => item.poster)?.poster ||
          "";

        if (thumbnailPath) {
          const thumbnail = element("img", "project-thumbnail");
          thumbnail.alt = project.title || "";
          thumbnail.loading = "lazy";
          thumbnail.decoding = "async";
          setThumbnailImageSource(thumbnail, thumbnailPath);
          thumbnail.addEventListener("error", () => {
            thumbnail.replaceWith(element("span", "project-thumbnail-placeholder", "Image non disponible"));
          }, { once: true });
          card.appendChild(thumbnail);
        } else {
          card.appendChild(element("span", "project-thumbnail-placeholder", "Ajouter une image"));
        }

        const caption = element("span", "image-caption project-card-caption");
        appendText(caption, "span", "project-card-title caption-title", project.title);
        appendText(caption, "span", "project-card-detail caption-detail", project.detail);
        if (project.title || project.detail) card.appendChild(caption);
        grid.appendChild(card);
      });
      page.appendChild(grid);
    }

    pagesRoot.appendChild(page);
    gallery.projects.forEach((project) => {
      renderGalleryPage(
        gallery,
        project.items,
        projectPageId(gallery, project),
        project.title,
        true,
        project.description || ""
      );
    });
  });

  const experience = element("section", "page-view text-page");
  experience.id = "experiences";
  experience.dataset.page = "";
  experience.setAttribute("aria-label", "Expériences");
  appendText(experience, "h2", "page-title", "Expériences");
  data.experience.forEach((entry) => {
    const article = element("article", "experience-entry");
    appendText(article, "h3", "experience-role", entry.role);
    const details = element("ul", "experience-list");
    entry.details.forEach((detail) => details.appendChild(element("li", "", detail)));
    article.appendChild(details);
    experience.appendChild(article);
  });
  pagesRoot.appendChild(experience);

  const biography = element("section", "page-view text-page");
  biography.id = "biographie";
  biography.dataset.page = "";
  biography.setAttribute("aria-label", "À propos");
  appendText(biography, "h2", "page-title", "À propos");
  appendText(biography, "p", "biography-copy", data.biography);
  pagesRoot.appendChild(biography);

  const contact = element("section", "page-view text-page");
  contact.id = "contact";
  contact.dataset.page = "";
  contact.setAttribute("aria-label", "Contact");
  appendText(contact, "h2", "page-title", "Contact");
  appendText(contact, "p", "contact-copy", data.contact.text);
  if (data.contact.email) {
    const email = element("a", "contact-link", data.contact.email);
    email.href = `mailto:${data.contact.email}`;
    contact.appendChild(email);
  }
  if (data.contact.phone) {
    const phone = element("a", "contact-link", data.contact.phone);
    phone.href = `tel:${data.contact.phone.replace(/[^\d+]/g, "")}`;
    contact.appendChild(phone);
  }
  pagesRoot.appendChild(contact);

  const pages = [...document.querySelectorAll("[data-page]")];
  const navigationLinks = [...navigation.querySelectorAll("a")];
  const showCurrentPage = () => {
    const requestedId = window.location.hash.slice(1) || "home";
    const pageId = pages.some((page) => page.id === requestedId) ? requestedId : "home";
    pages.forEach((page) => {
      page.hidden = page.id !== pageId;
    });
    const currentGallery = document.getElementById(pageId).querySelector(".gallery-track");
    if (currentGallery) updateGalleryControls(currentGallery);
    navigationLinks.forEach((link) => {
      if (link.hash === `#${pageId}`) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("hashchange", showCurrentPage);
  showCurrentPage();
})();
