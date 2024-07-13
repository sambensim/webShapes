import * as Shape from "./modules/shapeClasses.js"
// import * as Standard from "./modules/standard.js"
// import * as Voronoi from "./modules/voronoi.js"
// import * as Debug from "./modules/debug.js"

let pointList = [];
let myPolygon;

function setup() {
	createCanvas(windowWidth, windowHeight);

	for (let i = 0; i < 3 + Math.round(random() * 3); i++) {
		pointList.push(createVector(random() * width, random() * height));
		// pointList.push(createVector(random() * (width / 4) + width / 4.5, random() * (height / 4) + height / 2.5));
	}

	myPolygon = new Shape.polygon(pointList);
}

function draw() {
	background(255);
	myPolygon.draw();
	// let smallColor = color(0, 212, 161);
	// let bigColor = color(255, 212, 161);
}

window.setup = setup;
window.draw = draw;