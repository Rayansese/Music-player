const state = {
  currentIndex: null,
  isPlaying: false,
  isShuffle: false,
  repeatMode: "off", // off | one | all
};

const audio = document.getElementById("audio-player");
const songsGrid = document.getElementById("songs-grid");
const albumsGrid = document.getElementById("albums-grid");
const playlistList = document.getElementById("playlist-list");
const playlistsGrid = document.getElementById("playlists-grid");
const libraryContent = document.getElementById("library-content");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const currentTitle = document.getElementById("current-title");
const currentArtist = document.getElementById("current-artist");
const currentArt = document.getElementById("current-art");
const artPlaceholder = document.getElementById("art-placeholder");
const btnPlayPause = document.getElementById("btn-play-pause");
const playIcon = btnPlayPause.querySelector(".play-icon");
const pauseIcon = btnPlayPause.querySelector(".pause-icon");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnShuffle = document.getElementById("btn-shuffle");
const btnRepeat = document.getElementById("btn-repeat");
const timeCurrent = document.getElementById("time-current");
const timeTotal = document.getElementById("time-total");
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const progressHandle = document.getElementById("progress-handle");
const volumeSlider = document.getElementById("volume-slider");

const songs = [
  {
    id: 1,
    title: "Neon Skyline",
    artist: "River Miles",
    album: "City Nights",
    duration: "3:48",
    art: "icons/main.svg",
    color: "#2bc7d5",
    audioSrc:
      "https://cdn.pixabay.com/download/audio/2022/10/03/audio_d5fc3c81b6.mp3?filename=neon-gaming-128925.mp3",
  },
  {
    id: 2,
    title: "Solar Echoes",
    artist: "Luna Vale",
    album: "Aurora",
    duration: "4:12",
    art: "icons/svg/disc.svg",
    color: "#f4a261",
    audioSrc:
      "https://cdn.pixabay.com/download/audio/2022/03/15/audio_1a368497dd.mp3?filename=future-bass-11084.mp3",
  },
  {
    id: 3,
    title: "Parallel Lines",
    artist: "Atlas Bloom",
    album: "Motion Blur",
    duration: "5:06",
    art: "icons/svg/image 1.svg",
    color: "#9b5de5",
    audioSrc:
      "https://cdn.pixabay.com/download/audio/2022/03/23/audio_004b0fef3c.mp3?filename=deep-abstract-tech-11298.mp3",
  },
  {
    id: 4,
    title: "Midnight Sway",
    artist: "Nova Rhodes",
    album: "Low Tide",
    duration: "3:33",
    art: "icons/svg/design/triangle.svg",
    color: "#ef476f",
    audioSrc:
      "https://cdn.pixabay.com/download/audio/2021/11/23/audio_2b3d14515a.mp3?filename=wii-menu-15861.mp3",
  },
];

const albums = [
  {
    title: "Glow Theory",
    artist: "Violet Sky",
    art: "icons/svg/Vector.svg",
    tag: "EP",
  },
  {
    title: "Lofi Patterns",
    artist: "Dream Study",
    art: "icons/svg/disc.svg",
    tag: "Album",
  },
  {
    title: "Static Bloom",
    artist: "Helio Drift",
    art: "icons/main.svg",
    tag: "Single",
  },
  {
    title: "Blue Light",
    artist: "Subway Maps",
    art: "icons/svg/design/triangle.svg",
    tag: "Album",
  },
];

const playlists = [
  { name: "Focus Flow", count: 24 },
  { name: "Weekend Drive", count: 18 },
  { name: "Deep Dive", count: 32 },
  { name: "Fresh Finds", count: 14 },
];

const library = [
  { title: "Dream State", type: "Album", meta: "Nova Rhodes • 2023" },
  { title: "Echo Season", type: "Artist", meta: "45 songs" },
  { title: "Sleepless City", type: "Playlist", meta: "52 tracks" },
  { title: "Studio Sessions", type: "Playlist", meta: "15 tracks" },
];

function renderPlaylists() {
  if (!playlistList) return;

  playlistList.innerHTML = playlists
    .map(
      (playlist) =>
        `<li class="playlist-item">${playlist.name} <span class="text-muted">• ${playlist.count}</span></li>`
    )
    .join("");

  playlistsGrid.innerHTML = playlists
    .map(
      (playlist) => `
      <article class="playlist-card">
        <div class="playlist-artwork"></div>
        <h3>${playlist.name}</h3>
        <p>${playlist.count} tracks</p>
        <button class="play-btn" data-playlist="${playlist.name}">Open</button>
      </article>
    `
    )
    .join("");
}

function renderSongs() {
  songsGrid.innerHTML = songs
    .map(
      (song, index) => `
    <article class="song-card">
      <div class="song-art" style="background: linear-gradient(135deg, ${song.color}, rgba(255,255,255,0.08));">
        <img src="${song.art}" alt="${song.title}">
      </div>
      <div class="song-info">
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
      </div>
      <div class="badge">${song.duration}</div>
      <button class="play-btn" data-index="${index}">Play</button>
    </article>
  `
    )
    .join("");
}

function renderAlbums() {
  albumsGrid.innerHTML = albums
    .map(
      (album) => `
    <article class="album-card">
      <div class="album-artwork">
        <img src="${album.art}" alt="${album.title}">
      </div>
      <h3>${album.title}</h3>
      <p>${album.artist}</p>
      <span class="badge">${album.tag}</span>
    </article>
  `
    )
    .join("");
}

function renderLibrary() {
  libraryContent.innerHTML = library
    .map(
      (entry) => `
    <article class="library-card">
      <span class="badge">${entry.type}</span>
      <h3>${entry.title}</h3>
      <p class="text-muted">${entry.meta}</p>
    </article>
  `
    )
    .join("");
}

