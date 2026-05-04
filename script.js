document.addEventListener("DOMContentLoaded", function() {
    let currentIdx = 0;
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");

    window.moveSlide = function(n) {
        showSlide(currentIdx += n);
    };

    window.setSlide = function(n) {
        showSlide(currentIdx = n);
    };

    function showSlide(n) {
        if (n >= slides.length) currentIdx = 0;
        if (n < 0) currentIdx = slides.length - 1;

        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.add("hidden");
            if (dots[i]) dots[i].classList.remove("active");
        }
        
        slides[currentIdx].classList.remove("hidden");
        if (dots[currentIdx]) dots[currentIdx].classList.add("active");
    }

    setInterval(() => {
        window.moveSlide(1);
    }, 6000);
});