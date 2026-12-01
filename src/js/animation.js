import anime from "animejs/lib/anime.es.js";

import { colorizeAll, randomColor } from "./colorize.js";

const headings = [
  document.querySelector(".upper-text__header"),
  document.querySelector(".upper-text__subheader")
];
const heroRef = document.querySelector(".upper-text__wrapper");
const c = randomColor();

document.addEventListener("DOMContentLoaded", function(event) {
  // Section / list fade-ins removed for now; only the hero logo animates.

  // Everything below animates the homepage hero; skip on other pages.
  const boxRef = document.querySelector("#hero");
  if (!boxRef) return;

  const box = {
    bg: boxRef.querySelector("#bg"),
    top: boxRef.querySelector("#topbar"),
    bottom: boxRef.querySelector("#bottombar"),
    left: boxRef.querySelector("#leftbar"),
    right: boxRef.querySelector("#rightbar")
  };

  const tl = anime.timeline();

  let startingDelay = 0;
  const delay = () => startingDelay + 200;

  tl.add({
    targets: headings,
    opacity: [0, 1],
    duration: 100,
    delay: 250
  })
    .add(
      {
        targets: [box.left],
        translateY: [100, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1000,
        delay: delay()
      },
      100
    )
    .add(
      {
        targets: [box.right],
        translateY: [-100, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1000,
        delay: delay()
      },
      100
    )
    .add(
      {
        targets: box.top,
        strokeDashoffset: [anime.setDashoffset, 0],
        opacity: [0, 1],
        easing: "easeOutExpo"
      },
      600
    )
    .add(
      {
        targets: box.bottom,
        strokeDashoffset: [anime.setDashoffset, 0],
        opacity: [0, 1],
        // duration: 400,
        easing: "easeOutExpo"
      },
      600
    )
    .add(
      {
        targets: heroRef,
        skewX: "-10deg",
        duration: 80
      },
      600
    )
    .add(
      {
        targets: heroRef,
        backgroundColor: c,
        duration: 80
      },
      600
    )
    .add(
      {
        targets: box.bg,
        fill: c
      },
      600
    )
    .add(
      {
        targets: ".lower-text__wrapper",
        transformY: [100, 0],
        opacity: [0, 1],
        duration: 1200
      },
      200
    );
});
