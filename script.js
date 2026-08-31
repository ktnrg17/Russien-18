/* =====================================================
   OPENING ENVELOPE
===================================================== */

const openingScreen =
    document.getElementById("openingScreen");

const mainInvitation =
    document.getElementById("mainInvitation");

const envelopeButton =
    document.getElementById("envelopeButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");


let invitationOpened = false;


function openInvitation() {

    if (invitationOpened) return;

    invitationOpened = true;

    envelopeButton.classList.add("open");

    /*
        Wait for the envelope animation
        before revealing the main website.
    */

    setTimeout(() => {

        openingScreen.classList.add("hidden");

        mainInvitation.classList.add("visible");

        document.body.classList.remove("locked");

        /*
            Music begins only after the guest
            interacts with the envelope.
        */

        if (backgroundMusic) {

            backgroundMusic.volume = 0.45;

            backgroundMusic.play()
                .catch(() => {
                    /*
                        Browser may still reject playback.
                        The website continues normally.
                    */
                });

        }

        revealElements();

    }, 1500);

}


/*
    Mouse / touch
*/

envelopeButton.addEventListener(
    "click",
    openInvitation
);


/*
    Keyboard accessibility
*/

envelopeButton.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            openInvitation();

        }

    }
);


/* =====================================================
   COUNTDOWN
===================================================== */

const eventDate =
    new Date(
        "September 26, 2026 16:00:00"
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();

    const difference =
        eventDate - now;


    if (difference <= 0) {

        document.getElementById("days").textContent =
            "00";

        document.getElementById("hours").textContent =
            "00";

        document.getElementById("minutes").textContent =
            "00";

        document.getElementById("seconds").textContent =
            "00";

        return;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference %
                (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (difference %
                (1000 * 60 * 60)) /
                (1000 * 60)
        );


    const seconds =
        Math.floor(
            (difference %
                (1000 * 60)) /
                1000
        );


    document.getElementById("days")
        .textContent =
        String(days).padStart(2, "0");


    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2, "0");


    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


function revealElements() {

    const windowHeight =
        window.innerHeight;


    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;


        if (
            elementTop <
            windowHeight * 0.88
        ) {

            element.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealElements,
    {
        passive: true
    }
);


/* =====================================================
   IMAGE PARALLAX
===================================================== */

const heroBackground =
    document.querySelector(".hero-background");


window.addEventListener(
    "scroll",
    () => {

        if (!heroBackground) return;

        const scrollY =
            window.scrollY;

        /*
            Very subtle movement so it feels
            cinematic without causing problems
            on mobile.
        */

        if (window.innerWidth > 700) {

            heroBackground.style.transform =
                `scale(1.05)
                 translateY(${scrollY * 0.12}px)`;

        }

    },
    {
        passive: true
    }
);


/* =====================================================
   INITIAL STATE
===================================================== */

document.body.classList.add("locked");


/*
    Check reduced-motion preference.
*/

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (prefersReducedMotion) {

    document
        .querySelectorAll(".reveal")
        .forEach(element => {

            element.classList.add("active");

        });

}
