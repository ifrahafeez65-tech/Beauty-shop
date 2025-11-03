    lucide.createIcons();

    const track = document.getElementById("slider-track");
    const dots = document.querySelectorAll("#dots div");
    const slidesToShow = 5;
    const totalSlides = document.querySelectorAll("#slider-track > div").length;
    let currentIndex = 0;

    function updateSlider() {
      const offset = -(currentIndex * (100 / slidesToShow));
      track.style.transform = `translateX(${offset}%)`;
      updateDots();
    }

    function updateDots() {
      dots.forEach((dot, i) => {
        dot.classList.remove("bg-black", "scale-125");
        dot.classList.add("bg-gray-300");
        if (i === currentIndex) {
          dot.classList.add("bg-black", "scale-125");
        }
      });
    }

    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        currentIndex = parseInt(dot.dataset.slide);
        updateSlider();
      });
    });

    updateSlider();

 