// ======================
// PLAY BUTTON
// ======================

const playButton = document.querySelectorAll(".player-control-icon")[2];

let playing = false;

playButton.addEventListener("click", function () {

    if (playing === false) {
        alert("Playing Music");
        playing = true;
    } else {
        alert("Paused Music");
        playing = false;
    }

});


// 
// HEART BUTTON
// 

const heartButton = document.querySelector(".heart-icon");

heartButton.addEventListener("click", function () {

    if (heartButton.classList.contains("fa-regular")) {

        heartButton.classList.remove("fa-regular");
        heartButton.classList.add("fa-solid");

        heartButton.style.color = "green";

    } else {

        heartButton.classList.remove("fa-solid");
        heartButton.classList.add("fa-regular");

        heartButton.style.color = "white";
    }

});


// 
// SONG CARD CLICK
// 

const cards = document.querySelectorAll(".card");

const songTitle = document.querySelector(".alb-para");

cards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedTitle =
            card.querySelector(".card-title").innerText;

        songTitle.innerText = selectedTitle;

        alert(selectedTitle + " selected");

    });

});


// 
// PAGE LOADED
// 

console.log("Spotify JS Loaded Successfully");