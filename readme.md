# webShapes

p5js module for dealing with 2d geometry in an object-oriented way

## What is This?

Originally created to help me learn the principles of OOP and javascript, this script has been the foundation of a number of my other p5js sketches.

Includes

- Line (infinite)
  - Methods and constructors such as lineFromPoints, rotate, pointOfIntersection
- Segment (bounded line)
  - Methods and constructors such as extend, getMidpoint, pointOfIntersection
- Polygon (closed set of segments)
  - Methods and constructors such as createRegular, convexHull, getTriangulation, getArea, containsPoint
- Triangle (subset of Polygon with exactly three segments)
  - Methods and constructors such as inCircumcircle, oppositeVertex, containsPoint
