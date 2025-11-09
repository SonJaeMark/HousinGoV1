export function showError(msg) {
  document.getElementById("error-container").innerHTML =
    `<div class="error-message">${msg}</div>`;
}

export function showPropertyModal(property) {
  const modal = document.getElementById("property-modal");
  document.getElementById("modal-title").textContent =
    `${property.type} in ${property.city}`;
  modal.classList.add("active");
  document.getElementById("modal-close").onclick = () =>
    modal.classList.remove("active");
}
