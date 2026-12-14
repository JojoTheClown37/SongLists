(function () {
  const main = document.getElementById("main");

  function parseDay(iso) {
    const [year, month, day] = String(iso || "").split("-").map(Number);
    if (!year || !month || !day) return null;
    return new Date(year, month - 1, day);
  }

  function formatDay(iso) {
    const date = parseDay(iso);
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function songCount(n) {
    if (n === 0) return "No songs yet";
    if (n === 1) return "1 song";
    return n + " songs";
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
    return entries.map((entry, index) => ({ entry, index }))
      .sort((a, b) => b.index - a.index)
      .map((item) => item.entry);
  }

  function renderEntry(entry) {
    const item = el("li", "entry");
    const text = el("div", "entry-text");
    text.append(el("h2", null, entry.song || "Untitled"));
    if (entry.artist) text.append(el("p", "artist", entry.artist));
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

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderIndex() {
    document.title = "Playlists";
    main.replaceChildren();
    const heading = el("h1", null, "Playlists");
    heading.hidden = true;
    main.append(heading);

    const list = el("ul", "list");
    for (const playlist of playlistsNewestFirst()) {
      const item = el("li", "playlist");
      const link = document.createElement("a");
      link.href = "#/" + encodeURIComponent(playlist.id);
      const when = el("p", "meta", formatDay(playlist.date));
      const title = el("h2", null, playlist.title);
      const count = el("p", "meta", songCount(playlist.entries.length));
      link.append(when, title, count);
      item.append(link);
      list.append(item);
    }
    main.append(list);
  }

  function renderPlaylist(id) {
    const playlist = window.PLAYLISTS.find((item) => item.id === id);
    main.replaceChildren();
    const back = el("a", "back", "All playlists");
    back.href = "#/";
    main.append(back);

    if (!playlist) {
      document.title = "Not found";
      const missing = el("section", "missing");
      missing.append(el("h1", null, "That playlist isn't here"));
      main.append(missing);
      return;
    }

    document.title = playlist.title;
    const header = document.createElement("header");
    header.append(el("p", "meta", formatDay(playlist.date)));
    header.append(el("h1", null, playlist.title));
    header.append(el("p", "meta", songCount(playlist.entries.length)));
    if (playlist.links && playlist.links.length) {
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
      header.append(links);
    }
    main.append(header);

    const entries = entriesNewestFirst(playlist.entries);
    if (entries.length === 0) {
      main.append(el("p", "empty", "Songs will show here, newest first."));
      return;
    }

    const list = el("ol", "list");
    for (const entry of entries) list.append(renderEntry(entry));
    main.append(list);
  }

  function render() {
    const id = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    if (!id) renderIndex();
    else renderPlaylist(id);
  }

  window.addEventListener("hashchange", render);
  render();
})();
