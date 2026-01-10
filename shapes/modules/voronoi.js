import * as Shapes from "./shapeClasses.js"
import * as Standard from "./standard.js"

function createSuperTriangle(pointList) {
	let bounds = pointBounds(pointList);
	let boundsCenter = midpoint(bounds[0], bounds[1]);
	let width = bounds[1].x - bounds[0].x;
	let height = bounds[1].y - bounds[0].y;
	return new Shapes.triangle(
		createVector(boundsCenter.x - width, boundsCenter.y - height),
		createVector(boundsCenter.x - width, boundsCenter.y + height),
		createVector(boundsCenter.x + width * 3, boundsCenter.y)
	);
}

function midpoint(pointA, pointB) {
	return createVector(
		(pointA.x + pointB.x) / 2,
		(pointA.y + pointB.y) / 2
	);
}

function pointBounds(pointList) {
	let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
	for (let i = 0; i < pointList.length; i++) {
		minx = min(pointList[i].x, minx);
		miny = min(pointList[i].y, miny);
		maxx = max(pointList[i].x, maxx);
		maxy = max(pointList[i].y, maxy);
	}
	return [createVector(minx, miny), createVector(maxx, maxy)];
}

function drawTriangleMesh(triangleMesh) {
	triangleMesh.forEach((triangleItem) => {
		triangleItem.draw();
	});
}

// Bowyer–Watson Delauney Triangulation 
// Starting with a triangle containing all points, add points one by one. Separate every triangle who's circumcircle contains the new point and remove them. Then, for each edge not shared by two of the removed triangles add a new triangle made of that edge and the new point.
export function delaunayTriangulation(pointList) {
	let superTriangle = createSuperTriangle(pointList);
	// superTriangle.draw()
	let triangleMesh = [superTriangle], badTriangles = [];
	pointList.forEach((point) => {
		[badTriangles, triangleMesh] = separateBadTriangles(triangleMesh, point);
		let polygonHole = getPolygonHole(badTriangles); //The polygon hole is the polygon formed by the unshared edges of the removed triangles
		polygonHole.forEach((edge) => {
			triangleMesh.push(new Shapes.triangle(edge.verteces[0], edge.verteces[1], point));
		});
	});
	//commented out below to add bounds to voronoi, how else can I do this?
	// triangleMesh = removeTriangle(triangleMesh, superTriangle);
	return triangleMesh
}

function removeTriangle(triangleMesh, triangleToRemove) {
	for (let i = 0; i < triangleMesh.length; i++) {
			if (triangleMesh[i].sharesVertex(triangleToRemove)) {
				triangleMesh.splice(i, 1);
				i--;
			}
	}
	return triangleMesh;
}

function separateBadTriangles(triangleMesh, point) {
	let badTriangles = [], goodTriangles = [];
	triangleMesh.forEach((triangleItem) => {
		if (triangleItem.inCircumcircle(point)) {
			badTriangles.push(triangleItem);
		} else {
			goodTriangles.push(triangleItem);
		}
	});
	return [badTriangles, goodTriangles];
}

function getPolygonHole(badTriangles) {
	let polygonHole = [];
	let to_remove = [];
	badTriangles.forEach((triangleItem) => {
		triangleItem.edges.forEach((edge) => {
			let duplicateIndex = polygonHole.findIndex((element) => edge.sameSegment(element));
			if (duplicateIndex == -1) {
				polygonHole.push(edge);
			}
			 else {
				to_remove.push(duplicateIndex);
			}
		}); 
	});
	to_remove.reverse().forEach((i) => {
		polygonHole.splice(i, 1)
	});
	return polygonHole;
}

export function createVoronoiDiagram(pointList) {
	let polygonEdges = {}, polygonList = [];
	let triangleMesh = delaunayTriangulation(pointList);
	let superTriangle = createSuperTriangle(pointList);
	// superTriangle.draw()
	// print("got " + triangleMesh.length + " triagles");
	// print(triangleMesh)
	for (let i = 0; i < triangleMesh.length - 1; i++) {
		for (let j = i + 1; j < triangleMesh.length; j++) {
			// print("triangle " + i + ", " + j + ":")
			// print(triangleMesh[j])
			let sharedEdge = triangleMesh[i].getSharedEdge(triangleMesh[j]);
			// print(sharedEdge) //TODO - AHHHHHHH ALWAYS -1?!
			if (sharedEdge != -1) {
				let edge = new Shapes.segment(
					triangleMesh[i].getCircumcenter(),
					triangleMesh[j].getCircumcenter()
				)
				sharedEdge.verteces.forEach((vertex) => {
					// if (superTriangle.getEdges()[0] != vertex && superTriangle.getEdges()[1] != vertex && superTriangle.getEdges()[2] != vertex) {

					// }
					//TODO - skip vertex if a part of superTriangle...?
					// print(Standard.keyInDict(polygonEdges, vertex))
					if (Standard.keyInDict(polygonEdges, vertex)) {
						polygonEdges[vertex].push(edge)
					} else {
						polygonEdges[vertex] = [edge];
					}
				});
			}
		}
	}
	print(polygonEdges)
	for (let center in polygonEdges) {
		if (superTriangle.verteces[0] != center && superTriangle.verteces[1] != center && superTriangle.verteces[2] != center) {
			// let polygonItem = Shapes.polygon.edgesToPolygon(polygonEdges[center]);
			let polygonItem = polygonEdges[center]
			if (polygonItem != undefined) {
				polygonList.push(polygonItem);
			}
		}
	}
	print(polygonList)
	return polygonList;
}