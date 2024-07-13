class lineClass {
	constructor(point, directionVector) {
		// this.m = m,
		this.point = point,
		// this.A = A,
		// this.B = B,
		// this.C = C
		// this.perpendicularSlope = -1/m;
		// this.directionVector = createVector(A, B);
        this.directionVector = directionVector;
	}

	static createLine(pointA, pointB) {
        let point = pointA;
        let directionVector = createVector(pointB.x - pointA.x, pointB.y - pointA.y);
        return new lineClass(point, directionVector);
		// let A = (pointB.y - pointA.y);
		// let B = -(pointB.x - pointA.x);
		// let m = A / -B;
		// let C = A * (-pointA.x + pointA.y / m); //x = point.x + point.y / m = y-intercept
		// return new lineClass(m, pointA, A, B, C);
	}

	// static createLinePointSlope(m, point) { //does this even work?
	// 	let C = m * (-point.x + point.y / m);
	// 	return new lineClass(m, point, m, 1, C);
	// }

	// static createLineGeneral(A, B, C) {
	// 	let m = B / A;
	// 	let point = createVector(0, C);
	// 	return new lineClass(m, point, A, B, C);
	// }

	// updateMatchDirection() {
	// 	this.A = this.directionVector.x;
	// 	this.B = this.directionVector.y;
	// 	this.m = this.A / -this.B;
	// }

    YAtX(x) {
        return this.directionVector.x * (x - this.point.x) / this.directionVector.y + this.point.y;
    }

    XAtY(y) {
        return this.directionVector.y * (y - this.point.y) / this.directionVector.x + this.point.x;
    }

	shift(xChange, yChange) {
		this.point.x += xChange;
		this.point.y += yChange;
		// this.C = this.A * (-this.point.x + this.point.y / this.m);
	}

	// relocate(point) {
	// 	this.point = point;
	// 	// this.C = this.A * (-point.x + point.y / this.m);
	// }

	rotate(radians) {
		let prevx = this.directionVector.x;
		this.directionVector.x = cos(radians) * this.directionVector.x - sin(radians) * this.directionVector.y;
		this.directionVector.y = sin(radians) * prevx + cos(radians) * this.directionVector.y;
		this.updateMatchDirection();
	}

	render() {
        line(
            constrain(this.XAtY(0), 0, width),
            constrain(this.YatX(0), 0, height),
            constrain(this.XAtY(height), 0, width),
            constrain(this.YatX(width), 0, height)
			);
		//y - point.y = m(x - point.x)
		//x = (y - point.y)/m + point.x
		//y = m(x - point.x) + point.y
		// if (Math.sign(this.m) == 1) {
		// 	line(
		// 		constrain(this.point.x + (0 - this.point.y) / this.m, 0, width),
		// 		constrain(this.point.y + (0 - this.point.x) * this.m, 0, height),
		// 		constrain(this.point.x + (height - this.point.y) / this.m, 0, width),
		// 		constrain(this.point.y + (width - this.point.x) * this.m, 0, height)
		// 	);
		// } else {
		// 	line(
		// 		constrain(this.point.x + (height - this.point.y) / this.m, 0, width),
		// 		constrain(this.point.y + (0 - this.point.x) * this.m, 0, height),
		// 		constrain(this.point.x + (0 - this.point.y) / this.m, 0, width),
		// 		constrain(this.point.y + (width - this.point.x) * this.m, 0, height)
		// 	);
		// }
	}

    intersects(lineB) {

    }

    pointOfIntersection(lineB) {
        let A1 = this.directionVector.x,
            B1 = this.directionVector.y,
            C1 = this.YAtX(0);
            A2 = lineB.directionVector.x,
            B2 = lineB.directionVector.y,
            C2 = lineB.YatX(0);
        ;
        return createVector(
            (B1 * C2 - B2 * C1) / (A1 * B2 - A2 * B1),
            (A2 * C1 - A1 * C2) / (A1 * B2 - A2 * B1)
        );
    }
}

class segment {
	constructor (pointA, pointB) {
		this.verteces = [pointA, pointB];
        this.directionVector = createVector(pointB.x - pointA.x, pointB.y - pointA.y);
        this.midpoint = createVector(
            (pointA.x + pointB.x) / 2,
            (pointA.y + pointB.y) / 2
        )
	}

	sameSegment (segmentB) {
		 //I'd prefer not to have this typecheck,
		 //but it seems sometimes this function is
		 //called with incorrect inputs
		if (typeof segmentB != "object") {
			return false;
		}
		if ((
			this.verteces[0].x == segmentB.verteces[0].x
			&& this.verteces[0].y == segmentB.verteces[0].y
			&& this.verteces[1].x == segmentB.verteces[1].x
			&& this.verteces[1].y == segmentB.verteces[1].y)
			||
			this.verteces[0].x == segmentB.verteces[1].x
			&& this.verteces[0].y == segmentB.verteces[1].y
			&& this.verteces[1].x == segmentB.verteces[0].x
			&& this.verteces[1].y == segmentB.verteces[0].y
		) {
			return true;
		}
		return false;
	}

    intersects(lineB) {

    }

	draw() {
		line(this.verteces[0].x, this.verteces[0].y, this.verteces[1].x, this.verteces[1].y);
	}
}

class polygon {
	constructor (vertexList) {
		this.verteces = vertexList;
		this.edges = [];
		vertexList.forEach((vertex, index) => {
			this.edges.push(new segment(
				vertex,
				vertexList[(index + 1) % vertexList.length]
			));
		});
		this.area = undefined;//this.calculateArea();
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

    shift() {

    }

    rotate() {

    }

	deconstruct() {//returns an array of triangles that combine to form this polygon
		let triangleList = [];
		for (let i = 0; i < this.verteces.length - 2; i++) {
			let triangleItem = new triangle(this.verteces[i], this.verteces[i + 1], this.verteces[i + 2]);
			for (let j = i + 2; j < this.verteces.length; j++) {
				if (triangleItem.containsPoint(this.verteces[j])) {

				}
			}
		}
	}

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

	sharesEdge(otherShape) {
		for (let i = 0; i < this.edges.length; i++) {
			if (otherShape.edges.findIndex((element) => this.edges[i].sameSegment(element)) != -1) {
				return this.edges[i];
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

class triangle extends polygon {
	constructor (pointA, pointB, pointC) {
		super([pointA, pointB, pointC]);
        this.circumcenter = undefined;
        this.circumradius = undefined;
	}

    getCircumcenter() {
        if (this.circumcenter == undefined) {
            this.circumcenter =
            lineClass.createLine(
                this.edges[0].midpoint,
                this.oppositeVertex(this.edges[0])
            ).pointOfIntersection(lineClass.createLine(
                this.edges[1].midpoint,
                this.oppositeVertex(this.edges[1])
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

export * from "shapeClasses.mjs";