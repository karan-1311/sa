// Elements
const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const lyricsBox = document.getElementById("lyrics");

// Lyrics with timing (seconds)
const timedLyrics = [
  { time: 0, text: "💖 This song is only for you..." },
  { time: 3, text: "Love you love you kahi 💕" },
  { time: 6, text: "Humra se pehle na humra se kehu baad 💗" },
  { time: 10, text: "You are my beautiful part of life ❤️" },
  { time: 14, text: "Every beat is for you 💝" },
  { time: 18, text: "Forever & Always ✨" }
];

let lyricIndex = 0;
let isPlaying = false;

// Play / Pause
playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    song.play();
    playBtn.innerText = "⏸️";
    isPlaying = true;
  } else {
    song.pause();
    playBtn.innerText = "▶️";
    isPlaying = false;
  }
});

// Update progress + time + lyrics
song.addEventListener("timeupdate", () => {
  
  // Progress bar
  const percent = (song.currentTime / song.duration) * 100;
  progress.style.width = percent + "%";
  
  // Time
  currentTimeEl.innerText = formatTime(song.currentTime);
  durationEl.innerText = formatTime(song.duration);
  
  // Lyrics sync
  if (
    lyricIndex < timedLyrics.length &&
    song.currentTime >= timedLyrics[lyricIndex].time
  ) {
    lyricsBox.innerText = timedLyrics[lyricIndex].text;
    lyricsBox.style.animation = "none";
    lyricsBox.offsetHeight;
    lyricsBox.style.animation = "glow 0.6s ease";
    lyricIndex++;
  }
});

// Click progress bar to seek
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  song.currentTime = (clickX / width) * song.duration;
});

// Format time mm:ss
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// When song ends
song.addEventListener("ended", () => {
  playBtn.innerText = "▶️";
  isPlaying = false;
  lyricsBox.innerText = "💖 This was made only for you 💖";
});