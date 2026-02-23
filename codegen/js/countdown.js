window.addEventListener("DOMContentLoaded", startTimer);

const INTERVAL = 20
const WARN_AT  = 7

let secondsLeft = 0

function startTimer() {
    setInterval(countdown, 1000)
}

function countdown() {
    if (secondsLeft <= 0 ) {
        regenerateCode()
        secondsLeft = INTERVAL
    }
    else {
        secondsLeft--
    }

    let countdownElem = document.getElementById("countdown")
    countdownElem.innerHTML = "Expiring in :" + zeroPad(secondsLeft, 2)
    countdownElem.style.color = (secondsLeft > WARN_AT ? "beige" : "red")

    document.getElementById("authcode").style.color = (secondsLeft > WARN_AT ? "lightgreen" : "red")
}

function regenerateCode() {
    let code = Math.floor(Math.random() * 999999)
    document.getElementById("authcode").innerHTML = zeroPad(code, 6)
}

function zeroPad(num, size) {
    num = num.toString();
    while (num.length < size) num = "0" + num;
    return num;
}