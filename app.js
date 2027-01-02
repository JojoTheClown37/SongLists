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

  function yearOf(playlist) {
    const match = String(playlist.date || "").match(/^(\d{4})/);
    return match ? match[1] : "";
  }

  function monthLabel(playlist) {
    const year = yearOf(playlist);
    const title = playlist.title || playlist.id;
    if (year && title.endsWith(" " + year)) return title.slice(0, -(year.length + 1));
    return title;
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
    const songLinks = renderSongLinks(entry);
    if (songLinks) text.append(songLinks);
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

  function renderSongLinks(entry) {
    const choices = [
      entry.youtube ? { label: "YouTube Music", url: entry.youtube } : null,
      entry.spotify ? { label: "Spotify", url: entry.spotify } : null
    ].filter(Boolean);
    if (!choices.length) return null;
    const links = el("p", "song-links");
    choices.forEach((choice, index) => {
      if (index) links.append(document.createTextNode(" · "));
      const anchor = document.createElement("a");
      anchor.href = choice.url;
      anchor.textContent = choice.label;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      links.append(anchor);
    });
    return links;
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

  let sectionObserver;

  function renderJump(playlists) {
    const nav = document.getElementById("jump");
    nav.replaceChildren();
    nav.hidden = playlists.length === 0;
    let year = "";
    for (const playlist of playlists) {
      const playlistYear = yearOf(playlist);
      if (playlistYear && playlistYear !== year) {
        year = playlistYear;
        nav.append(el("p", "jump-year", year));
      }
      const link = document.createElement("a");
      link.href = "#" + anchorOf(playlist);
      link.textContent = monthLabel(playlist);
      nav.append(link);
    }
  }

  function markVisibleMonth(playlists) {
    if (sectionObserver) sectionObserver.disconnect();
    const nav = document.getElementById("jump");
    sectionObserver = new IntersectionObserver((entries) => {
      const hit = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!hit) return;
      for (const link of nav.querySelectorAll("a")) link.removeAttribute("aria-current");
      const current = nav.querySelector('a[href="#' + CSS.escape(hit.target.id) + '"]');
      if (current) current.setAttribute("aria-current", "true");
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    for (const playlist of playlists) {
      const section = document.getElementById(anchorOf(playlist));
      if (section) sectionObserver.observe(section);
    }
  }

  function render() {
    document.title = "Playlists";
    const playlists = playlistsNewestFirst();
    main.replaceChildren();
    for (const playlist of playlists) main.append(renderPlaylist(playlist));
    renderJump(playlists);
    markVisibleMonth(playlists);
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

  fetch("revealed.json?v=" + Date.now(), { cache: "no-store" })
    .then(response => response.json())
    .then(playlists => {
      window.PLAYLISTS = playlists;
      render();
      scrollToHash();
    });
})();
