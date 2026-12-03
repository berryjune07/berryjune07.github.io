(() => {
  const limit = 10;
  const sentByPost = new Map();

  function initialiseApplause() {
    const applause = document.querySelector("[data-applause-api][hidden]");
    if (!applause) return;

    const { applauseApi, postUrl } = applause.dataset;
    const button = applause.querySelector("button");
    const count = applause.querySelector("[data-applause-count]");
    const status = applause.querySelector("[role='status']");
    let sent = sentByPost.get(postUrl) || 0;
    let sending = false;

    async function requestCount(path, options) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const url = new URL(path, applauseApi);
        url.searchParams.set("url", postUrl);
        const response = await fetch(url, {
          cache: "no-store",
          signal: controller.signal,
          ...options,
        });
        if (!response.ok) throw new Error("Applause request failed");
        const text = (await response.text()).trim();
        const total = Number(text);
        if (!text || !Number.isSafeInteger(total) || total < 0) {
          throw new Error("Invalid applause count");
        }
        return total;
      } finally {
        clearTimeout(timeout);
      }
    }

    function displayCount(total) {
      count.textContent = total.toLocaleString();
      count.hidden = false;
    }

    function updateAvailability() {
      button.setAttribute("aria-disabled", String(sending || sent >= limit));
    }

    updateAvailability();
    applause.hidden = false;
    if (sent >= limit) status.textContent = "Applause limit reached for this visit.";

    const initialSent = sent;
    requestCount("/get-claps")
      .then(total => {
        if (sent === initialSent) displayCount(total);
      })
      .catch(() => {
        // The button can still submit if only the count request failed.
      });

    button.addEventListener("click", async () => {
      if (sending || sent >= limit) return;
      sending = true;
      updateAvailability();
      status.textContent = "Sending applause…";

      try {
        const total = await requestCount("/update-claps", {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify("1,jiho-blog"),
        });
        sent += 1;
        sentByPost.set(postUrl, sent);
        displayCount(total);
        status.textContent = sent >= limit
          ? "Applause limit reached for this visit."
          : "Thanks for the applause.";
      } catch {
        status.textContent = "Couldn’t send applause. Please try again.";
      } finally {
        sending = false;
        updateAvailability();
      }
    });
  }

  initialiseApplause();
  const pushState = document.getElementById("_pushState");
  if (pushState) pushState.addEventListener("hy-push-state-load", initialiseApplause);
})();
