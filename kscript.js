const music =
    document.getElementById("birthdayMusic");

const musicButton =
    document.getElementById("musicButton");

const startButton =
    document.getElementById("startButton");

const cakeButton =
    document.getElementById("cakeButton");

const giftButton =
    document.getElementById("giftButton");

const teddyButton =
    document.getElementById("teddyButton");

const flowerButton =
    document.getElementById("flowerButton");

const reasonButton =
    document.getElementById("reasonButton");

const finalButton =
    document.getElementById("finalButton");

const flame =
    document.getElementById("flame");

const gift =
    document.getElementById("gift");

const giftMessage =
    document.getElementById("giftMessage");


/* CHANGE PAGE */

function showPage(number) {

    document
        .querySelectorAll(".page")
        .forEach(function(page) {

            page.classList.remove("active");

        });

    const nextPage =
        document.getElementById("page" + number);

    if (nextPage) {

        nextPage.classList.add("active");

    }

}


/* START SURPRISE */
/* MUSIC STARTS FROM 1:03 */

startButton.addEventListener(
    "click",
    function() {

        music.currentTime = 63;

        music.play()
            .then(function() {

                console.log(
                    "Music started from 1:03"
                );

            })
            .catch(function(error) {

                console.log(
                    "Music error:",
                    error
                );

            });

        showPage(2);

    }
);


/* MUSIC ON / OFF */

musicButton.addEventListener(
    "click",
    function() {

        if (music.paused) {

            music.play();

            musicButton.innerHTML =
                "🔊";

        } else {

            music.pause();

            musicButton.innerHTML =
                "🔇";

        }

    }
);


/* BLOW CANDLE */

cakeButton.addEventListener(
    "click",
    function() {

        flame.classList.add("off");

        cakeButton.innerHTML =
            "Wish Made! ✨";

        setTimeout(
            function() {

                showPage(3);

            },
            1000
        );

    }
);


/* OPEN GIFT */

giftButton.addEventListener(
    "click",
    function() {

        gift.classList.add("open");

        giftMessage.innerHTML =
            "A big teddy hug is waiting for you! 🧸❤️";

        setTimeout(
            function() {

                showPage(4);

            },
            1200
        );

    }
);


/* TEDDY → PHOTOS */

teddyButton.addEventListener(
    "click",
    function() {

        showPage(5);

    }
);


/* PHOTO SLIDESHOW */

const photos = [
    "photo7.jpeg",
    "photo5.jpg",
    "photo6.jpg",
    "photo3.jpg",
    "photo8.jpeg",
    "photo2.jpg",
    "photo1.jpg",
    "photo4.jpg"
];

let currentPhoto = 0;

const memoryPhoto =
    document.getElementById("memoryPhoto");

const nextPhotoButton =
    document.getElementById("nextPhotoButton");

const photoContinueButton =
    document.getElementById("photoContinueButton");

const photoNumber =
    document.getElementById("photoNumber");


nextPhotoButton.addEventListener(
    "click",
    function() {

        currentPhoto++;

        if (currentPhoto < photos.length) {

            memoryPhoto.src=photos[currentPhoto];
            photoNumber.innerHTML=
                (currentPhoto + 1) +
                " / 8 ❤️";
        }
        if(currentPhoto===photos.length-1){
            nextPhotoButton.style.display = "inline-block";
        }
    });
/* PHOTOS → FLOWERS */

photoContinueButton.addEventListener(
    "click",
    function() {

        showPage(6);

    }
);


/* FLOWERS → SPECIAL */

flowerButton.addEventListener(
    "click",
    function() {

        showPage(7);

    }
);


/* SPECIAL → MESSAGE */

reasonButton.addEventListener(
    "click",
    function() {

        showPage(8);

    }
);


/* MESSAGE → FINAL */

finalButton.addEventListener(
    "click",
    function() {

        showPage(9);

    }
);