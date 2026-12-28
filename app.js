import { data, gifts, newGifts } from "./data/data.js";

const body = document.querySelector("body");
const toggler = document.querySelector(".toggle-btn");
toggler.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    toggler.innerHTML = `
      <img class="moon" src="./images/sun.svg" alt="" />
    `;
  } else {
    toggler.innerHTML = `
      <img class="moon" src="./images/moon.png" alt="" />
    `;
  }
});

const boxes = document.querySelectorAll(".box");

data.forEach((item, index) => {
  boxes[index].innerHTML = `
      <img class="box-img" src="${item.src}" alt="${item.alt}" />
      <h3 class="box-title">${item.title}</h3>
      <p class="inner-text">${item.description}</p>
    `;
});
const giftBox = document.querySelectorAll(".gift-box");

gifts.forEach((item, index) => {
  giftBox[index].innerHTML = `
    <img class="like" src=${item.status} />
            <img class="gift-img" src=${item.src} alt=${item.alt} />
            <h6 class="price">${item.price}</h6>
            <p class="prize-name">${item.name}</p>
  `;
});

const likeBtn = document.querySelectorAll(".like");

likeBtn.forEach((item) => {
  item.addEventListener("click", () => {
    item.src.includes("heart.svg")
      ? (item.src = "./images/red-heart.png")
      : (item.src = "./images/heart.svg");
  });
});

const giftWrapper = document.querySelectorAll(".new-gift-box");

newGifts.forEach((item, index) => {
  giftWrapper[index].innerHTML = `
   <div class="new-gift-box">
            <img class="new-gift-img" src=${item.src} alt="" />
            <h6 class="price">${item.price}</h6>
            <p class="prize-name">${item.name}</p>
            <span class="like-box">
              <img
                class="second-like"
                src=${item.status}
                alt="heart"
              />
            </span>
  `;
});

const giftBtn = document.querySelectorAll(".second-like");

giftBtn.forEach((item) => {
  item.addEventListener("click", () => {
    const likebox = item.parentElement;
    if (item.src.includes("whiteheart.svg")) {
      item.src = "./images/red-heart.png";
      likebox.style.backgroundColor = "#c2bdbd";
    } else {
      item.src = "./images/whiteheart.svg";
    }
  });
});
