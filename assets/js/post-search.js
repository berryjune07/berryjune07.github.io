(() => {
  const panel = document.getElementById("post-search");
  if (!panel) return;

  const navbar = panel.closest(".navbar");
  const openButton = document.getElementById("post-search-open");
  const closeButton = panel.querySelector(".post-search__close");
  const form = panel.querySelector('[role="search"]');
  const queryInput = document.getElementById("post-search-query");
  const scope = document.getElementById("post-search-scope");
  const status = panel.querySelector(".post-search__status");
  const results = panel.querySelector(".post-search__results");
  const decoder = document.createElement("textarea");
  let indexPromise;
  let searchVersion = 0;

  function normalize(text) {
    return text.normalize("NFC").replace(/\s+/g, " ").trim();
  }

  function plainText(text) {
    // The index contains plain text, with HTML entities left by the Markdown renderer.
    decoder.innerHTML = text.replace(/</g, "&lt;");
    return normalize(decoder.value);
  }

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(panel.dataset.indexUrl).then(response => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      }).then(entries => entries.map(entry => {
        const title = plainText(entry.title);
        const content = plainText(entry.content);
        return {
          ...entry,
          title,
          content,
          topics: plainText(entry.topics || ""),
          searchTitle: title.toLowerCase(),
          searchContent: content.toLowerCase()
        };
      })).catch(error => {
        indexPromise = undefined;
        throw error;
      });
    }
    return indexPromise;
  }

  function makeResult(entry, contentMatch, queryLength) {
    const item = document.createElement("li");
    const title = document.createElement("a");
    title.className = "heading";
    title.href = entry.url;
    title.textContent = entry.title;
    item.append(title);

    if (entry.topics || entry.date) {
      const metadata = document.createElement("div");
      metadata.className = "post-search__metadata";
      if (entry.topics) {
        const topics = document.createElement("span");
        topics.textContent = entry.topics;
        metadata.append(topics);
      }
      if (entry.date) {
        const date = document.createElement("time");
        date.dateTime = entry.datetime;
        date.textContent = entry.date;
        metadata.append(date);
      }
      item.append(metadata);
    }

    if (entry.content) {
      const excerpt = document.createElement("p");
      const start = Math.max(0, contentMatch - 55);
      const end = start + Math.max(145, queryLength + 70);
      const prefix = start > 0 ? "…" : "";
      const suffix = end < entry.content.length ? "…" : "";
      excerpt.textContent = prefix + entry.content.slice(start, end) + suffix;
      item.append(excerpt);
    }
    return item;
  }

  async function search() {
    const version = ++searchVersion;
    const query = normalize(queryInput.value).toLowerCase();
    const field = scope.value;
    results.replaceChildren();
    status.textContent = "";
    if (!query) return;

    status.textContent = "Searching…";
    try {
      const entries = await loadIndex();
      if (version !== searchVersion || panel.hidden) return;

      const matches = document.createDocumentFragment();
      let count = 0;
      for (const entry of entries) {
        const titleMatch = field !== "content" && entry.searchTitle.includes(query);
        const contentMatch = field === "title" ? -1 : entry.searchContent.indexOf(query);
        if (titleMatch || contentMatch !== -1) {
          matches.append(makeResult(entry, contentMatch, query.length));
          count += 1;
        }
      }
      results.append(matches);
      results.scrollTop = 0;
      status.textContent = count === 0 ? "No matching posts." : `${count} ${count === 1 ? "post" : "posts"} found.`;
    } catch {
      if (version === searchVersion && !panel.hidden) {
        status.textContent = "Search couldn’t load. Try again.";
      }
    }
  }

  function fitPanel() {
    if (panel.hidden) return;
    const height = window.visualViewport?.height ?? window.innerHeight;
    panel.style.setProperty("--post-search-viewport", `${height}px`);
    panel.style.setProperty("--post-search-toolbar-height", `${panel.parentElement.clientHeight}px`);
  }

  function closeSearch(restoreFocus) {
    if (panel.hidden) return;
    searchVersion += 1;
    panel.hidden = true;
    openButton.setAttribute("aria-expanded", "false");
    navbar.classList.remove("post-search-open");
    if (restoreFocus) openButton.focus({ preventScroll: true });
  }

  function openSearch() {
    const wasClosed = panel.hidden;
    if (wasClosed) {
      navbar.classList.add("post-search-open");
      openButton.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      fitPanel();
    }
    queryInput.focus({ preventScroll: true });
    if (wasClosed) search();
  }

  openButton.addEventListener("click", openSearch);
  closeButton.addEventListener("click", () => closeSearch(true));
  document.addEventListener("keydown", event => {
    if (event.isComposing || event.defaultPrevented) return;
    const viewerOpen = !!document.querySelector("#lightbox[open]");
    if (event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!viewerOpen && !event.repeat) openSearch();
      return;
    }
    if (event.key !== "Escape" || panel.hidden || viewerOpen) return;
    if (CSS.supports("selector(select:open)") && scope.matches(":open")) return;
    event.preventDefault();
    closeSearch(true);
  });
  document.addEventListener("pointerdown", event => {
    if (!panel.contains(event.target) && !openButton.contains(event.target)) closeSearch(false);
  });
  navbar.closest("hy-push-state").addEventListener("hy-push-state-start", () => closeSearch(false));
  window.addEventListener("resize", fitPanel);
  window.visualViewport?.addEventListener("resize", fitPanel);
  form.addEventListener("submit", event => {
    event.preventDefault();
    search();
  });
  queryInput.addEventListener("input", event => {
    if (!event.isComposing) search();
  });
  queryInput.addEventListener("compositionend", search);
  scope.addEventListener("change", search);
})();
