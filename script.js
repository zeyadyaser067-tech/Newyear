const pages = document.querySelectorAll(".page");

const nextButton = document.getElementById("nextPage");
const prevButton = document.getElementById("prev");
const pageNumber = document.getElementById("pageNumber");

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let currentPage = 0;

function showPage(index) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    currentPage = index;

    pageNumber.textContent =
        `${currentPage + 1} / ${pages.length}`;

    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

nextButton.addEventListener("click", () => {
    if (currentPage < pages.length - 1) {
        showPage(currentPage + 1);
    }
});

prevButton.addEventListener("click", () => {
    if (currentPage > 0) {
        showPage(currentPage - 1);
    }
});


// فتح الظرف وتشغيل الموسيقى

const envelope = document.getElementById("openLetter");

envelope.addEventListener("click", async () => {

    envelope.classList.add("opened");

    music.volume = 0.35;

    try {
        await music.play();
        musicButton.classList.add("playing");
    } catch (error) {
        console.log("تعذر تشغيل الموسيقى", error);
    }

    setTimeout(() => {
        showPage(1);
    }, 900);

});


// زر تشغيل وإيقاف الموسيقى

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            musicButton.classList.add("playing");
        } catch (error) {
            console.log(error);
        }

    } else {

        music.pause();
        musicButton.classList.remove("playing");

    }

});





// المفاجأة

const surpriseButton = document.getElementById("surprise");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {

    surpriseMessage.classList.toggle("show");

    if (surpriseMessage.classList.contains("show")) {
        surpriseButton.textContent = "أغلقي المفاجأة";
    } else {
        surpriseButton.textContent = "افتحي المفاجأة";
    }

});


// البداية

showPage(0);