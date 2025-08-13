document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generate");
  const descField = document.getElementById("description");
  const resultEl = document.getElementById("result");

  generateBtn.addEventListener("click", async () => {
    const desc = descField.value.trim();
    if (!desc) {
      resultEl.textContent = "Please enter a description.";
      return;
    }

    resultEl.textContent = "Generating...";

    try {
      const response = await fetch("/generate-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: desc })
      });

      const data = await response.json();
      resultEl.textContent = "✨ " + data.names;
    } catch (error) {
      console.error(error);
      resultEl.textContent = "Error generating name.";
    }
  });
});
