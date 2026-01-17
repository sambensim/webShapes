import * as Shapes from "./modules/shapeClasses.js"
// import * as Standard from "./modules/standard.js"
import * as Voronoi from "./modules/voronoi.js"
// import * as Debug from "./modules/debug.js"

let pointList = [];
var polygons = []
let lines = []

function setup() {
	createCanvas(windowWidth, windowHeight);
	for (let i = 0; i < 12; i++) {
		lines.push(new Shapes.Line(randomPoint(), randomPoint()))
	}
	polygons.push(Shapes.Polygon.createRegular(6, 100))
	polygons.push(Shapes.Polygon.createRegular(7, 60))
	polygons.push(Shapes.Polygon.createRegular(9, 80))
	polygons.push(Shapes.Polygon.createRegular(11, 40))
	polygons[0].shift(400, 600)
	polygons[1].shift(200, 400)
	polygons[2].shift(300, 500)
	polygons[3].shift(300, 600)

}

function randomPoint(xRange = width, yRange = height) {
	return createVector(random(xRange), random(yRange))
}


function draw() {
	background(255);
	// noFill();
	polygons.forEach((polygon) => {
		if (polygon.containsPoint(createVector(mouseX, mouseY))) {
			fill(255, 200, 200);
		} else {
			fill(255)
		}
		polygon.draw();
		// let triangulation = polygon.getTriangulation();
		// print(triangulation);
		// for (let t of triangulation) {
		// 	t.draw();
		// }
	});
	// noLoop()
	// for (let i = 0; i < lines.length; i++) {
	// 	lines[i] = lines[i].rotate(1 / (lines[i].point.mag()) * 0.1 * Math.sign(lines[i].point.mag() - createVector(width/2, height/2).mag()))
	// 	lines[i].YatX(random() * 1000 - 500)
	// 	lines[i].XatY(random() * 1000 - 500)
	// }
	// for (let i = 0; i < lines.length - 1; i++) {
	// 	let lineA = lines[i]
	// 	for (let j = i + 1; j < lines.length; j++) {
	// 		let lineB = lines[j]
	// 		strokeWeight(2)
	// 		circle(lineA.pointOfIntersection(lineB).x, lineA.pointOfIntersection(lineB).y, 8)
	// 	}
	// }
	// 	polygons.forEach((polygonA) => {
	// 	strokeWeight(0.1)
	// 	polygonA.draw()
	// 	polygonA.getEdges().forEach((edgeA) => {
	// 		lines.forEach((lineA) => {
	// 			let temp = edgeA.pointOfIntersection(lineA);
	// 			if (temp != NaN) {
	// 				strokeWeight(2)
	// 				circle(temp.x, temp.y, 8)
	// 			}
	// 		});
	// 	});
	// });
	// polygons.forEach((polygonA) => {
	// 	// polygonA.draw()
	// });
	// for (let i = 0; i < polygons.length - 1; i++) {
	// 	let polygonA = polygons[i];
	// 	for (let j = i + 1; j < polygons.length; j++) {
	// 		let polygonB = polygons[j];
	// 		polygonA.getEdges().forEach((edgeA) => {
	// 			polygonB.getEdges().forEach((edgeB) => {
	// 				let temp = edgeA.pointOfIntersection(edgeB);
	// 				strokeWeight(2);
	// 				circle(temp.x, temp.y, 8);
	// 			});
	// 		});
	// 	}
	// }
}

window.setup = setup;
window.draw = draw;