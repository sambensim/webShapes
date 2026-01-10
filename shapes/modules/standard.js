export function keyInDict(dict, value) {
	for (let key in dict) {
		if (key == value) {
			return true
		}
	}
	return false;
}

export function valueInDict(dict, value) {
	for (let key in dict) {
		if (dict[key].isArray) {
			if (dict[key].includes(value)) {
				return true;
			}
		} else if (dict[key] == value) {
			return true
		}
	}
	return false;
}

export function pointBounds(pointList) {
	let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
	for (let i = 0; i < pointList.length; i++) {
		minx = min(pointList[i].x, minx);
		miny = min(pointList[i].y, miny);
		maxx = max(pointList[i].x, maxx);
		maxy = max(pointList[i].y, maxy);
	}
	return [createVector(minx, miny), createVector(maxx, maxy)];
}

// function midpoint(pointA, pointB) {
// 	return createVector(
// 		(pointA.x + pointB.x) / 2,
// 		(pointA.y + pointB.y) / 2
// 	);
// }

// function averagePoint(pointList) {
// 	let average = createVector(0, 0);
// 	pointList.forEach((point) => {
// 		average.x += point.x;
// 		average.y += point.y;
// 	});
// 	average.x /= pointList.length;
// 	average.y /= pointList.length;
// 	return average;
// }

export * from "./standard.js";