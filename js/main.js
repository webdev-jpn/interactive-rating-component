const form = document.querySelector("#card__form");
const thankyouState = document.querySelector("#card__thankyou");
const scoreDisplay = document.querySelector(".user-input");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const userInput = document.querySelector('input[name="rating"]:checked');

  if (userInput) {
    scoreDisplay.textContent = userInput.value;

    document.querySelector(".card__image").style.display = "none";
    document.querySelector(".card__title").style.display = "none";
    document.querySelector(".card__text").style.display = "none";
    form.style.display = "none";

    thankyouState.style.display = "block";
  }
});
