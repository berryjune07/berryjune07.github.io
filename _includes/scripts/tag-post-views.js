(() => {
  const navigation = document.getElementById("_pushState");
  if (!navigation) return;

  function setupTagViews(main) {
    const views = main.querySelector("[data-tag-post-views]");
    const controls = views?.querySelector(".post-sort-controls");
    if (!controls?.hidden) return;

    const book = views.querySelector(".tag-toc");
    const index = book.querySelector(".tag-toc__entries");
    const chapterTitles = JSON.parse(book.dataset.chapterTitles || "null") || {};
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
    const series = new Map();
    const unnumbered = [];

    for (const item of index.children) {
      const classification = (item.dataset.classification || "").trim();
      const match = /^(.+?)\s+(\d+(?:\.\d+)*)$/.exec(classification);
      if (!match) {
        unnumbered.push({ item, number: "" });
        continue;
      }

      const [, seriesName, number] = match;
      const chapterNumber = Number(number.split(".")[0]);
      if (!series.has(seriesName)) series.set(seriesName, new Map());
      const chapters = series.get(seriesName);
      if (!chapters.has(chapterNumber)) chapters.set(chapterNumber, []);
      chapters.get(chapterNumber).push({ item, number });
    }

    function chapter(label, entries, open) {
      const details = document.createElement("details");
      details.className = "tag-toc__chapter";
      details.open = open;
      const summary = document.createElement("summary");
      summary.className = "heading";
      summary.textContent = label;
      const chapterContent = document.createElement("div");
      chapterContent.className = "tag-toc__chapter-content";
      const list = document.createElement("ul");
      list.className = "tag-toc__entries";

      for (const { item, number } of entries) {
        if (number.includes(".")) {
          const sectionNumber = document.createElement("span");
          sectionNumber.className = "tag-toc__number";
          sectionNumber.textContent = number;
          item.prepend(sectionNumber);
        }
        list.append(item);
      }
      chapterContent.append(list);
      details.append(summary, chapterContent);
      return details;
    }

    const contents = document.createDocumentFragment();
    let firstChapter = true;
    for (const seriesName of [...series.keys()].sort(collator.compare)) {
      if (series.size > 1 || collator.compare(seriesName, book.dataset.tagTitle) !== 0) {
        const heading = document.createElement("h2");
        heading.className = "tag-toc__series";
        heading.textContent = seriesName;
        contents.append(heading);
      }
      const chapters = series.get(seriesName);
      for (const chapterNumber of [...chapters.keys()].sort((a, b) => a - b)) {
        const entries = chapters.get(chapterNumber).sort((a, b) => collator.compare(a.number, b.number));
        const title = chapterTitles[chapterNumber];
        const label = typeof title === "string" && title.trim()
          ? "Chapter " + chapterNumber + " — " + title.trim()
          : "Chapter " + chapterNumber;
        contents.append(chapter(label, entries, firstChapter));
        firstChapter = false;
      }
    }
    if (unnumbered.length) {
      contents.append(chapter(firstChapter ? "A–Z" : "Other notes", unnumbered, firstChapter));
    }
    index.replaceWith(contents);

    controls.addEventListener("click", event => {
      const button = event.target.closest("button[data-sort]");
      if (!button) return;
      for (const item of controls.querySelectorAll("button[data-sort]")) {
        item.setAttribute("aria-pressed", String(item === button));
      }
      for (const panel of views.querySelectorAll("[data-sort-list]")) {
        panel.hidden = panel.dataset.sortList !== button.dataset.sort;
      }
    });
    controls.hidden = false;
  }

  setupTagViews(navigation);

  /* Prepare the new archive before Hydejack paints the replacement. */
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.id === "_main") setupTagViews(node);
      }
    }
  }).observe(navigation, { childList: true });
})();
