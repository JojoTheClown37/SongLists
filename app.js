(function () {
  const main = document.getElementById("main");
  window.PLAYLISTS = [];

  function songCount(n) {
    if (n === 0) return "No songs yet";
    if (n === 1) return "1 song";
    return n + " songs";
  }

  function anchorOf(playlist) {
    return playlist.anchor || playlist.id;
  }

  function playlistsNewestFirst() {
    return window.PLAYLISTS.map((playlist, index) => ({ playlist, index }))
      .sort((a, b) => {
        const byDate = String(b.playlist.date).localeCompare(String(a.playlist.date));
        if (byDate !== 0) return byDate;
        return b.index - a.index;
      })
      .map((item) => item.playlist);
  }

  function entriesNewestFirst(entries) {
    return entries.map((entry, index) => ({ entry, number: entry.day || index + 1 }))
      .sort((a, b) => b.number - a.number);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderEntry(entry, number) {
    const item = el("li", "entry");
    item.append(el("span", "num", String(number)));
    const text = el("div", "entry-text");
    text.append(el("h3", null, entry.song || "Untitled"));
    if (entry.artist) text.append(el("p", "artist", entry.artist));
    if (entry.line) text.append(el("p", "line", entry.line));
    if (entry.cover) {
      const img = document.createElement("img");
      img.className = "cover";
      img.src = entry.cover;
      img.alt = "";
      img.width = 72;
      img.height = 72;
      img.decoding = "async";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.replaceWith(el("div", "cover cover-missing"));
      });
      item.append(img);
    } else {
      item.append(el("div", "cover cover-missing"));
    }
    item.append(text);
    return item;
  }

  function renderLinks(playlist) {
    if (!playlist.links || !playlist.links.length) return null;
    const links = el("p", "links");
    playlist.links.forEach((link, index) => {
      if (index) links.append(document.createTextNode(" · "));
      const anchor = document.createElement("a");
      anchor.href = link.url;
      anchor.textContent = link.label;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      links.append(anchor);
    });
    return links;
  }

  function renderPlaylist(playlist) {
    const section = el("section", "playlist-block theme-" + playlist.id);
    section.id = anchorOf(playlist);
    const inner = el("div", "playlist-inner");
    inner.append(el("h2", null, playlist.title));
    inner.append(el("p", "meta", songCount(playlist.entries.length)));
    const links = renderLinks(playlist);
    if (links) inner.append(links);

    const ranked = entriesNewestFirst(playlist.entries);
    if (ranked.length === 0) {
      inner.append(el("p", "empty", "Songs will show here, newest first."));
      section.append(inner);
      return section;
    }

    const list = el("ol", "list");
    for (const item of ranked) list.append(renderEntry(item.entry, item.number));
    inner.append(list);
    section.append(inner);
    return section;
  }

  function render() {
    document.title = "Playlists";
    main.replaceChildren();
    for (const playlist of playlistsNewestFirst()) {
      main.append(renderPlaylist(playlist));
    }
  }

  function scrollToHash() {
    const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    if (!raw) return;
    const playlist = window.PLAYLISTS.find((item) => item.id === raw || anchorOf(item) === raw);
    const id = playlist ? anchorOf(playlist) : raw;
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView();
  }

  window.addEventListener("hashchange", scrollToHash);

  fetch("revealed.json")
    .then(response => response.json())
    .then(playlists => {
      window.PLAYLISTS = playlists;
      render();
      scrollToHash();
    });
})();
