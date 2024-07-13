export class lineClass {
	constructor(point, directionVector) {
		this.type = "line";
		this.point = point,
		this.directionVector = directionVector;
	}

	YatX(x) {
		return this.directionVector.x * (x - this.point.x) / this.directionVector.y + this.point.y;
	}

	XatY(y) {
		return this.directionVector.y * (y - this.point.y) / this.directionVector.x + this.point.x;
	}

	shift(xChange, yChange) {
		this.point.x += xChange;
		this.point.y += yChange;
	}

	rotate(radians) {
		let prevx = this.directionVector.x;
		this.directionVector.x = cos(radians) * this.directionVector.x - sin(radians) * this.directionVector.y;
		this.directionVector.y = sin(radians) * prevx + cos(radians) * this.directionVector.y;
	}

	draw() {
		line(
			constrain(this.XatY(0), 0, width),
			constrain(this.YatX(0), 0, height),
			constrain(this.XatY(height), 0, width),
			constrain(this.YatX(width), 0, height)
			);
	}

	pointOfIntersection(other) {
		let A1 = this.directionVector.x,
			B1 = this.directionVector.y,
			C1 = this.YAtX(0);
			A2 = other.directionVector.x,
			B2 = other.directionVector.y,
			C2 = other.YatX(0),
			divisor = (A1 * B2 - A2 * B1),
			intersectionPoint = createVector(
				(B1 * C2 - B2 * C1) / divisor,
				(A2 * C1 - A1 * C2) / divisor
			);
		if (this.YatX(intersectionPoint.x) == other.YatX(intersectionPoint.x)) {
			return intersectionPoint
		}
		return false;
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
			let deltaX = pointB.x - pointA.x,
			deltaY = pointB.y - pointA.y,
			divisor = max(deltaX, deltaY);
			this.directionVector = createVector(deltaX / divisor, deltaY / divisor);
		}
		return this.directionVector;
	}

	getMidpoint() {
		if (this.midpoint == undefined) {
			this.midpoint = createVector(
				(pointA.x + pointB.x) / 2,
				(pointA.y + pointB.y) / 2
			)
		}
		return this.midpoint;
	}

	getLength() {
		if (this.length == undefined) {
			this.length = dist(pointA, pointB);
		}
		return this.length;
	}

	sameSegment(other) {
		if (this.getDirectionVector() == other.getDirectionVector() && this.getMidpoint() == other.getMidpoint()) {
			return true;
		}
		return false;
	}

	extend() {
		let point = this.verteces[0];
		let directionVector = createVector(this.verteces[1].x - point.x, this.verteces[1].y - point.y);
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
			vertexList.forEach((vertex, index) => {
				this.edges.push(new segment(
					vertex,
					vertexList[(index + 1) % vertexList.length]
				));
			});
		}
		return this.edges;
	}

	static edgesToPolygon(edgeList) {
		let verteces = [];
		verteces.push(edgeList[0].verteces[0]);
		for (let i = 0; i < edgeList.length; i++) {
			edgeList.forEach((edge) => {
				for (let i = 0; i < 2; i++) {
					if (edge.verteces[i] == verteces[verteces.length - 1] && !verteces.includes(edge.verteces[(i + 1) % 2])) {
						verteces.push(edge.verteces[(i + 1) % 2]);
						break;
					}
				}
			});
		}
		if (!verteces.length < edgeList.length && !edgeList.length < 3) {
			return new polygon(verteces);
		}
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

	sharesEdge(otherShape) {
		let myEdges = this.getEdges();
		for (let i = 0; i < myEdges.length; i++) {
			if (otherShape.edges.findIndex((element) => myEdges[i].sameSegment(element)) != -1) {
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

	getCircumcenter() {
		let myEdges = this.getEdges();
		if (this.circumcenter == undefined) {
			this.circumcenter =
			lineClass.createLine(
				myEdges[0].midpoint,
				this.oppositeVertex(myEdges[0])
			).pointOfIntersection(lineClass.createLine(
				myEdges[1].midpoint,
				this.oppositeVertex(myEdges[1])
				)
			);
		}
		return this.circumcenter;
	}

	getCircumradius() {
		if (this.circumradius == undefined) {
			this.circumradius = dist(
				this.circumcenter.x, this.circumcenter.y,
				this.verteces[0].x, this.verteces[0].y
			);
		}
		return this.circumradius;
	}

	drawCircumcircle() {
		circle(this.getCircumcenter().x, this.getCircumcenter().y, this.getCircumradius() * 2);
	}

	inCircumcircle(point) {
		if (dist(this.getCircumcenter().x, this.getCircumcenter().y, point.x, point.y) < this.getCircumradius()) {
			return true;
		}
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