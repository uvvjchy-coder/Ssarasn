self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
function playAdhanAlarm() {
  const audio = document.getElementById("adhanAudio");
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {
    // Browser autoplay blocked until user taps the page
  });
}

function stopAdhanAlarm() {
  const audio = document.getElementById("adhanAudio");
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
}
