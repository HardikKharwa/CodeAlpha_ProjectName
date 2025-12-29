// const cd = document.getElementById("cd");

// const audioPlayer = document.getElementById("audioPlayer");
// const playBtn = document.getElementById("playBtn");
// const pauseBtn = document.getElementById("pauseBtn");
// const nextBtn = document.getElementById("nextBtn");
// const prevBtn = document.getElementById("prevBtn");
// const progress = document.getElementById("progress");
// const progressBar = document.getElementById("progressBar");
// const currentTimeEl = document.getElementById("currentTime");
// const durationEl = document.getElementById("duration");
// const songTitle = document.getElementById("songTitle");

// const volumeControl = document.getElementById("volumeControl");
// const volumeValue = document.getElementById("volumeValue");

// const playlist = [
//   { title: "dhwarika", src: "song/dhwarika.mp3" },
//   { title: "sahiba", src: "song/sahiba.mp3" },
//   { title: "raanjha", src: "song/raanjha.mp3" },
// ];

// let currentSongIndex = 0;

// function loadSong(index) {
//   const song = playlist[index];
//   audioPlayer.src = song.src;
//   songTitle.textContent = song.title;
// }

// // ▶ PLAY
// playBtn.addEventListener("click", () => {
//   audioPlayer.play();
//   cd.style.animationPlayState = "running";
// });

// // ⏸ PAUSE
// pauseBtn.addEventListener("click", () => {
//   audioPlayer.pause();
//   cd.style.animationPlayState = "paused";
// });

// // ⏭ NEXT
// nextBtn.addEventListener("click", () => {
//   currentSongIndex = (currentSongIndex + 1) % playlist.length;
//   loadSong(currentSongIndex);
//   audioPlayer.play();
//   cd.style.animationPlayState = "running";
// });

// // ⏮ PREVIOUS
// prevBtn.addEventListener("click", () => {
//   currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
//   loadSong(currentSongIndex);
//   audioPlayer.play();
//   cd.style.animationPlayState = "running";
// });

// // ⏱ progress bar update
// audioPlayer.addEventListener("timeupdate", () => {
//   const { currentTime, duration } = audioPlayer;
//   progress.style.width = (currentTime / duration) * 100 + "%";
//   currentTimeEl.textContent = formatTime(currentTime);
//   durationEl.textContent = formatTime(duration);
// });

// // 🎯 progress bar click seek
// progressBar.addEventListener("click", (e) => {
//   const rect = progressBar.getBoundingClientRect();
//   const percent = (e.clientX - rect.left) / rect.width;
//   audioPlayer.currentTime = percent * audioPlayer.duration;
// });

// // 🔊 slider se volume
// volumeControl.addEventListener("input", () => {
//   audioPlayer.volume = volumeControl.value / 100;
// });

// // 🔥 keyboard / system volume sync
// audioPlayer.addEventListener("volumechange", () => {
//   const vol = Math.round(audioPlayer.volume * 100);
//   volumeControl.value = vol;
//   volumeValue.textContent = vol;
// });

// // 🎵 song end → CD stop
// audioPlayer.addEventListener("ended", () => {
//   cd.style.animationPlayState = "paused";
// });

// // default volume
// audioPlayer.volume = volumeControl.value / 100;
// volumeValue.textContent = volumeControl.value;

// function formatTime(seconds) {
//   if (isNaN(seconds)) return "0:00";
//   const mins = Math.floor(seconds / 60);
//   const secs = Math.floor(seconds % 60);
//   return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
// }

// loadSong(0);

const cd = document.getElementById("cd");

const audioPlayer = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const songTitle = document.getElementById("songTitle");

const volumeControl = document.getElementById("volumeControl");
const volumeValue = document.getElementById("volumeValue");

const playlist = [
  {
    title: "Dhwarika",
    src: "song/dhwarika.mp3",
    img: "images/dhwarika.jpg",
  },
  {
    title: "Sahiba",
    src: "song/sahiba.mp3",
    img: "images/sahiba.jpg",
  },
  {
    title: "Raanjha",
    src: "song/raanjha.mp3",
    img: "images/raanjhan.jpg",
  },
  {
    title: "mere Rang me",
    src: "song/mere_rang_me.mp3",
    img: "images/mere_rang_me.jpg",
  }
];

let currentSongIndex = 0;

function loadSong(index) {
  const song = playlist[index];
  audioPlayer.src = song.src;
  songTitle.textContent = song.title;

  // 🔥 SONG CHANGE HOTE HI IMAGE CHANGE
  cd.src = song.img;
}

// ▶ PLAY
playBtn.addEventListener("click", () => {
  audioPlayer.play();
  cd.style.animationPlayState = "running";
});

// ⏸ PAUSE
pauseBtn.addEventListener("click", () => {
  audioPlayer.pause();
  cd.style.animationPlayState = "paused";
});

// ⏭ NEXT
nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % playlist.length;
  loadSong(currentSongIndex);
  audioPlayer.play();
  cd.style.animationPlayState = "running";
});

// ⏮ PREVIOUS
prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentSongIndex);
  audioPlayer.play();
  cd.style.animationPlayState = "running";
});

// ⏱ PROGRESS
audioPlayer.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audioPlayer;
  progress.style.width = (currentTime / duration) * 100 + "%";
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
});

// 🎯 SEEK
progressBar.addEventListener("click", (e) => {
  const rect = progressBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  audioPlayer.currentTime = percent * audioPlayer.duration;
});

// 🔊 VOLUME SLIDER
volumeControl.addEventListener("input", () => {
  audioPlayer.volume = volumeControl.value / 100;
});

// 🔥 SYSTEM VOLUME SYNC
audioPlayer.addEventListener("volumechange", () => {
  const vol = Math.round(audioPlayer.volume * 100);
  volumeControl.value = vol;
  volumeValue.textContent = vol;
});

// 🎵 SONG END → STOP ROTATION
audioPlayer.addEventListener("ended", () => {
  cd.style.animationPlayState = "paused";
});

// DEFAULT
audioPlayer.volume = volumeControl.value / 100;
volumeValue.textContent = volumeControl.value;

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

loadSong(0);
