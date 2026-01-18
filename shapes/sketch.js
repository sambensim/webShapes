import * as Shapes from "./modules/shapeClasses.js"
// import * as Standard from "./modules/standard.js"
// import * as Voronoi from "./modules/voronoi.js"
// import * as Debug from "./modules/debug.js"

let pointList = [];
var polygons = []
let lines = []

function setup() {
	createCanvas(windowWidth, windowHeight);
	for (let i = 0; i < 24; i++) {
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
	noFill();
	// pointList.forEach((p) => {
	// 	circle(p.x, p.y, 8);
	// });
	// Shapes.Polygon.convexHull(pointList).draw()
	
	let intersections = new Map();
	let pairs = new Map();

	for (let i = 0; i < lines.length; i++) {
		lines[i] = lines[i].rotate(1 / (lines[i].point.mag()) * 0.1 * Math.sign(lines[i].point.mag() - createVector(width/2, height/2).mag()))
		lines[i].YatX(random() * 1000 - 500)
		lines[i].XatY(random() * 1000 - 500)
		strokeWeight(0.5)
		lines[i].draw()
	}
	for (let i = 0; i < lines.length - 1; i++) {
		let lineA = lines[i]
		if (intersections.get(lineA) == undefined) {
			intersections.set(lineA, []);
		}
		for (let j = i + 1; j < lines.length; j++) {
			let lineB = lines[j]
			if (intersections.get(lineB) == undefined) {
				intersections.set(lineB, []);
			}
			strokeWeight(2)
			let intersection = lineA.pointOfIntersection(lineB);
			intersections.get(lineA).push(intersection);
			intersections.get(lineB).push(intersection);
			pairs.set(intersection, [lineA, lineB]);
			// if (dist(intersection.x, intersection.y, width/2, height/2) < height / 1.5) {
			// 	intersections.push(intersection);
			// }
			circle(intersection.x, intersection.y, 2)
		}
	}
	lines.forEach((line) => {
		intersections.get(line).sort((a, b) => {
			return (a.x == b.x) ? a.y - b.y : a.x - b.x
		});
	})
	for (let i = 0; i < lines.length; i++) {
		let startLine = lines[i];
		for (let j = 0; j < intersections.get(startLine).length; j++) {
			let nextLine = startLine;
			let pivot = intersections.get(startLine)[j]
			if (pivot.x < 0 || pivot.x > width || pivot.y < 0 || pivot.y > height) {
				continue;
			}
			let p = [pivot]
			// let linesUsed = [startLine];
			do {
				let pair = pairs.get(pivot)
				let lastLine = nextLine;
				nextLine = pair[0] === lastLine ? pair[1] : pair[0]
				let options = intersections.get(nextLine)
				let i = options.findIndex((element) => {
					return element === p[p.length - 1];
				});
				// pivot = options[i + (i == options.length - 1 ? -1 : 1)];
				// if (lastLine != startLine 
				// 	&& i > 0
				// 	&& (pairs.get(options[i - 1])[0] === startLine
				// 	|| pairs.get(options[i - 1])[1] === startLine)
				// ) {
				// 	pivot = options[i - 1];
				// }
				if (i == options.length - 1) {
					pivot = options[i - 1];
				} else if (i == 0) {
					pivot = options[i + 1];
				} else {
					let d1 = dist(p[0].x, p[0].y, options[i-1].x, options[i-1].y);
					let d2 = dist(p[0].x, p[0].y, options[i+1].x, options[i+1].y);
					pivot = options[i + (d1 < d2 ? -1 : +1)]
				}
				if (pivot === p[p.length - 1]) {
					break;
				}
				p.push(pivot)
				if (p.length > 12) {
					// console.log("mmm")
					p = [];
					break;
				}
			} while (nextLine != startLine);
			colorMode(HSL, 100);
			strokeWeight(0.5);
			let hull = Shapes.Polygon.convexHull(p)
			if (hull) {
				fill(0, 60, 80, 50)
				hull.draw()
			}
		}
	}
	// noLoop()
}

window.setup = setup;
window.draw = draw;