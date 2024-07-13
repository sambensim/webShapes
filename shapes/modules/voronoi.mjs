import * as Shapes from "./modules/shapeClasses.mjs"
import * as Standard from "./modules/standard.mjs"

function createSuperTriangle(pointList) {
	bounds = pointBounds(pointList);
	let boundsCenter = midpoint(bounds[0], bounds[1]);
	let width = bounds[1].x - bounds[0].x;
	let height = bounds[1].y - bounds[0].y;
	return new triangle(
		createVector(boundsCenter.x - width, boundsCenter.y - height),
		createVector(boundsCenter.x - width, boundsCenter.y + height),
		createVector(boundsCenter.x + width * 3, boundsCenter.y)
	);
}

function drawTriangleMesh(triangleMesh) {
	triangleMesh.forEach((triangleItem) => {
		triangleItem.draw();
	});
}

function delaunayTriangulation(pointList) {
	let superTriangle = createSuperTriangle(pointList);
	let triangleMesh = [superTriangle], badTriangles = [];
	pointList.forEach((point) => {
		[badTriangles, triangleMesh] = separateBadTriangles(triangleMesh, point);
		let polygonHole = getPolygonHole(badTriangles);
		polygonHole.forEach((edge) => {
			triangleMesh.push(new triangle(edge.verteces[0], edge.verteces[1], point));
		});
	});
	//commented out below to add bounds to voronoi, how else can I do this?
	// triangleMesh = removeTriangle(triangleMesh, superTriangle);
	return triangleMesh;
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
	badTriangles.forEach((triangleItem) => {
		triangleItem.edges.forEach((edge) => {
			let duplicatIndex = polygonHole.findIndex((element) => edge.sameSegment(element));
			if (duplicatIndex == -1) {
				polygonHole.push(edge);
			} else {
				delete polygonHole[duplicatIndex];
			}
		}); 
	});
	return polygonHole;
}

function createVoronoiDiagram(pointList) {
	let polygonEdges = {}, polygonList = [];
	let triangleMesh = delaunayTriangulation(pointList);
	for (let i = 0; i < triangleMesh.length - 1; i++) {
		for (let j = i + 1; j < triangleMesh.length; j++) {
			let sharedEdge = triangleMesh[i].sharesEdge(triangleMesh[j]);
			if (sharedEdge != -1) {
				let edge = new segment(
					triangleMesh[i].circumcenter,
					triangleMesh[j].circumcenter
				)
				sharedEdge.verteces.forEach((vertex) => {
					if (keyInDict(polygonEdges, vertex)) {
						polygonEdges[vertex].push(edge)
					} else {
						polygonEdges[vertex] = [edge];
					}
				});
			}
		}
	}
	for (let center in polygonEdges) {
		let polygonItem = polygon.edgesToPolygon(polygonEdges[center]);
		if (polygonItem != undefined) {
			polygonList.push(polygonItem);
		}
	}
	return polygonList;
}

export * from "voronoi.mjs";