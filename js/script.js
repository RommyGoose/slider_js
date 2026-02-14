(function () {
  const slides = [
    {
      tabTitle: "Rostov-on-Don, Admiral",
      city: "Rostov-on-Don<br>LCD admiral",
      area: "81 m2",
      time: "3.5 months",
      cost: "Upon request",
      img: "img/slide1.jpg",
      imgAlt: "Rostov-on-Don, Admiral"
    },
    {
      tabTitle: "Sochi Thieves",
      city: "Sochi<br>Thieves",
      area: "105 m2",
      time: "4 months",
      cost: "Upon request",
      img: "img/slide2.jpg",
      imgAlt: "Sochi Thieves"
    },
    {
      tabTitle: "Rostov-on-Don Patriotic",
      city: "Rostov-on-Don<br>Patriotic",
      area: "93 m2",
      time: "3 months",
      cost: "Upon request",
      img: "img/slide3.jpg",
      imgAlt: "Rostov-on-Don Patriotic"
    }
  ];

  // DOM
  const tabs = Array.from(document.querySelectorAll(".projects__tab"));
  const dots = Array.from(document.querySelectorAll(".projects__dot"));
  const btnPrev = document.querySelector(".projects__arrow--prev");
  const btnNext = document.querySelector(".projects__arrow--next");

  const elCity = document.getElementById("project-city");
  const elArea = document.getElementById("project-area");
  const elTime = document.getElementById("project-time");
  const elCost = document.getElementById("project-cost");
  const elImage = document.getElementById("project-image");

  let current = 0;

  function normIndex(index) {
    const n = slides.length;
    return ((index % n) + n) % n; // кольцо
  }

  function setActiveUI(index) {
    tabs.forEach((t) => t.classList.remove("is-active"));
    dots.forEach((d) => d.classList.remove("is-active"));

    tabs[index]?.classList.add("is-active");
    dots[index]?.classList.add("is-active");
  }

  function renderSlide(index) {
    const i = normIndex(index);
    current = i;

    const s = slides[i];

    // контент
    elCity.innerHTML = s.city;
    elArea.textContent = s.area;
    elTime.textContent = s.time;
    elCost.textContent = s.cost;

    // картинка
    elImage.src = s.img;
    elImage.alt = s.imgAlt;

    setActiveUI(i);
  }

  function goNext() {
    renderSlide(current + 1);
  }

  function goPrev() {
    renderSlide(current - 1);
  }

  // Click handlers
  btnNext.addEventListener("click", goNext);
  btnPrev.addEventListener("click", goPrev);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.slide);
      renderSlide(idx);
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      renderSlide(idx);
    });
  });

  // Keyboard (удобно на защите)
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  });

  // init
  renderSlide(0);
})();
