// 1. WAIT FOR PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {

  // 2. SELECT ELEMENTS
  const btn = document.querySelector("#contactBtn");

  // 3. EVENTS
  btn?.addEventListener("click", () => {
    document
      .getElementById("contact")
      .scrollIntoView({ behavior: "smooth" });
  });

});
