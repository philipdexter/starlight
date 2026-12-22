const montage = document.querySelector('.memory-montage');
const player = montage.querySelector('.blue-memory video');
const clips = montage.querySelectorAll('.memory-plane video');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let started = false;
let gatherTimer;

function finishGathering() {
  clearTimeout(gatherTimer);
  montage.removeAttribute('data-gathering');
  clips.forEach(clip => clip.pause());
}

function playMontage() {
  finishGathering();
  player.play().catch(() => {
    // The poster remains visible if the browser blocks autoplay.
  });
}

function begin() {
  started = true;
  player.pause();
  player.currentTime = 0;
  if (motion.matches) {
    playMontage();
    return;
  }
  montage.setAttribute('data-gathering', '');
  clips.forEach(clip => {
    clip.currentTime = 0;
    clip.play().catch(() => {});
  });
  gatherTimer = setTimeout(playMontage, 3600);
}

const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !started && !motion.matches) {
    begin();
    observer.disconnect();
  }
}, { threshold: .2 });
observer.observe(montage);

motion.addEventListener('change', event => {
  if (event.matches) {
    if (montage.hasAttribute('data-gathering')) finishGathering();
    player.pause();
  }
});
