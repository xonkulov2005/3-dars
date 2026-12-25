const body = document.querySelector("body");
const toggler = document.querySelector(".toggle-btn");
toggler.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    toggler.innerHTML = `
      <img class="moon" src="./images/bx-sun.svg" alt="" />
    `;
  } else {
    toggler.innerHTML = `
      <img class="moon" src="./images/bx-moon.png" alt="" />
    `;
  }
});
