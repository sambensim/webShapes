export class lineClass {
	constructor(point, directionVector) {
		this.type = "line";
		this.point = point;
		this.directionVector = directionVector.normalize();
		this.slope = undefined;
	}

	static lineFromPoints(vertexA, vertexB) {
		return new segment(vertexA, vertexB).extend()
	}

	getSlope() {
		return (this.directionVector.y / this.directionVector.x);
	}

	YatX(x) { //TODO - account for vertical lines y = mx+b -> x = (y-b)/m
		return this.point.y + this.getSlope() * (x - this.point.x);
	}

	XatY(y) { //y = mx+b  ->  x = (y-b)/m
		return (y - this.point.y) / this.getSlope() + this.point.x;
	}

	shift(xChange, yChange) {
		this.point.x += xChange;
		this.point.y += yChange;
	}

	rotate(radians) {
		let prevx = this.directionVector.x;
		return new lineClass(this.point, createVector(
			cos(radians) * this.directionVector.x - sin(radians) * this.directionVector.y,
			sin(radians) * prevx + cos(radians) * this.directionVector.y
			)
		)
	}

	draw() {
		// print(this)
		// print(this.XatY(0))
		// print(this.YatX(0))
		line(
			// constrain(this.XatY(0), 0, width),
			this.XatY(0),
			0,
			// constrain(this.YatX(0), 0, height),
			// constrain(this.XatY(height), 0, width),
			this.XatY(height),
			height
			// constrain(this.YatX(width), 0, height)
			);
	}

	pointOfIntersection(other) {
		let AC = p5.Vector.sub(this.point, other.point)
		let left = p5.Vector.cross(AC, this.directionVector);
		let right = p5.Vector.cross(other.directionVector, this.directionVector);
		let t = left.z / right.z
		return createVector(other.point.x + other.directionVector.x * t, other.point.y + other.directionVector.y * t);

		// let A1 = this.directionVector.y,
		// 	B1 = -this.directionVector.x;
		// let	C1 = A1*this.point.x + B1*this.point.y;
		// let	A2 = other.directionVector.y,
		// 	B2 = -other.directionVector.x;
		// let	C2 = A2*other.point.x + B2*other.point.y;
		// let	divisor = (A1 * B2 - A2 * B1);
		// let	intersectionPoint =
		// 	createVector(
		// 		(B2 * C1 - B1 * C2) / divisor,
		// 		(A1 * C2 - A2 * C1) / divisor
		// 	);
		// return intersectionPoint
		// if (this.YatX(intersectionPoint.x) == other.YatX(intersectionPoint.x)) {
		// 	print("Lines intersect");
		// 	return intersectionPoint
		// }
		// print("Lines do not intersect");
		// return NaN;
	}
}

export class segment {
	constructor (pointA, pointB) {
		this.type = "segment";
		this.verteces = [pointA, pointB];
		this.directionVector = undefined;
		this.midpoint = undefined;
		this.length = undefined;
	}

	//returns segment with verteces ordered such that the one farther left (or higher up if tie) if first
	ordered() { //TODO - this could be written better
		if (this.verteces[0].x > this.verteces[1].x) {
			return new segment(this.verteces[1], this.verteces[0])
		} else if (this.verteces[0].x > this.verteces[1].x) {
			return new segment(this.verteces[0], this.verteces[1])
		} else if (this.verteces[0].y > this.verteces[1].y) {
			return new segment(this.verteces[1], this.verteces[0])
		} else {
			return new segment(this.verteces[0], this.verteces[1])
		}
	}

	getXLow() {
		return min(this.verteces[0].x, this.verteces[1].x);
	}
	getXHigh() {
		return max(this.verteces[0].x, this.verteces[1].x);
	}
	getYLow() {
		return min(this.verteces[0].y, this.verteces[1].y);
	}
	getYHigh() {
		return max(this.verteces[0].y, this.verteces[1].y);
	}

	YatX(x) {
		if (x < this.getXLow || x > this.getXHigh()) {
			return NaN;
		}
		return this.directionVector.x * (x - this.point.x) / this.directionVector.y + this.point.y;
	}

	XatY(y) {
		if (y < this.getYLow || y > this.getYHigh()) {
			return NaN;
		}
		return this.directionVector.y * (y - this.point.y) / this.directionVector.x + this.point.x;
	}

	getDirectionVector() {
		if (this.directionVector == undefined) {
			let deltaX = this.verteces[1].x - this.verteces[0].x,
				deltaY = this.verteces[1].y - this.verteces[0].y;
			this.directionVector = createVector(deltaX, deltaY).normalize();
		}
		return this.directionVector;
	}

	getMidpoint() {
		if (this.midpoint == undefined) {
			this.midpoint = createVector(
				(this.verteces[0].x + this.verteces[1].x) / 2,
				(this.verteces[0].y + this.verteces[1].y) / 2
			)
		}
		return this.midpoint;
	}

	getLength() {
		if (this.length == undefined) {
			this.length = dist(this.verteces[0], this.verteces[1]);
		}
		return this.length;
	}

