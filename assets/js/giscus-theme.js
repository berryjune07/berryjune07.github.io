(() => {
  const mounted = new WeakSet();

  function mountComments() {
    const embed = document.querySelector("template[data-giscus-embed]");
    if (!embed || mounted.has(embed)) return;

    const client = document.createElement("script");
    const { attributes } = embed.content.querySelector("script");
    for (const { name, value } of attributes) client.setAttribute(name, value);
    mounted.add(embed);
    embed.after(client);
  }

  document.getElementById("_pushState").addEventListener("hy-push-state-after", mountComments);
  mountComments();
})();
