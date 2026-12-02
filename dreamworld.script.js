const words = document.querySelectorAll(".grid.container> div");

function scatterWords() {
    words.forEach(word => {
        const x = Math.random() * 60 - 30;
        const y = Math.random() * 30 - 15;
        const angle = Math.random() * 40 - 20;
        word.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
    });
}

document.addEventListener("click", scatterWords);