	sameSegment(other) { //TODO - is this right?
		// if (this.getDirectionVector().cross(other.getDirectionVector()).mag()== 0) {
		// 	print("parallel segments")
		// }
		// if (this.getMidpoint() != other.getMidpoint()) {
		// 	print("(" + this.getMidpoint().x + ", " + this.getMidpoint().y + ") != (" + other.getMidpoint().x + ", " + other.getMidpoint().y + ")")
		// }
		// print(this)
		// print(other)
		if (this.getDirectionVector().cross(other.getDirectionVector()).mag() == 0 && this.getMidpoint().equals(other.getMidpoint())) {
			// print(this)
			// print(other)
			return true;
		}
		return false;
	}

	extend() {
		let point = this.verteces[0];
		let directionVector = this.getDirectionVector();
		return new lineClass(point, directionVector);
	}

	draw() {
		line(this.verteces[0].x, this.verteces[0].y, this.verteces[1].x, this.verteces[1].y);
	}

	shift(xChange, yChange) {
		this.verteces[0].x += xChange;
		this.verteces[0].y += yChange;
		this.verteces[1].x += xChange;
		this.verteces[1].y += yChange;
	}
}

export class polygon {
	constructor (vertexList) { //how I can rearrange points to form a non-intersecting polygon if they intersect
		this.type = "polygon";
		this.verteces = vertexList;
		this.edges = undefined;
		this.area = undefined;
		this.center = undefined;
	}

	getEdges() {
		if (this.edges == undefined) {
			this.edges = [];
			this.verteces.forEach((vertex, index) => {
				this.edges.push(new segment(
					vertex,
					this.verteces[(index + 1) % this.verteces.length]
				));
			});
		}
		return this.edges;
	}

	static edgesToPolygon(edgeList) {
		class compositeEdge {
			constructor(edge) {
				this.edges = [edge];
				this.start = edge.verteces[0];
				this.end = edge.verteces[1];
			}
			join(composite) {
				if (composite.start == this.start) {
					this.edges = composite.edges.concat(this.edges)
					this.start = composite.end;
				} else if (composite.end == this.start) {
					this.edges = composite.edges.concat(this.edges)
					this.start = composite.start;
				} else if (composite.start == this.end) {
					this.edges = this.edges.concat(composite.edges)
					this.end = composite.end;
				} else if (composite.end == this.end) {
					this.edges = this.edges.concat(composite.edges)
					this.end = composite.start;
				} else {
					return false
				}
				return true
			}
			getVerteces() {
				let out = [];
				this.edges.forEach((edge) => {
					out.push(edge.verteces[0]);
				});
				if (this.start != this.end) {
					out.push(this.end)
				}
				return out;
			}
		}
		let parts = []
		edgeList.forEach((edge) => {
			parts.push(new compositeEdge(edge));
		});
		while(parts.length > 1) {
			let added = false;
			for (let i = 1; i < parts.length; i++) {
				if (parts[0].join(parts[i])) {
					parts.splice(i, 1);
					added = true;
					// print("join")
					break;
				}
			}
			if (!added) {
				console.error("cannot make polygon from separate edges")
				return;
			}
		}
		// if (parts[0].start == parts[0].end) {
		return new polygon(parts[0].getVerteces());
		// }
		console.log(edgeList)
		console.log(parts[0])
		console.error("cannot make polygon from unclosed edges")

		// let verteces = [];
		// verteces.push(edgeList[0].verteces[0]);
		// for (let i = 0; i < edgeList.length; i++) {
		// 	edgeList.forEach((edge) => {
		// 		let added = false
		// 		for (let i = 0; i < 2; i++) {
		// 			if (edge.verteces[i] == verteces[verteces.length - 1] && !verteces.includes(edge.verteces[(i + 1) % 2])) {
		// 				added = true
		// 				verteces.push(edge.verteces[(i + 1) % 2]);
		// 				break;
		// 			}
		// 		}
		// 		if (!added) {
		// 			console.error("bad")
		// 		}
		// 	});
		// }
		// if (!verteces.length < edgeList.length && !edgeList.length < 3) {
			// return new polygon(verteces);
		// }
	}

	shift(deltaX, deltaY) {
		for (let i = 0; i < this.verteces.length; i++) {
			this.verteces[i].x += deltaX;
			this.verteces[i].y += deltaY;
		}
		this.edges = undefined;
	}

	// rotate(radians) {
	// 	let center = this.getCenter();
	// 	this.edges = undefined;
	// 	for (let i = 0; i < this.verteces.length; i++) {
	// 		this.verteces[i].x = this.verteces[i].x * cos(radians) - this.verteces[i].y * sin(radians) + center.x;
	// 		this.verteces[i].y = this.verteces[i].y * cos(radians) + this.verteces[i].x * sin(radians) + center.y;
	// 	}
	// }

