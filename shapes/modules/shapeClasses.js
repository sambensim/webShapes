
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

	YatX(x) {
		let xDiff = x - this.point.x;
		let yChange = xDiff / this.directionVector.x * this.directionVector.y
		return this.point.y + yChange;
		// return this.point.y + this.getSlope() * (x - this.point.x);
	}

	XatY(y) {
		let yDiff = y - this.point.y;
		let xChange = yDiff / this.directionVector.y * this.directionVector.x
		return this.point.x + xChange;
		// return (y - this.point.y) / this.getSlope() + this.point.x;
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
		line(
			this.XatY(0),
			0,
			this.XatY(height),
			height
			);
	}

	pointOfIntersection(other) {
		let AC = p5.Vector.sub(this.point, other.point)
		let left = p5.Vector.cross(AC, this.directionVector);
		let right = p5.Vector.cross(other.directionVector, this.directionVector);
		let t = left.z / right.z
		return createVector(other.point.x + other.directionVector.x * t, other.point.y + other.directionVector.y * t);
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

	sameSegment(other) {
		return (this.getDirectionVector().cross(other.getDirectionVector()).mag() == 0 && this.getMidpoint().equals(other.getMidpoint()))
	}

	extend() {
		return new lineClass(this.verteces[0], this.getDirectionVector());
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
	constructor (vertexList) { //TODO - how I can rearrange points to form a non-intersecting polygon if they intersect?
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
					break;
				}
			}
			if (!added) {
				console.error("cannot make polygon from separate edges")
				return;
			}
		}
		return new polygon(parts[0].getVerteces());
	}

	shift(deltaX, deltaY) {
		for (let i = 0; i < this.verteces.length; i++) {
			this.verteces[i].x += deltaX;
			this.verteces[i].y += deltaY;
		}
		this.edges = undefined;
	}

	draw() {
		beginShape();
		for (let i = 0; i < this.verteces.length; i++) {
			vertex(this.verteces[i].x, this.verteces[i].y);
		}
		endShape(CLOSE);
	}

	 //uses the shoelace formula
	getArea() { //TODO - fix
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
			average.x += vertex.x;
			average.y += vertex.y;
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
		//TODO
	}
}

export class triangle extends polygon {
	constructor (pointA, pointB, pointC) {
		super([pointA, pointB, pointC]);
		this.circumcenter = undefined;
		this.circumradius = undefined;
	}

	//Circumcenter = intersection of lines perpendicular to edges
	getCircumcenter() {
		if (this.circumcenter != undefined) {
			return this.circumcenter;
		}
		let lineA = this.getEdges()[0].extend().rotate(PI/2),
			lineB = this.getEdges()[1].extend().rotate(PI/2);
		lineA.point = this.getEdges()[0].getMidpoint();
		lineB.point = this.getEdges()[1].getMidpoint();
		this.circumcenter = lineA.pointOfIntersection(lineB);
		return this.circumcenter;
	}

	getCircumradius() {
		if (this.circumradius == undefined) {
			this.circumradius = dist(
				this.getCircumcenter().x, this.getCircumcenter().y,
				this.verteces[0].x, this.verteces[0].y
			);
		}
		return this.circumradius;
	}

	drawCircumcircle() {
		circle(this.getCircumcenter().x, this.getCircumcenter().y, this.getCircumradius() * 2);
	}

	inCircumcircle(point) {
		return (dist(this.getCircumcenter().x, this.getCircumcenter().y, point.x, point.y) < this.getCircumradius())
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