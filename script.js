const screenAsk = document.getElementById("screen-ask");
const screenFire = document.getElementById("screen-fire");

const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");

let noClicks = 0;

noBtn.addEventListener("click", () => {
  noClicks++;

  const scale = Math.min(1 + noClicks * 0.35, 10);
  yesBtn.style.transform = `scale(${scale})`;

  if (scale >= 3) {
    yesBtn.style.position = "absolute";
    yesBtn.style.bottom = "10px";
    yesBtn.style.left = "50%";
    yesBtn.style.transform = `translateX(-50%) scale(${scale})`;
    yesBtn.style.zIndex = "10";
    noBtn.style.opacity = "0.1";
  }

  if (scale >= 5) {
    noBtn.disabled = true;
    noBtn.style.pointerEvents = "none";
  }
});

yesBtn.addEventListener("click", () => {
  screenAsk.classList.remove("screen--active");
  screenFire.classList.add("screen--active");
});
