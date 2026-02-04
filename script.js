const drum = document.querySelectorAll(".drum");

// add event listener for click
drum.forEach((drum) => {
  drum.addEventListener("click", () => {
    const key = drum.dataset.key;
    playSound(key);
    addAnimation(key);
  });
});

// event listener for keydown
document.addEventListener("keydown", (event) => {
  playSound(event.key);
  addAnimation(event.key);
});

function addAnimation(key) {
  const button = document.querySelector(`.drum[data-key="${key}"]`);
  if (!button) return;

  button.classList.add("active");
  setTimeout(() => {
    button.classList.remove("active");
  }, 300);
}
function playSound(key) {
  let sound;

  switch (key) {
    case "a":
      sound = new Audio("sounds/crash.mp3");
      break;
    case "s":
      sound = new Audio("sounds/snare.mp3");
      break;
    case "d":
      sound = new Audio("sounds/taiko.mp3");
      break;
    case "f":
      sound = new Audio("sounds/tom.mp3");
      break;
    default:
      break;
  }

  sound.play();
}

// mind map
// add event listener for click
// add event listener for keydown
// function to play sound
// fucntion to add animation.
