import * as Shapes from "./modules/shapeClasses.js"
// import * as Standard from "./modules/standard.js"
import * as Voronoi from "./modules/voronoi.js"
// import * as Debug from "./modules/debug.js"

let pointList = [];
var polygons

function setup() {
	createCanvas(windowWidth, windowHeight);
	for (let i = 0; i < 3; i++) {
		// pointList.push(createVector(random(width/4)+width/4, random(height/4)+height/4));
		pointList.push(randomPoint());
	}
}

function randomPoint(xRange = width, yRange = height) {
	return createVector(random(xRange), random(yRange))
}

function draw() {
	background(255);
	noFill()
	// let lineA = Shapes.lineClass.lineFromPoints(createVector(0, 0), createVector(200, 200));
	// let lineB = Shapes.lineClass.lineFromPoints(createVector(50, 50), createVector(1000, 0));
	// print(lineA)
	// print(lineB.XatY(0))
	// lineA.draw();
	// lineB.draw();
	// let intersectionPoint = lineA.pointOfIntersection(lineB);
	// circle(intersectionPoint.x, intersectionPoint.y, 8);

	// let triangle = new Shapes.triangle(randomPoint(), randomPoint(), randomPoint())
	// Shapes.polygon.edgesToPolygon([triangle.getEdges()[0], triangle.getEdges()[1]]).draw()
	// stroke(0)
	// strokeWeight(4)
	// triangle.draw()
	// stroke(255, 0, 0)
	// strokeWeight(1)
	// triangle.drawCircumcircle()
	// stroke(0, 0, 255)
	// let lineA = triangle.getEdges()[0].extend().rotate(PI/2),
	// 	lineB = triangle.getEdges()[1].extend().rotate(PI/2);
	// lineA.point = triangle.getEdges()[0].getMidpoint();
	// lineB.point = triangle.getEdges()[1].getMidpoint();
	// lineA.draw()
	// lineB.draw()
	// let intersectionPoint = lineA.pointOfIntersection(lineB);
	// circle(intersectionPoint.x, intersectionPoint.y, 8);
	// circle(intersectionPoint.x, intersectionPoint.y, intersectionPoint.dist(triangle.verteces[0]) * 2)
	// let p = randomPoint()
	// stroke(0, 255, 0)
	// circle(p.x, p.y, 8)
	noLoop();
	// if (triangle.inCircumcircle(p)) {
	// 	console.log(p)
	// 	console.log(triangle)
	// 	console.log(p.dist(triangle.getCircumcenter()))
	// 	console.log(triangle.getCircumradius())
	// }
	// console.log(triangle.inCircumcircle(p))

	// for (let p of pointList) {
	// 	circle(p.x, p.y, 8)
	// }
	// noFill()
	// polygons = Voronoi.delaunayTriangulation(pointList);
	// for (let t of polygons) {
	// // 	let contains = 0;
	// // 	for (let p of pointList) {
	// // 		if (t.inCircumcircle(p)) {
	// // 			contains += 1
	// // 		}
	// // 	}
	// // 	if (t > 1) {
	// // 		console.log("oh no");
	// // 		stroke(255, 0, 0);
	// // 	} else {
	// // 		stroke(0);
	// // 	}
	// 	t.draw()
	// // 	// t.drawCircumcircle()
	// }

	for (let p of pointList) {
		circle(p.x, p.y, 8)
	}
	noFill()
	strokeWeight(3)
	polygons = Voronoi.createVoronoiDiagram(pointList);
	for (let p of polygons) {
		for (let s of p) {
			s.draw()
		}
		// p.draw()
	}
	noLoop();
	print("done")

	// let triangleMesh = [],
	// 	edge = new Shapes.segment(randomPoint(), randomPoint()),
	// 	pointA = randomPoint(),
	// 	pointB = randomPoint();
	// triangleMesh.push(new Shapes.triangle(edge.verteces[0], edge.verteces[1], pointA))
	// triangleMesh.push(new Shapes.triangle(edge.verteces[0], edge.verteces[1], pointB))
	// triangleMesh.forEach((t) => {
	// 	t.draw()
	// 	t.drawCircumcircle()
	// });
	// for (let i = 0; i < triangleMesh.length - 1; i++) {
	// 	for (let j = i + 1; j < triangleMesh.length; j++) {
	// 		let sharedEdge = triangleMesh[i].getSharedEdge(triangleMesh[j]);
	// 		if (sharedEdge != -1) {
	// 			let edge = new Shapes.segment(
	// 				triangleMesh[i].getCircumcenter(),
	// 				triangleMesh[j].getCircumcenter()
	// 			)
	// 			edge.draw()
	// 		}
	// 	}
	// }
}

window.setup = setup;
window.draw = draw;