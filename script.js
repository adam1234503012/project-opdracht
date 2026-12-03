const videoFrame = document.querySelector("#video-frame");
const trailerOptions = document.querySelectorAll(".trailer-option button");

document.querySelectorAll("button[data-video]").forEach((button) => {
  button.addEventListener("click", () => {
    const video = document.createElement("iframe");
    video.title = button.dataset.title + " van The Maze Runner";
    video.src = "https://www.youtube-nocookie.com/embed/" + button.dataset.video + "?autoplay=1";
    video.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    video.allowFullscreen = true;
    video.referrerPolicy = "strict-origin-when-cross-origin";

    videoFrame.replaceChildren(video);
    trailerOptions.forEach((option) => {
      option.setAttribute("aria-pressed", String(option.dataset.video === button.dataset.video));
    });

    if (button.classList.contains("video-preview")) {
      video.focus();
    }
  });
});

const galleryDialog = document.querySelector(".gallery-dialog");
const galleryImage = galleryDialog.querySelector("img");
const galleryCaption = galleryDialog.querySelector("figcaption");

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    const thumbnail = card.querySelector("img");
    galleryImage.src = thumbnail.src;
    galleryImage.alt = thumbnail.alt;
    galleryCaption.textContent = card.querySelector("span").textContent;
    galleryDialog.showModal();
  });
});

galleryDialog.addEventListener("click", (event) => {
  if (event.target === galleryDialog) {
    galleryDialog.close();
  }
});

const questionForm = document.querySelector(".question-form");
const questionField = questionForm.elements.vraag;
const formStatus = questionForm.querySelector(".form-status");

questionField.addEventListener("input", () => {
  questionField.setCustomValidity("");
});

questionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = questionField.value.trim();

  if (!question) {
    questionField.setCustomValidity("Typ eerst je vraag.");
    questionField.reportValidity();
    return;
  }

  try {
    localStorage.setItem("maze-runner-vraag", JSON.stringify({
      onderwerp: questionForm.elements.onderwerp.value,
      vraag: question
    }));
    questionForm.reset();
    formStatus.textContent = "Je laatste vraag is opgeslagen in deze browser.";
  } catch {
    formStatus.textContent = "Opslaan is niet gelukt. Controleer of je browser lokale opslag toestaat.";
  }
});
