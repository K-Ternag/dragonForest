"use strict";

// Set to true once the public Play listing is live.
const playListingIsLive = false;
if (playListingIsLive) {
  for (const link of document.querySelectorAll(".store-link")) {
    link.href = "https://play.google.com/store/apps/details?id=com.dragonia.forest";
    link.hidden = false;
  }
}
const languageLink = document.querySelector(".lang");
if (languageLink && location.hash) languageLink.hash = location.hash;
window.addEventListener("hashchange", () => { languageLink.hash = location.hash; });

const rail = document.querySelector(".rail");
if (rail) {
  const previous = document.querySelector(".previous");
  const next = document.querySelector(".next");
  const update = () => {
    previous.disabled = rail.scrollLeft < 2;
    next.disabled = Math.ceil(rail.scrollLeft + rail.clientWidth) >= rail.scrollWidth - 2;
  };
  function step(direction) {
    const distance = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    rail.scrollBy({left: distance * direction, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }
  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  document.querySelector(".arrows").hidden = false;
  rail.addEventListener("scroll", update, {passive: true});
  window.addEventListener("resize", update);
  update();
}

const audio = document.querySelector("#theme");
if (audio) {
  const button = document.querySelector(".sound");
  audio.volume = 0.4;
  button.hidden = false;
  audio.addEventListener("play", () => button.setAttribute("aria-pressed", "true"));
  audio.addEventListener("pause", () => button.setAttribute("aria-pressed", "false"));
  button.addEventListener("click", async () => {
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); }
    catch { button.title = document.documentElement.lang === "en" ? "Audio unavailable" : "음원을 재생할 수 없습니다"; }
  });
}

const dialog = document.querySelector("dialog");
if (dialog && typeof dialog.showModal === "function") {
  const shots = Array.from(document.querySelectorAll(".shot"));
  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    const image = document.querySelector("#shot-image");
    image.src = shot.href;
    image.alt = shot.querySelector("img").alt;
    document.querySelector("#shot-name").textContent = image.alt;
  }
  shots.forEach((shot, index) => shot.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
    document.querySelector("#shot-close").focus();
  }));
  document.querySelector("#shot-close").addEventListener("click", () => dialog.close());
  document.querySelector("#shot-prev").addEventListener("click", () => show(current - 1));
  document.querySelector("#shot-next").addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
}

const board = document.querySelector("#board");
if (board) {
  const english = document.documentElement.lang === "en";
  const result = document.querySelector("#result");
  const terrain = ["ggww","gwgg","wggw","wwgg"];
  const words = english ? {g:"grass",w:"water"} : {g:"풀숲",w:"물가"};
  const art = name => '<img src="' + (english ? "../" : "") + 'assets/puzzle_' + name + '.png" alt="">';
  let lantern = 9;
  let solved = false;
  function draw() {
    board.replaceChildren();
    solved = false;
    result.textContent = "";
    for (let index = 0; index < 16; index++) {
      const row = Math.floor(index / 4);
      const col = index % 4;
      const type = terrain[row][col];
      const square = document.createElement("button");
      const locationLabel = english ? "Row " + (row+1) + ", column " + (col+1) : (row+1) + "행 " + (col+1) + "열";
      if (type === "w") square.className = "water";
      square.setAttribute("aria-label", locationLabel + " " + words[type]);
      if (index === lantern) {
        square.disabled = true;
        square.innerHTML = art("lantern");
        square.setAttribute("aria-label", locationLabel + (english ? " lantern" : " 등불"));
      }
      square.addEventListener("click", () => {
        if (solved) {
          lantern = lantern === 6 ? 9 : lantern === 9 ? 14 : lantern === 14 ? 0 : 6;
          draw();
          board.querySelector("button:enabled").focus();
          return;
        }
        if (index === lantern + 1) {
          solved = true;
          square.innerHTML = art("fox");
          square.setAttribute("aria-label", english ? "Play again" : "다시 풀기");
          result.textContent = english ? "Found it! Tap the fox to play again." : "찾았어요! 여우를 누르면 다시 풀 수 있어요.";
          for (const other of board.children) other.disabled = other !== square;
        } else {
          square.textContent = "×";
          result.textContent = english ? "Try the square immediately right of the lantern." : "등불 바로 오른쪽 칸을 살펴보세요.";
        }
      });
      board.append(square);
    }
  }
  draw();
}

