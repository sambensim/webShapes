
export class Line {
	constructor(point, directionVector) {
		this.type = "line";
		this.point = point;
		this.directionVector = directionVector.normalize();
		this.slope = undefined;
	}

	static lineFromPoints(vertexA, vertexB) {
		return new segment(vertexA, vertexB).extend()
	}

	getDirectionVector() {
		return this.directionVector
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

	getPoint() {
		return this.point;
	}

	shift(xChange, yChange) {
		this.point.x += xChange;
		this.point.y += yChange;
	}

	rotate(radians) {
		let prevx = this.directionVector.x;
		return new Line(this.point, createVector(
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

export class Segment {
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
		if (x < this.getXLow() || x > this.getXHigh()) {
			return NaN;
		}
		return this.getDirectionVector().x * (x - this.getMidpoint().x) / this.getDirectionVector().y + this.getMidpoint().y;
	}

	XatY(y) {
		if (y < this.getYLow() || y > this.getYHigh()) {
			return NaN;
		}
		return this.directionVector.y * (y - this.point.y) / this.directionVector.x + this.point.x;
	}

	getPoint() {
		return this.getMidpoint()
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
		return new Line(this.verteces[0], this.getDirectionVector());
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

	pointOfIntersection(other) { //TODO - test
		let AC = p5.Vector.sub(this.getMidpoint(), other.getPoint())
		let left = p5.Vector.cross(AC, this.getDirectionVector());
		let right = p5.Vector.cross(other.getDirectionVector(), this.getDirectionVector());
		let t = left.z / right.z
		let out = createVector(other.getPoint().x + other.getDirectionVector().x * t, other.getPoint().y + other.getDirectionVector().y * t);
		if (isNaN(this.YatX(out.x)) || isNaN(other.YatX(out.x))) {
			return NaN
		}
		return out
	}

}

export class Polygon {
	constructor (vertexList) { //TODO - how I can rearrange points to form a non-intersecting polygon if they intersect?
		this.type = "polygon";
		this.verteces = vertexList;
		this.edges = undefined;
		this.area = undefined;
		this.center = undefined;
		this.triangulation = undefined;
	}

	static createRegular(sides, sideLength = 1) {
		if (sides <= 2 || sideLength <= 0) {
			return null
		}
		let pos = createVector(0, 0)
		let movement = createVector(sideLength, 0)
		let verteces = []
		let angle = (sides - 1) * 2 * PI
		while (verteces.length < sides) {
			verteces.push(pos.copy())
			pos.add(movement)
			movement.rotate((angle / sides))
		}
		return new Polygon(verteces)
	}

	static convexHull(verteces) {
		if (verteces.length < 3) {
			return null;
		}
		let pointIndex = 0;
		for (let i = 1; i < verteces.length; i++) {
			if (verteces[i].x < verteces[pointIndex].x
				|| (verteces[i].x == verteces[pointIndex].x && verteces[i].y < verteces[pointIndex].y)
				) {
				pointIndex = i;
			}
		}
		let lastPoint = verteces[pointIndex];
		let startIndex = pointIndex;
		let hullVerteces = [lastPoint];
		let bestIndex = -1;
		let attempts = 0;
		do {
			let minAngle = 100;
			bestIndex = -1;
			let lastDirection = createVector(-1, 0); //special case for first step
			if (hullVerteces.length > 1) {
				lastDirection = p5.Vector.sub(lastPoint, hullVerteces[hullVerteces.length - 2]);
			}
			for (let i = 0; i < verteces.length; i++) {
				let candidate = verteces[i];
				let candidateDirection = p5.Vector.sub(candidate, lastPoint);
				let angle = atan2(p5.Vector.cross(candidateDirection, lastDirection).z, p5.Vector.dot(candidateDirection, lastDirection))
				if (angle > 0 && angle < minAngle) {
					minAngle = angle;
					bestIndex = i;
				}
			}
			if (bestIndex == -1) {
				console.error("i made a mistake")
				return null;
			}
			lastPoint = verteces[bestIndex];
			// print(bestIndex + " / " + verteces.length);
			hullVerteces.push(lastPoint);
			attempts += 1;
			if (attempts > 200) {
				console.error("i give up")
				return null;
			}
		} while (bestIndex != startIndex);
		return new Polygon(hullVerteces);
	}

	static edgesToPolygon(edgeList) { //TODO - test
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

	getTriangulation() { //ear clipping method
		if (this.triangulation == undefined) {
			let vertecesLeft = [...this.verteces];
			this.triangulation = [];
			//There are always ≥2 ears so I can start at 1
			let vertexIndex = 1;
			while (vertecesLeft.length > 3) {
				let angle = 10;
				while (angle >= PI) {	
					let v1 = p5.Vector.sub(vertecesLeft[vertexIndex], (vertecesLeft[vertexIndex - 1]));
					let v2 = p5.Vector.sub(vertecesLeft[vertexIndex], (vertecesLeft[vertexIndex + 1]));
					angle = p5.Vector.dot(v1, v2) / (v1.mag() * v2.mag());
					vertexIndex += 1;
				}
				let points = [vertecesLeft[vertexIndex - 1], vertecesLeft[vertexIndex], vertecesLeft[(vertexIndex + 1) % vertecesLeft.length]]
				let t = new Triangle(...points);
				let good = true;
				for (let i = 0; i < vertecesLeft.length; i++) {
					let vertex = vertecesLeft[i];
					if (vertex === points[0] || vertex === points[1] || vertex === points[2]) {
						continue;
					} else if (t.containsPoint(vertex)) {
						good = false;
						break;
					}
				}
				if (good) {
					this.triangulation.push(t);
					vertecesLeft.splice(vertexIndex, 1);
					vertexIndex = 1;
				}
			}
			this.triangulation.push(new Triangle(...vertecesLeft));
		}
		return this.triangulation
	}

	getEdges() {
		if (this.edges == undefined) {
			this.edges = [];
			this.verteces.forEach((vertex, index) => {
				this.edges.push(new Segment(
					vertex,
					this.verteces[(index + 1) % this.verteces.length]
				));
			});
		}
		return this.edges;
	}

	shift(deltaX, deltaY) {
		for (let i = 0; i < this.verteces.length; i++) {
			this.verteces[i].x += deltaX;
			this.verteces[i].y += deltaY;
		}
		this.edges = undefined;
		this.triangulation = undefined;
	}

	draw() {
		beginShape();
		for (let i = 0; i < this.verteces.length; i++) {
			vertex(this.verteces[i].x, this.verteces[i].y);
		}
		endShape(CLOSE);
	}

	getArea() {
		if (this.area == undefined) {
			this.area = 0;
			this.getTriangulation().forEach((t) => {
				this.area += t.getArea();
			});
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

	containsPoint(point) {
		let out = false;
		this.getTriangulation().forEach((t) => {
			if (t.containsPoint(point)) {
				out = true;
			}
		});
		return out;
	}
}

export class Triangle extends Polygon {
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