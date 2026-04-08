// Typing effect
const text = "Nikita, I made something special just for you ❤️";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("message").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

window.onload = typeEffect;

function showSurprise() {
    document.getElementById("surprise").classList.remove("hidden");
    document.getElementById("bgMusic").play();
    startHearts();
}

function yesClicked() {
    alert("I love you so much Nikita ❤️🥰");
}

function noClicked() {
    alert("Nikita 😜 there is no 'No' option ❤️");
}

// Floating hearts animation
function startHearts() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}