	// deconstruct() {//returns an array of triangles that combine to form this polygon
	// 	let triangleList = [];
	// 	for (let i = 0; i < this.verteces.length - 2; i++) {
	// 		let triangleItem = new triangle(this.verteces[i], this.verteces[i + 1], this.verteces[i + 2]);
	// 		for (let j = i + 2; j < this.verteces.length; j++) {
	// 			if (triangleItem.containsPoint(this.verteces[j])) {

	// 			}
	// 		}
	// 	}
	// }

	draw() {
		beginShape();
		for (let i = 0; i < this.verteces.length; i++) {
			vertex(this.verteces[i].x, this.verteces[i].y);
		}
		endShape(CLOSE);
	}

	getArea() { //uses the shoelace formula
		if (this.area == undefined) {
			//sort verteces counterclockwise first
			let area = 0;
			for (let i = 0; i < this.verteces.length - 1; i++) {
				area += this.verteces[i].x * this.verteces[i + 1].y;
				area -= this.verteces[i].y * this.verteces[i + 1].y;
			}
			area += this.verteces[this.verteces.length - 1].x * this.verteces[0].y;
			area -= this.verteces[this.verteces.length - 1].y * this.verteces[0].y;
			this.area =  Math.abs(area * 0.5);
		}
		return this.area;

	}

	getCenter() {
		let average = createVector(0, 0);
		this.verteces.forEach((vertex) => {
			average.x += point.x;
			average.y += point.y;
		});
		average.x /= this.verteces.length;
		average.y /= this.verteces.length;
		return average;
	}

	getSharedEdge(otherShape) {
		let myEdges = this.getEdges();
		for (let i = 0; i < myEdges.length; i++) {
			if (otherShape.getEdges().findIndex((element) => myEdges[i].sameSegment(element)) != -1) {
				return myEdges[i];
			}
		}
		return -1;
	}

	sharesVertex(otherShape) {
		for (let i = 0; i < this.verteces.length; i++) {
			if (otherShape.verteces.includes(this.verteces[i])) {
				return true;
			}
		}
		return false;
	}

	containsPoint() {

	}
}

export class triangle extends polygon {
	constructor (pointA, pointB, pointC) {
		super([pointA, pointB, pointC]);
		this.circumcenter = undefined;
		this.circumradius = undefined;
	}

	getCircumcenter() { //TODO - issue here
		if (this.circumcenter != undefined) {
			return this.circumcenter;
		}
		// let myEdges = this.getEdges();
		let lineA = this.getEdges()[0].extend().rotate(PI/2),
			lineB = this.getEdges()[1].extend().rotate(PI/2);
		lineA.point = this.getEdges()[0].getMidpoint();
		lineB.point = this.getEdges()[1].getMidpoint();
		// let diagonalA =
		// 	lineClass.lineFromPoints(
		// 		myEdges[0].getMidpoint(),
		// 		this.oppositeVertex(myEdges[0])
		// 	);
		// let diagonalB =
		// 	lineClass.lineFromPoints(
		// 		myEdges[1].getMidpoint(),
		// 		this.oppositeVertex(myEdges[1])
		// 	);
		// console.log(diagonalA)
		// console.log(diagonalB)
		this.circumcenter = lineA.pointOfIntersection(lineB);
		if (isNaN(this.circumcenter.x) || isNaN(this.circumcenter.y)) {
			console.error("bad circumcenter: " + this.circumcenter.x + ", " + this.circumcenter.y)
		}
		return this.circumcenter;
	}

	getCircumradius() {
		if (this.circumradius == undefined) {
			this.circumradius = dist(
				this.getCircumcenter().x, this.getCircumcenter().y,
				this.verteces[0].x, this.verteces[0].y
			);
		}
		if (isNaN(this.circumradius)) {
			console.error("bad circumradius: " + this.circumradius)
		}
		return this.circumradius;
	}

	drawCircumcircle() {
		circle(this.getCircumcenter().x, this.getCircumcenter().y, this.getCircumradius() * 2);
	}

	inCircumcircle(point) {
		if (dist(this.getCircumcenter().x, this.getCircumcenter().y, point.x, point.y) < this.getCircumradius()) {
			// print("point is in circumcircle with radius " + this.getCircumradius());
			return true;
		}
		// console.log("point is NOT in circumcircle with radius " + this.getCircumradius());
		return false;
	}

	oppositeVertex(edge) {
		for (let i = 0; i < 3; i++) {
			if (!edge.verteces.includes(this.verteces[i])) {
				return this.verteces[i];
			}
		}
	}

	containsPoint(point) { //from sebastian lague's video on this topic
		let A = this.verteces[0],
		B = this.verteces[1],
		C = this.verteces[2],
		w1 = (A.x * (C.y - A.y) + (point.y - A.y) * (C.x - A.x) - point.x * (C.y - A.y)) / 
			((B.y - A.y) * (C.x - A.x) - (B.x - A.x) * (C.y - A.y)),
		w2 = (point.y - A.y - w1 * (B.y - A.y)) /  (C.y - A.y);
		if (w1 >= 0 && w2 >= 0 && w1 + w2 <= 1) {
			return true;
		}
		return false;
	}
}

export * from "./shapeClasses.js";