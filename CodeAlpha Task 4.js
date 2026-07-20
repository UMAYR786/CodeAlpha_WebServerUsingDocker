function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleString();

}

updateClock();

setInterval(updateClock,1000);