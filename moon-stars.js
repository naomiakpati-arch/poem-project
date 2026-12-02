let stars = [];

function setup() {
    const canvas = createCanvas(windowWidth, windowHeight,WEBGL);
    canvas.addClass("universe-canvas");

    for (let i = 0; i < 350; i++) {
        stars.push(newStar());
    }
}

function newStar() {
    return {
        x: random(-width, width),
        y: random(-height, height),
        z: random (-1400, -20),
        speed: random(4, 10)
    };
}

function draw() {
    clear();
    stroke(255);

    for(const star of stars) {
        star.z += star.speed;

        if (star.z >250) {
            Object.assign(star, newStar());
        }
        strokeWeight(map(star.z, -1400, 250, 1,4));
        point(star.x, star.y, star.z);
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}