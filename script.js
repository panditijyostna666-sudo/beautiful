let currentPage = 0;

const pages = document.querySelectorAll(".page");

/* =========================================
   MUSIC
========================================= */

const music = new Audio("music.mp3");

music.loop = true;
music.volume = 0.5;


/* =========================================
   START MUSIC
========================================= */

function startMusic() {

    music.play().catch(function(error) {
        console.log("Music could not start:", error);
    });

}


/* =========================================
   NEXT PAGE
========================================= */

function nextPage() {

    /* Start music when first button is clicked */
    if (currentPage === 0) {
        startMusic();
    }


    /* Move to next page */

    if (currentPage < pages.length - 1) {

        pages[currentPage].classList.remove("active");

        currentPage++;

        pages[currentPage].classList.add("active");

    }

}