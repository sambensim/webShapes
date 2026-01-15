import * as Shapes from "./modules/shapeClasses.js"
// import * as Standard from "./modules/standard.js"
import * as Voronoi from "./modules/voronoi.js"
// import * as Debug from "./modules/debug.js"

let pointList = [];
var polygons
let lines = []

function setup() {
	createCanvas(windowWidth, windowHeight);
	for (let i = 0; i < 12; i++) {
		lines.push(new Shapes.lineClass(randomPoint(), randomPoint()))
	}
}

function randomPoint(xRange = width, yRange = height) {
	return createVector(random(xRange), random(yRange))
}


function draw() {
	background(255);
	noFill()
	for (let i = 0; i < lines.length; i++) {
		lines[i] = lines[i].rotate(1 / (lines[i].point.mag()) * 0.1 * Math.sign(lines[i].point.mag() - createVector(width/2, height/2).mag()))
		lines[i].YatX(random()*1000 - 500)
		lines[i].XatY(random()*1000 - 500)
	}
	for (let i = 0; i < lines.length - 1; i++) {
		let lineA = lines[i]
		for (let j = i + 1; j < lines.length; j++) {
			let lineB = lines[j]
			strokeWeight(2)
			circle(lineA.pointOfIntersection(lineB).x, lineA.pointOfIntersection(lineB).y, 8)
		}
	}
}

window.setup = setup;
window.draw = draw;