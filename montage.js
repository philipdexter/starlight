const montage = document.querySelector('.memory-montage');
const player = montage.querySelector('.blue-memory video');
const clips = montage.querySelectorAll('.memory-plane video');
const replay = document.querySelector('.replay');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let started = false;
let gatherTimer;

function finishGathering() {
  clearTimeout(gatherTimer);
  montage.removeAttribute('data-gathering');
  clips.forEach(clip => clip.pause());
  replay.disabled = false;
}

function playMontage() {
  finishGathering();
  player.play().catch(() => {
    // Native controls remain available if the browser blocks autoplay.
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
  replay.disabled = true;
  montage.setAttribute('data-gathering', '');
  clips.forEach(clip => {
    clip.currentTime = 0;
    clip.play().catch(() => {});
  });
  gatherTimer = setTimeout(playMontage, 3600);
}

replay.hidden = false;
replay.addEventListener('click', begin);

const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !started && !motion.matches) {
    begin();
    observer.disconnect();
  }
}, { threshold: .2 });
observer.observe(montage);

motion.addEventListener('change', event => {
  if (event.matches && montage.hasAttribute('data-gathering')) finishGathering();
});
