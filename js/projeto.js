(function () {
    "use strict";

    var track = document.getElementById("trilhaFuncionalidades");

    if (!track) {
        return;
    }

    var prevButton = document.querySelector('[data-carousel="prev"]');
    var nextButton = document.querySelector('[data-carousel="next"]');

    if (!prevButton || !nextButton) {
        return;
    }

    function getGap() {
        var styles = window.getComputedStyle(track);
        return parseFloat(styles.columnGap || styles.gap) || 0;
    }

    function getStep() {
        var card = track.querySelector(".card-funcionalidade");

        if (!card) {
            return track.clientWidth;
        }

        return card.getBoundingClientRect().width + getGap();
    }

    function getMaxScroll() {
        return track.scrollWidth - track.clientWidth;
    }

    function updateButtons() {
        var max = getMaxScroll();

        prevButton.disabled = track.scrollLeft <= 1;
        nextButton.disabled = track.scrollLeft >= max - 1;
    }

    function move(direction) {
        var max = getMaxScroll();
        var target = track.scrollLeft + direction * getStep();

        track.scrollTo({
            left: Math.min(Math.max(target, 0), max),
            behavior: "smooth"
        });
    }

    prevButton.addEventListener("click", function () {
        move(-1);
    });

    nextButton.addEventListener("click", function () {
        move(1);
    });

    track.addEventListener("scroll", updateButtons, { passive: true });

    window.addEventListener("resize", function () {
        window.clearTimeout(track.resizeTimer);
        track.resizeTimer = window.setTimeout(updateButtons, 120);
    });

    window.addEventListener("load", updateButtons);

    track.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
        }
    });

    updateButtons();
})();
