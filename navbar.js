const siteNavbar = document.querySelector(".site-navbar");
const siteNavToggle = document.querySelector(".site-nav-toggle");

if (siteNavbar && siteNavToggle) {
  const playlists = [
    { label: "ilayda", url: "https://open.spotify.com/playlist/5ih6d8KQbaGKsivBhJwgQh?si=473971c8a8e347dc" },
    { label: "ilayda", url: "https://open.spotify.com/playlist/7LFztVbzR9jMkhG9X1TkOL?si=033b408f473448a9" },
    { label: "zehra", url: "https://open.spotify.com/playlist/3bzAD8a04WtIxSpRDzsxW9?si=ab3c6409e6ce43ec" },
    { label: "zehra", url: "https://open.spotify.com/playlist/4XKyZzDcE5tQjH1d1o4wvq?si=303e5ffb310a4fcf" }
  ];

  const playlistLink = siteNavbar.querySelector(".lofi-playlist-button");
  if (playlistLink) {
    const playlistItem = playlistLink.closest("li");
    playlistItem.classList.add("playlist-menu-item");
    const playlistMenu = document.createElement("div");
    playlistMenu.className = "playlist-menu";
    playlistMenu.id = "playlistMenu";
    playlistMenu.setAttribute("role", "menu");
    playlistMenu.hidden = true;

    playlists.forEach((playlist) => {
      const link = document.createElement("a");
      link.href = playlist.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("role", "menuitem");
      const normalizedLabel = playlist.label
        .trim()
        .toLocaleLowerCase("tr")
        .replace(/ı/g, "i");
      const colorClass = normalizedLabel === "ilayda" ? "playlist-green" : "playlist-pink";
      link.className = `playlist-menu-link ${colorClass}`;
      link.textContent = `${normalizedLabel === "ilayda" ? "★" : "♥"} ${playlist.label}`;
      link.addEventListener("click", () => {
        playlistMenu.hidden = true;
        playlistLink.setAttribute("aria-expanded", "false");
      });
      playlistMenu.appendChild(link);
    });

    playlistItem.appendChild(playlistMenu);
    playlistLink.setAttribute("aria-haspopup", "menu");
    playlistLink.setAttribute("aria-controls", "playlistMenu");
    playlistLink.setAttribute("aria-expanded", "false");
    playlistLink.removeAttribute("target");
    playlistLink.removeAttribute("rel");
    playlistLink.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isOpen = playlistLink.getAttribute("aria-expanded") === "true";
      playlistMenu.hidden = isOpen;
      playlistLink.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  if (!siteNavbar.querySelector(".navbar-brand")) {
    const homeLink = siteNavbar.querySelector(".site-navigation-list a");
    const brand = document.createElement("a");
    brand.className = "navbar-brand";
    brand.href = homeLink ? homeLink.getAttribute("href") : "index.html";
    brand.setAttribute("aria-label", "journaling ana sayfa");
    brand.innerHTML = `
      <svg class="navbar-flower" viewBox="0 0 40 40" aria-hidden="true">
        <g class="navbar-flower-petals">
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(72 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(144 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(216 20 20)"/>
          <ellipse cx="20" cy="9" rx="6" ry="8" fill="#F4BDD2" transform="rotate(288 20 20)"/>
        </g>
        <circle cx="20" cy="20" r="7" fill="#F7DEA3"/>
      </svg>
      <span>journaling</span>
    `;
    siteNavbar.querySelector(".site-navbar-inner").prepend(brand);
  }

  const aboutMenuItem = siteNavbar.querySelector(".about-menu-item");
  const aboutMenuButton = siteNavbar.querySelector(".about-menu-button");
  const search = siteNavbar.querySelector(".site-search");
  const searchToggle = siteNavbar.querySelector(".site-search-toggle");
  if (searchToggle && !searchToggle.querySelector(".site-search-label-text")) {
    const searchLabel = document.createElement("span");
    searchLabel.className = "site-search-label-text";
    searchLabel.textContent = "Search";
    searchToggle.appendChild(searchLabel);
  }
  const searchPanel = siteNavbar.querySelector(".site-search-panel");
  const searchInput = siteNavbar.querySelector("#siteSearchInput");
  const searchResults = siteNavbar.querySelector(".site-search-results");
  const saveBookmarkButton = siteNavbar.querySelector(".save-bookmark-button");
  const bookmarkStorageKey = "journaling-home-bookmarked";

  function closeSiteNavigation() {
    siteNavbar.classList.remove("is-open");
    siteNavToggle.setAttribute("aria-expanded", "false");
    siteNavToggle.setAttribute("aria-label", "Open menu");
  }

  function closeAbout() {
    aboutMenuItem.classList.remove("is-open");
    aboutMenuButton.setAttribute("aria-expanded", "false");
  }

  function closeSearch() {
    searchPanel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  }

  function updateSearchResults() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    searchResults.replaceChildren();

    if (!query) return;

    const headings = [...document.querySelectorAll(
      ".journal-board h1, .journal-board h2, .journal-board h3, .journal-types-banner h1, .journal-type-content h2, .planner-title-frame h1, .planner-card h2, .junk-journal-page h1, .junk-section h2, .junk-section h3, .writing-ideas-page h1, .topic-picker__option"
    )].map((heading) => ({
      label: heading.textContent.replace(/[★♥]/g, "").trim(),
      element: heading
    }));
    const pageLinks = [...document.querySelectorAll(".topic-list a[href^='pages/']")]
      .map((link) => ({
        label: link.textContent.trim(),
        href: link.getAttribute("href")
      }));
    const matches = [...headings, ...pageLinks]
      .filter((item) => item.label.toLocaleLowerCase().includes(query))
      .slice(0, 8);

    matches.forEach((match) => {
      const item = document.createElement("li");
      if (match.element) {
        const result = document.createElement("button");
        result.type = "button";
        result.textContent = match.label;
        result.addEventListener("click", () => {
          match.element.scrollIntoView({ behavior: "smooth", block: "center" });
          closeSearch();
          closeSiteNavigation();
        });
        item.appendChild(result);
      } else {
        const result = document.createElement("a");
        result.href = match.href;
        result.textContent = match.label;
        item.appendChild(result);
      }
      searchResults.appendChild(item);
    });

    if (matches.length === 0) {
      const emptyMessage = document.createElement("li");
      emptyMessage.textContent = "No results found.";
      searchResults.appendChild(emptyMessage);
    }
  }

  function setBookmarkSaved(isSaved) {
    saveBookmarkButton.classList.toggle("is-saved", isSaved);
    saveBookmarkButton.setAttribute("aria-pressed", String(isSaved));
    saveBookmarkButton.setAttribute("aria-label", isSaved ? "Remove saved bookmark" : "Save");
    localStorage.setItem(bookmarkStorageKey, String(isSaved));
  }

  siteNavToggle.addEventListener("click", () => {
    const isExpanded = siteNavToggle.getAttribute("aria-expanded") === "true";
    siteNavbar.classList.toggle("is-open", !isExpanded);
    siteNavToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNavToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  });

  aboutMenuButton.addEventListener("click", () => {
    if (!window.matchMedia("(hover: none)").matches) return;

    const isExpanded = aboutMenuButton.getAttribute("aria-expanded") === "true";
    aboutMenuItem.classList.toggle("is-open", !isExpanded);
    aboutMenuButton.setAttribute("aria-expanded", String(!isExpanded));
  });

  searchToggle.addEventListener("click", () => {
    const isExpanded = searchToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeSearch();
      return;
    }

    closeAbout();
    searchPanel.hidden = false;
    searchToggle.setAttribute("aria-expanded", "true");
    searchInput.focus();
  });

  searchInput.addEventListener("input", updateSearchResults);

  saveBookmarkButton.addEventListener("click", () => {
    const isSaved = saveBookmarkButton.getAttribute("aria-pressed") === "true";
    setBookmarkSaved(!isSaved);
  });
  setBookmarkSaved(localStorage.getItem(bookmarkStorageKey) === "true");

  siteNavbar.querySelectorAll(".site-navigation a").forEach((link) => {
    link.addEventListener("click", () => {
      closeSiteNavigation();
      closeSearch();
    });
  });

  document.addEventListener("click", (event) => {
    if (!aboutMenuItem.contains(event.target)) closeAbout();
    if (!search.contains(event.target)) closeSearch();
    const playlistMenu = siteNavbar.querySelector(".playlist-menu");
    const playlistButton = siteNavbar.querySelector(".lofi-playlist-button");
    if (playlistMenu && playlistButton &&
        !playlistMenu.contains(event.target) &&
        !playlistButton.contains(event.target)) {
      playlistMenu.hidden = true;
      playlistButton.setAttribute("aria-expanded", "false");
    }
    if (!siteNavbar.contains(event.target)) closeSiteNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const searchWasOpen = !searchPanel.hidden;
      closeAbout();
      closeSearch();
      const playlistMenu = siteNavbar.querySelector(".playlist-menu");
      const playlistButton = siteNavbar.querySelector(".lofi-playlist-button");
      const playlistWasOpen = playlistMenu && !playlistMenu.hidden;
      if (playlistMenu) playlistMenu.hidden = true;
      if (playlistWasOpen && playlistButton) {
        playlistButton.setAttribute("aria-expanded", "false");
        playlistButton.focus();
      }
      if (searchWasOpen) searchToggle.focus();
      if (!siteNavbar.classList.contains("is-open")) return;
      closeSiteNavigation();
      siteNavToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (!window.matchMedia("(max-width: 640px)").matches) {
      closeSiteNavigation();
    }
  });
}
