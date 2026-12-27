const pins = document.querySelectorAll(".pin");

pins.forEach((pin) => {
  pin.addEventListener("click", () => {
    pin.classList.toggle("text-mode");
  });
});

const schemes = [
  {
    bg: "#ffffff",
    header: "#00dde5",
    anchor: "#00dde5",
    paragraph: "#00dde5",
    scrollbarThumb: "#00dde5",
    scrollbarTrack: "#ffffff",
  },
  {
    bg: "#ffffff",
    header: "#e07cff",
    anchor: "#e07cff",
    paragraph: "#e07cff",
    scrollbarThumb: "#e07cff",
    scrollbarTrack: "#ffffff",
  },
  {
    bg: "#ffffff",
    header: "#2f2f2f",
    anchor: "#2f2f2f",
    paragraph: "#2f2f2f",
    scrollbarThumb: "#2f2f2f",
    scrollbarTrack: "#ffffff",
  },
];

const scheme = schemes[Math.floor(Math.random() * schemes.length)];

document.body.style.backgroundColor = scheme.bg;
document.body.style.color = scheme.text;
document.getElementById("anchor2").style.color = scheme.anchor;
document.getElementById("anchor3").style.color = scheme.anchor;
document.getElementById("anchor4").style.color = scheme.anchor;
document.getElementById("anchor5").style.color = scheme.anchor;
document.getElementById("anchor6").style.color = scheme.anchor;
document.getElementById("anchor7").style.color = scheme.anchor;
document.getElementById("anchor8").style.color = scheme.anchor;
document.getElementById("anchor9").style.color = scheme.anchor;
document.getElementById("anchor10").style.color = scheme.anchor;
document.getElementById("paragraph").style.color = scheme.paragraph;
document.getElementById("site-header").style.backgroundColor = scheme.header;
document.getElementById("site-header").style.color = scheme.bg;
document.getElementById("paragraph").style.color = scheme.body;

document.documentElement.style.setProperty(
  "--scrollbar-thumb",
  scheme.scrollbarThumb,
);
document.documentElement.style.setProperty(
  "--scrollbar-track",
  scheme.scrollbarTrack,
);

window.onload = function () {
  var imgs = document.getElementsByTagName("img");
  for (var i = 0; i < imgs.length; i++) {
    var img = imgs[i];
    img.onclick = function () {
      newSrc = this.src; //this = reference to image that fired onclick
      focus = document.getElementById("focus");
      focus.src = newSrc; //no quotes for variable references!
    };
  }
};

document.querySelectorAll(".gallery img, .gallery video").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.stopPropagation(); // stops this click closing the new view
    document.querySelector(".focus")?.remove();

    const view = document.createElement("div");
    view.className = "focus";

    const big = item.cloneNode(); // true = copy the <source> tags too
    if (big.tagName === "VIDEO") {
      big.controls = true;
      big.muted = false;
    }

    view.append(big);
    document.body.append(view);

    if (big.tagName === "VIDEO") {
      big.playsInline = true;
      big.play().catch((error) => console.log(error));
    }
  });
});
