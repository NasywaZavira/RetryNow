const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const audio = document.querySelector("audio");

// btn no kabur pas hover
noBtn.addEventListener("mouseover", () => {
  const box = document.querySelector(".dialog-box");
  const rect = box.getBoundingClientRect();

  // random position
  const x = Math.random() * (rect.width - noBtn.offsetWidth);
  const y = Math.random() * (rect.height - noBtn.offsetHeight);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

yesBtn.addEventListener("click", () => {
  alert("Retrying now... 💫");
  location.reload(); 
});

audioElement.play();
