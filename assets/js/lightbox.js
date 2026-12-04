(() => {
  const viewer = document.createElement("dialog");
  viewer.id = "lightbox";
  viewer.setAttribute("aria-label", "Image viewer");
  viewer.innerHTML = `
    <button type="button" id="close" aria-label="Close viewer" autofocus></button>
    <button type="button" id="prev" aria-label="Previous image">&lsaquo;</button>
    <button type="button" id="next" aria-label="Next image">&rsaquo;</button>
    <div class="lightbox-media"></div>
    <div class="lightbox-meta" aria-live="polite">
      <span class="lightbox-title"></span><span class="lightbox-index"></span>
    </div>`;
  document.body.append(viewer);

  const close = viewer.querySelector("#close");
  const previous = viewer.querySelector("#prev");
  const next = viewer.querySelector("#next");
  const media = viewer.querySelector(".lightbox-media");
  const caption = viewer.querySelector(".lightbox-meta");
  const title = viewer.querySelector(".lightbox-title");
  const count = viewer.querySelector(".lightbox-index");
  const imageUrl = /\.(?:jpe?g|png|gif|webp|svg)(?=$|[?#])/i;
  const youtubeUrl = /^(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/;
  let images = [];
  let index = 0;
  let opener;

  function prepareImages() {
    const main = document.getElementById("_main");
    if (!main) return;
    const imagesInPage = main.querySelectorAll("img[src]:not(.no-lightbox)");
    const isPost = !!main.querySelector("article.post");
    for (const image of imagesInPage) {
      if (image.closest("a") || (isPost && image.closest(".about.related"))) continue;
      const source = image.getAttribute("src");
      const video = source.match(youtubeUrl);
      if (!video && !imageUrl.test(source)) continue;

      const link = document.createElement("a");
      link.href = source;
      link.classList.add("no-push-state", video ? "lightbox-youtube" : "lightbox-image");
      if (video) link.dataset.id = video[1];
      const picture = image.closest("picture") || image;
      picture.before(link);
      link.append(picture);
    }
  }

  function showImage() {
    const link = images[index];
    const thumbnail = link.querySelector("img");
    const filename = new URL(link.href).pathname.split("/").pop();
    const label = thumbnail.alt || filename.replace(imageUrl, "");
    const frame = document.createElement("div");
    frame.className = "img";
    const image = document.createElement("img");
    image.src = link.href;
    image.alt = label;
    frame.append(image);
    media.replaceChildren(frame);
    title.textContent = label;
    count.textContent = `${index + 1} / ${images.length}`;
    caption.hidden = false;
    viewer.classList.toggle("gallery", images.length > 1);

    const focused = document.activeElement;
    previous.disabled = index === 0;
    next.disabled = index === images.length - 1;
    if (focused === previous && previous.disabled) next.focus();
    if (focused === next && next.disabled) previous.focus();
  }

  function navigate(delta) {
    const target = index + delta;
    if (target < 0 || target >= images.length) return;
    index = target;
    showImage();
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("#_main a.lightbox-image, #_main a.lightbox-youtube");
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.classList.contains("lightbox-image")) {
      const scope = link.closest("article.page, article.post, .page, #_main");
      images = Array.from(scope.querySelectorAll("a.lightbox-image"));
      index = images.indexOf(link);
      showImage();
    } else {
      images = [];
      viewer.classList.remove("gallery");
      caption.hidden = true;
      const container = document.createElement("div");
      container.className = "videoWrapperContainer";
      const wrapper = document.createElement("div");
      wrapper.className = "videoWrapper";
      const video = document.createElement("iframe");
      video.title = "YouTube video";
      video.src = `https://www.youtube.com/embed/${link.dataset.id}?autoplay=1&rel=0`;
      wrapper.append(video);
      container.append(wrapper);
      media.replaceChildren(container);
    }
    if (!viewer.open) {
      opener = link;
      viewer.showModal();
    }
  });

  close.addEventListener("click", () => viewer.close());
  previous.addEventListener("click", () => navigate(-1));
  next.addEventListener("click", () => navigate(1));
  viewer.addEventListener("click", event => {
    if (event.target === viewer || media.contains(event.target)) viewer.close();
  });
  viewer.addEventListener("keydown", event => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      viewer.close();
    } else if (images.length && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  viewer.addEventListener("close", () => {
    if (viewer.open) return;
    media.replaceChildren();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });

  const pushState = document.getElementById("_pushState");
  pushState.addEventListener("hy-push-state-start", () => {
    if (viewer.open) viewer.close();
  });
  pushState.addEventListener("hy-push-state-load", prepareImages);
  prepareImages();
})();
