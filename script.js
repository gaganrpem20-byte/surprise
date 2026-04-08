const titleText = "Hey Nikita ❤️";
const storyText = `
I don’t know when it started...  
But somewhere between our conversations,  
your smile became my favorite thing ❤️  

You made my ordinary days feel special,  
and my life feel complete 🌍  

And today... I just want to say one thing...
`;

let i = 0;
let j = 0;

// typing title
function typeTitle() {
    if (i < titleText.length) {
        document.getElementById("title").innerHTML += titleText.charAt(i);
        i++;
        setTimeout(typeTitle, 80);
    } else {
        setTimeout(typeStory, 500);
    }
}

// typing story
function typeStory() {
    if (j < storyText.length) {
        document.getElementById("story").innerHTML += storyText.charAt(j);
        j++;
        setTimeout(typeStory, 30);
    } else {
        setTimeout(showFinal, 1000);
    }
}

// show proposal
function showFinal() {
    document.getElementById("final").classList.remove("hidden");
    startHearts();
}

// yes button
function yesClicked() {
    document.body.innerHTML = "<h1 style='margin-top:200px;color:#ff4d88;'>I Love You Nikita ❤️💍</h1>";
}

// funny no button
function moveNo() {
    let btn = document.getElementById("noBtn");
    btn.style.position = "absolute";
    btn.style.left = Math.random() * 80 + "%";
    btn.style.top = Math.random() * 80 + "%";
}

// floating hearts
function startHearts() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }, 300);
}

// start automatically
window.onload = typeTitle;