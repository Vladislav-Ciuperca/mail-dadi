
let gioca = document.getElementById("gioca")
let pari = document.getElementById("pari")
let dispari = document.getElementById("dispari")
let gameCont = document.getElementById("gameCont")
let compNumCont = document.getElementById("compNumCont")
let yourNumCont = document.getElementById("yourNumCont")
let resultCont = document.getElementById("resultCont")
let winner = document.getElementById("winner")


let choices = document.getElementsByClassName("choice")
let choice = "";

// -------- qua seleziono la pari o dispari -------- //
[...choices].forEach(element => {
    element.addEventListener("click", function () {

        if (element.classList.contains("pari")) {
            choice = "pari"
        }
        else {
            choice = "dispari"
        }

        if (!element.classList.contains("selected")) {

            [...choices].forEach(element => {
                element.classList.remove("selected")
            })

            element.classList.add("selected")

        }
        console.log(choice);
    })


    gioca.addEventListener("click", function () {
        // se non hai selkezionato nuolals
        if (!choice) {
            // blocca il bottone
            gioca.style.pointerEvents = "none";

            [...choices].forEach(element => {
                element.classList.add("error");

                element.addEventListener("animationend", function handler() {
                    element.classList.remove("error");

                    // riabilita il bottone SOLO una volta
                    gioca.style.pointerEvents = "auto";

                    element.removeEventListener("animationend", handler);
                });
            });
        }

        else {
            // adesso comincia iol igoco vero e proprio
            let compNum = Math.floor(Math.random() * 6 + 1)
            let yourNum = Math.floor(Math.random() * 6 + 1)
            let result = yourNum + compNum
            // genero 2 nuemri random

            compNumCont.innerHTML = + compNum
            yourNumCont.innerHTML = + yourNum
            resultCont.innerHTML = + result

            winner.classList.remove("green", "red")

            if (choice == "pari" && result % 2 === 0) {
                winner.innerHTML = "pari tuo";
                winner.classList.add("green")
            }
            else if (choice == "dispari" && result % 2 !== 0) {
                winner.innerHTML = "dispari tuo";
                winner.classList.add("green")
            }
            else if (choice == "pari" && result % 2 !== 0) {
                winner.innerHTML = "dispari suo";
                winner.classList.add("red")
            }
            else if (choice == "dispari" && result % 2 === 0) {
                winner.innerHTML = "pari suo";
                winner.classList.add("red")
            }

        }

    });

});
