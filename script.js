// Music
const music = document.getElementById("bgMusic");
let playing = false;

// Countdown
const weddingDate = new Date("2026-02-22T00:00:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;
  document.getElementById("days").innerText = Math.max(0, Math.floor(diff / (1000*60*60*24)));
  document.getElementById("hours").innerText = Math.max(0, Math.floor((diff / (1000*60*60)) % 24));
  document.getElementById("minutes").innerText = Math.max(0, Math.floor((diff / (1000*60)) % 60));
  document.getElementById("seconds").innerText = Math.max(0, Math.floor((diff/1000)%60));
}, 1000);

// Music toggle
function toggleMusic() {
  if (playing) music.pause(); else music.play();
  playing = !playing;
}

// Auto-play music on first interaction
document.addEventListener("click", function startMusic() {
  if (!playing) { music.play().catch(() => console.log("Click needed to play music")); playing = true; }
  document.removeEventListener("click", startMusic);
});

// Image popup with fade
function openImg(src) {
  const popup = document.getElementById("popup");
  const popupImg = document.getElementById("popupImg");
  popupImg.src = src;
  popup.style.opacity = 0;
  popup.style.display = "block";
  setTimeout(() => { popup.style.opacity = 1; }, 50);
}
function closeImg() {
  const popup = document.getElementById("popup");
  popup.style.opacity = 0;
  setTimeout(() => { popup.style.display = "none"; }, 300);
}
