const submitBtn = document.getElementById("submit");
const formInput = document.querySelector("form");

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  submitBtn.textContent = "Please wait...";
  submitBtn.style.opacity = "0.5";
  submitBtn.disabled = true;

  const formData = new FormData(formInput);
  const data = Object.fromEntries(formData.entries());

  // Validation
  for (const key in data) {
    if (data[key].trim() === "") {
      alert("Please fill all fields");
      resetButton();
      return;
    }
  }

  try {
    const response = await fetch("/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    alert(result.message);
    if (response.ok) formInput.reset();
  } catch (error) {
    alert("Failed to submit. Try again!");
    console.error(error);
  }

  resetButton();
});

function resetButton() {
  submitBtn.textContent = "submit";
  submitBtn.style.opacity = "1";
  submitBtn.disabled = false;
}
