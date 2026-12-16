const form = document.getElementById("silly-form");
const honk = new Audio("audio/honk.wav");

function showError(field, text) {
  document.getElementById(field + "-error").textContent = text;
  document.getElementById(field).classList.toggle("invalid", text !== "");
}

//input val
function validate(name, rating, message) {
  const nameError = name === "" ? "Please enter your name" : "";
  const ratingError = !Number.isInteger(rating) || rating < 1 || rating > 74642 ? "Please enter a whole number from 1 to 1 bajillion (a bajillion is 74642)" : "";
  const messageError = message === "" ? "Please share your thoughts on choccy milk" : "";

  showError("name", nameError);
  showError("rating", ratingError);
  showError("message", messageError);
  return nameError === "" && ratingError === "" && messageError === "";//returns true if everything is fine
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();//don't reload page
  honk.currentTime = 0;//rewind
  honk.play();

  const name = document.getElementById("name").value.trim();
  const rating = Number(document.getElementById("rating").value);
  const message = document.getElementById("message").value.trim();
  const formError = document.getElementById("form-error");
  formError.textContent = "";

  if (!validate(name, rating, message)) {//quit out if error
    return;
  }

  try {
    const response = await fetch("/api/thoughts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rating, message })
    });
    if (!response.ok) {
      throw new Error("The server did not accept the answer");
    }
    setTimeout(() => {
      window.location.href = "thoughts.html";
    }, 800);//wait for honk to finish
  } catch (error) {
    formError.textContent = "Something went wrong, please try again.";
  }
});
