const videos = document.querySelectorAll(".project-description video");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const observer = new IntersectionObserver((entries) => {
  for (const { target: video, isIntersecting } of entries) {
    if (isIntersecting && !reducedMotion.matches) {
      video.play().catch(() => {
        // The poster remains available when the browser blocks playback.
      });
    } else {
      video.pause();
    }
  }
});

function updatePlayback() {
  if (reducedMotion.matches) {
    observer.disconnect();
    videos.forEach((video) => video.pause());
  } else {
    videos.forEach((video) => observer.observe(video));
  }
}

reducedMotion.addEventListener("change", updatePlayback);
updatePlayback();