function bindCardEvents() {
  songsGrid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-index]");
    if (!target) return;
    playSong(parseInt(target.dataset.index, 10));
  });

  playlistsGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-playlist]");
    if (!btn) return;
    alert(`Open playlist: ${btn.dataset.playlist}`);
  });
}

function formatTime(time) {
  if (!time || Number.isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updatePlayerUI(song) {
  currentTitle.textContent = song.title;
  currentArtist.textContent = `${song.artist} • ${song.album}`;

  if (song.art) {
    currentArt.src = song.art;
    currentArt.style.display = "block";
    artPlaceholder.classList.add("hidden");
  } else {
    currentArt.style.display = "none";
    artPlaceholder.classList.remove("hidden");
  }
}

function playSong(index) {
  const song = songs[index];
  if (!song) return;

  if (state.currentIndex === index && state.isPlaying) {
    pause();
    return;
  }

  state.currentIndex = index;
  audio.src = song.audioSrc;
  audio.play().catch((err) => console.error("Playback failed", err));
  state.isPlaying = true;
  updatePlayerUI(song);
  togglePlayPauseIcons();
}

function pause() {
  audio.pause();
  state.isPlaying = false;
  togglePlayPauseIcons();
}

function togglePlayPauseIcons() {
  if (state.isPlaying) {
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
  } else {
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
  }
}

function playNext() {
  if (state.currentIndex === null) return;

  if (state.isShuffle) {
    const randomIndex = Math.floor(Math.random() * songs.length);
    playSong(randomIndex);
    return;
  }

  let nextIndex = state.currentIndex + 1;
  if (nextIndex >= songs.length) {
    nextIndex = state.repeatMode === "all" ? 0 : songs.length - 1;
  }
  if (nextIndex !== state.currentIndex || state.repeatMode === "all") {
    playSong(nextIndex);
  }
}

function playPrevious() {
  if (state.currentIndex === null) return;
  let previousIndex = state.currentIndex - 1;
  if (previousIndex < 0) {
    previousIndex = state.repeatMode === "all" ? songs.length - 1 : 0;
  }
  playSong(previousIndex);
}

function handleRepeatCycle() {
  if (state.repeatMode === "off") {
    state.repeatMode = "all";
    btnRepeat.classList.add("active");
    btnRepeat.title = "Repeat all";
  } else if (state.repeatMode === "all") {
    state.repeatMode = "one";
    btnRepeat.dataset.mode = "one";
    btnRepeat.title = "Repeat current";
  } else {
    state.repeatMode = "off";
    btnRepeat.classList.remove("active");
    delete btnRepeat.dataset.mode;
    btnRepeat.title = "Repeat off";
  }
}

function setupPlayerControls() {
  btnPlayPause.addEventListener("click", () => {
    if (state.currentIndex === null) {
      playSong(0);
      return;
    }
    state.isPlaying ? pause() : audio.play();
    state.isPlaying = !state.isPlaying;
    togglePlayPauseIcons();
  });

  btnNext.addEventListener("click", playNext);
  btnPrev.addEventListener("click", playPrevious);

  btnShuffle.addEventListener("click", () => {
    state.isShuffle = !state.isShuffle;
    btnShuffle.classList.toggle("active", state.isShuffle);
  });

  btnRepeat.addEventListener("click", handleRepeatCycle);

  audio.addEventListener("loadedmetadata", () => {
    timeTotal.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${progressPercent}%`;
    progressHandle.style.left = `${progressPercent}%`;
    timeCurrent.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    if (state.repeatMode === "one") {
      audio.currentTime = 0;
      audio.play();
      return;
    }
    if (state.repeatMode === "off" && state.currentIndex === songs.length - 1) {
      pause();
      audio.currentTime = 0;
      return;
    }
    playNext();
  });

  progressBar.addEventListener("click", (event) => {
    const rect = progressBar.getBoundingClientRect();
    const clickPosition = event.clientX - rect.left;
    const percentage = clickPosition / rect.width;
    audio.currentTime = percentage * audio.duration;
  });

  volumeSlider.addEventListener("input", (event) => {
    audio.volume = event.target.value / 100;
  });

  audio.volume = volumeSlider.value / 100;
}

function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  navItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      const pageName = item.dataset.page;

      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");

      pages.forEach((page) => {
        page.classList.toggle("active", page.id === `page-${pageName}`);
      });
    });
  });
}

function setupSearch() {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = `
        <div class="search-placeholder">
          <img src="icons/svg/interface/search.svg" alt="Search">
          <p>Search for your favorite music</p>
        </div>
      `;
      return;
    }

    const matchedSongs = songs.filter(
      (song) =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );

    if (!matchedSongs.length) {
      searchResults.innerHTML = `<p class="text-muted">No results found.</p>`;
      return;
    }

    searchResults.innerHTML = `
      <div class="search-results-list">
        ${matchedSongs
          .map(
            (song) => `
          <div class="search-result-item" data-index="${song.id - 1}">
            <div class="song-art small">
              <img src="${song.art}" alt="${song.title}">
            </div>
            <div>
              <strong>${song.title}</strong>
              <p class="text-muted">${song.artist}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    searchResults
      .querySelectorAll(".search-result-item")
      .forEach((result) =>
        result.addEventListener("click", () =>
          playSong(parseInt(result.dataset.index, 10))
        )
      );
  });
}

function init() {
  renderPlaylists();
  renderSongs();
  renderAlbums();
  renderLibrary();
  bindCardEvents();
  setupPlayerControls();
  setupNavigation();
  setupSearch();
}

document.addEventListener("DOMContentLoaded", init);

