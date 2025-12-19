function followCursor() {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector(".cursor").style.transform = `translate(${
      dets.clientX - 20
    }px, ${dets.clientY - 30}px)`;
  });
}

const headings = document.querySelectorAll(".boundingelem");
const scalehead = document.querySelectorAll(".elem");
headings.forEach((heading) => {
  heading.addEventListener("mouseenter", () => {
    heading.style.color = "olive";
    heading.style.transform = "scale(1.2)";
    heading.style.transition = "all 0.3s ease";
  });
  heading.addEventListener("mouseout", () => {
    heading.style.color = "grey";
    heading.style.transform = "scale(1)";
    heading.style.transition = "all 0.3s ease";
  });
});

scalehead.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    el.style.transform = "scale(1.1)";
    el.style.transition = "all 0.3s ease";
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "scale(1)";
  });
});

function firstpageAnime() {
  var tl = gsap.timeline();
  tl.from("#navigation", {
    y: "-10",
    opacity: 0,
    duration: 1.2,
    ease: "expo.inOut",
  }).to(".boundingelem", {
    y: 0,
    duration: 2,
    ease: "expo.inOut",
    stagger: 0.5,
    delay: -1,
  });
}

followCursor();
firstpageAnime();
