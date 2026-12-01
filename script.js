// HOME PAGE SLIDESHOW

const slides = document.querySelector(".slides");

if (slides) {
    const originals = document.querySelectorAll(".home-releases-item");

    const firstClone = originals[0].cloneNode(true);
    const lastClone = originals[originals.length - 1].cloneNode(true);

    slides.appendChild(firstClone);
    slides.insertBefore(lastClone, originals[0]);

    const allSlides = document.querySelectorAll(".home-releases-item");

    let current = 1;

    // Initialise position
    slides.style.transition = "none";
    goToSlide(current);

    slides.offsetHeight;

    slides.style.transition = "transform 0.5s ease";

    function goToSlide(index) {

        if (index < 0)
            index = 0;

        if (index > allSlides.length - 1)
            index = allSlides.length - 1;

        current = index;

        slides.style.transform =
            `translateX(-${current * 100}%)`;
    }

    //Next button
    document.querySelector(".next")
        .addEventListener("click", () => {

            if (current >= allSlides.length - 1) return;

            current++;

            goToSlide(current);
        });

    // Prev button
    document.querySelector(".prev")
        .addEventListener("click", () => {

            if (current <= 0) return;

            current--;

            goToSlide(current);
        });

    let autoplay;

    function startAutoplay() {

        clearInterval(autoplay);

        autoplay = setInterval(() => {

            if (current >= allSlides.length - 1)
                return;

            current++;
            goToSlide(current);

        }, 8000);
    }

    function stopAutoplay() {
        clearInterval(autoplay);
    }

    if (allSlides.length <= 1) {
        startAutoplay();
    }
    

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopAutoplay();
        }
        else {
            startAutoplay();
        }

    });

    slides.addEventListener("transitionend", () => {

        slides.style.transition = "none";

        if (current === allSlides.length - 1) {

            current = 1;

            slides.style.transform =
                `translateX(-${current * 100}%)`;
        }

        if (current === 0) {

            current = allSlides.length - 2;

            slides.style.transform =
                `translateX(-${current * 100}%)`;
        }

        slides.offsetHeight;

        slides.style.transition = "transform 0.5s ease";
    });
}

// DISC PAGE COLLAPSIBLE

var coll = document.getElementsByClassName("collapsible");
var i;

for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
        this.classList.toggle("active");
        var content = this.nextElementSibling;
        let symbol = this.querySelector(".collapsible-symbol");
        if (content.style.display === "block") {
            content.style.display = "none";
            symbol.textContent = "+";
        } else {
            content.style.display = "block";
            symbol.textContent = "-";
        }
    });
}


// GALLERY

if ($(".gallery").length) {
    $(".gallery").justifiedGallery({
        rowHeight: 180,
        margins: 8,
        lastRow: "justify"
    });
}

Fancybox.bind("[data-fancybox='gallery']", {});
    

// CONTACT

const form = document.getElementById('form');

if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        formData.append("access_key", "3808ed74-b933-4142-8af5-a011cddd85a0");

        const originalText = submitBtn.textContent;

        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                alert("Success! Your message has been sent.");
                form.reset();
            } else {
                alert("Error: " + data.message);
            }

        } catch (error) {
            alert("Something went wrong. Please try again.");
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}
