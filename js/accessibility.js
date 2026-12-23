const accessibilityToggle = document.getElementById("accessibilityToggle");

function setAccessibilityMode(isEnabled) {
  document.body.classList.toggle("accessibility-mode", isEnabled);

  if (accessibilityToggle) {
    accessibilityToggle.setAttribute("aria-pressed", String(isEnabled));
  }

  localStorage.setItem("accessibilityMode", isEnabled ? "on" : "off");
}

const savedMode = localStorage.getItem("accessibilityMode") === "on";
setAccessibilityMode(savedMode);

accessibilityToggle?.addEventListener("click", () => {
  const isEnabled = !document.body.classList.contains("accessibility-mode");
  setAccessibilityMode(isEnabled);
});