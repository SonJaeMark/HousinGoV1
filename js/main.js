import { fetchProperties } from "./property.js";
import { setupAuthForms } from "./auth.js";

document.addEventListener("DOMContentLoaded", async () => {
  await fetchProperties();
  setupAuthForms();
});
