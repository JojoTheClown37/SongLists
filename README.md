# SongLists

A small blog for GitHub Pages. The newest playlist is first. Inside a playlist, the last song in the file is shown first.

## Add a song

Open `playlists.js`, find the playlist, and add an object at the end of `entries`:

```js
{ song: "Song title", artist: "Artist" }
```

## Add a playlist

Append an object with its own `id`, `title`, and `date` written as `YYYY-MM-DD`. A later date appears higher on the home page.
