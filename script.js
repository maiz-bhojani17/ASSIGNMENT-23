function rollDice() {

    // 1 se 6 tak number banane ke liye
    var num = Math.floor(Math.random() * 6) + 1;

    // agar number 1 ho
    if (num == 1) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg";
    }

    // agar number 2 ho
    if (num == 2) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Dice-2-b.svg";
    }

    // agar number 3 ho
    if (num == 3) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Dice-3-b.svg";
    }

    // agar number 4 ho
    if (num == 4) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Dice-4-b.svg";
    }

    // agar number 5 ho
    if (num == 5) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Dice-5-b.svg";
    }

    // agar number 6 ho
    if (num == 6) {
        document.getElementById("dice").src =
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Dice-6-b.svg";
    }

    // neeche number show karne ke liye
    document.getElementById("result").innerHTML = "Number: " + num;

    document.querySelector(".my-audio").play()
}
