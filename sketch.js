let cx, cy, dia;
let secD, minD, hourD;
const colors = ["purple", "pink", "blue", "purple", "grey", "maroon"];

function setup() {
createCanvas(windowWidth, windowHeight);
cx = width / 2;
cy = height / 2;
dia = height * 0.9;
secD = dia * 0.6;
minD = dia * 0.4;
hourD = dia * 0.1;
textAlign(CENTER, CENTER);
shuffle(colors, true);
}

function draw() {
background(0, 40);
noStroke();


let secMap = map(second(), 0, 60, 0, TWO_PI) - HALF_PI;
let minMap = map(minute(), 0, 60, 0, TWO_PI) - HALF_PI;
let hrMap = map(hour() % 12, 0, 12, 0, TWO_PI) - HALF_PI;

createTime(secMap, secD, second(), 0.08, 0.005);
createTime(minMap, minD, minute(), 0.2, 0.01);
createTime(hrMap, hourD, hour() % 12, 0.3, 0.03);
}

function createTime(timeMap, diaTime, time, size, txtSize) {
fill(colors[time % colors.length]);
circle(cx + diaTime * cos(timeMap), cy + diaTime * sin(timeMap), dia * size);

fill(colors[time % colors.length]);
text(int(time), cx + diaTime * cos(timeMap), cy + diaTime * sin(timeMap) + dia * txtSize);
}