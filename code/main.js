import kaboom from "kaboom"

// initialize context
kaboom();

// load assets
loadSprite("bean", "sprites/bean.png");

const map = [
    "####",
    "#  #########",
    "#   #  # $ #",
    "#  b   # D #",
    "# o        #",
    "##     ^ ###",
    "  #######  "
];

add([
    z(-2),
    rect(width(), height()),
    color(BLACK)
]);

function laser() {
    return {
        draw() {
            drawTriangle({
                p1: vec2(-16, -16),
                p2: vec2(16, 0),
                p3: vec2(-16, 16),
                pos: vec2(0, 0),
                color: this.color,
            });
            if (this.showRing) {
                drawCircle({
                    pos: vec2(0, 0),
                    radius: 28,
                    outline: {
                        color: RED,
                        width: 4,
                    },
                    fill: false
                });
            }
            pushTransform();
            pushRotate(-this.angle);
            let origin = this.pos.scale(1 / 64);
            let direction = Vec2.fromAngle(this.angle);
            let hitPos = vec2(0, 0), hitNormal = vec2(0, 0);
            const MAX_TRACE_DEPTH = 3;
            let traceDepth = 0;
            while (traceDepth < MAX_TRACE_DEPTH) {
                const hit = rayCast(origin, direction);
                if (!hit) break;
                if (hit.object.is("sensor")) {
                    hit.object.color = RED;
                }
                const pos = hit.point.scale(64).sub(this.pos);
                drawLine({
                    p1: origin.scale(64).sub(this.pos),
                    p2: pos,
                    width: 4,
                    color: this.color,
                });
                // Offset the point slightly, otherwise it might be too close to the surface
                origin = hit.point.add(hit.normal.scale(0.001));
                // Reflect vector
                direction = direction.reflect(hit.normal);
                traceDepth++;
            }
            popTransform();
        },
        update() {

        },
        showRing: false
    };
}

function tile(level, p) {

    return {

        id: "tile",
        tilePos: p.clone(),

        setTilePos(...args) {
            const p = vec2(...args)
            this.tilePos = p.clone()
            this.pos = vec2(
                this.tilePos.x * level.tileWidth(),
                this.tilePos.y * level.tileHeight(),
            )
        },

        moveLeft() {
            this.setTilePos(this.tilePos.add(vec2(-1, 0)))
        },

        moveRight() {
            this.setTilePos(this.tilePos.add(vec2(1, 0)))
        },

        moveUp() {
            this.setTilePos(this.tilePos.add(vec2(0, -1)))
        },

        moveDown() {
            this.setTilePos(this.tilePos.add(vec2(0, 1)))
        },

    }

}

function obstacle() {
    return {
        id: "obstacle",
        require: ["tile"],
        isObstacle: true,
    }
}

function addLevel(map, opt) {

    if (!opt.tileWidth || !opt.tileHeight) {
        throw new Error("Must provide tileWidth and tileHeight.")
    }

    const level = add([
        pos(opt.pos ?? vec2(0)),
    ])

    const numColumns = map.length
    let numRows = 0
    const spatialMap = [];

    const levelComp = {

        id: "level",

        tileWidth() {
            return opt.tileWidth
        },

        tileHeight() {
            return opt.tileHeight
        },

        getPos(...args) {
            const p = vec2(...args)
            return vec2(
                p.x * opt.tileWidth,
                p.y * opt.tileHeight,
            )
        },

        spawn(key, ...args) {

            const p = vec2(...args)

            const comps = (() => {
                if (opt.tiles[key]) {
                    if (typeof opt.tiles[key] !== "function") {
                        throw new Error("Level symbol def must be a function returning a component list")
                    }
                    return opt.tiles[key](p)
                } else if (opt.wildcardTile) {
                    return opt.wildcardTile(key, p)
                }
            })()

            if (!comps) {
                return
            }

            const posComp = vec2(
                p.x * opt.tileWidth,
                p.y * opt.tileHeight,
            )

            for (const comp of comps) {
                if (comp.id === "pos") {
                    posComp.x += comp.pos.x
                    posComp.y += comp.pos.y
                    break
                }
            }

            comps.push(pos(posComp))
            comps.push(tile(this, p))

            return level.add(comps)
        },

        numRows() {
            return numRows
        },

        numColumns() {
            return numColumns
        },

        levelWidth() {
            return numRows * opt.tileWidth
        },

        levelHeight() {
            return numColumns * opt.tileHeight
        },

        update() {
            for (child of this.children) {
                const tilePosX = Math.floor(child.pos.x / opt.tileWidth);
                const tilePosY = Math.floor(child.pos.y / opt.tileHeight);
                if (child.tilePos.x != tilePosX || child.tilePos.y != tilePosY) {
                    const oldIndex = child.tilePosX + child.tilePosY * numRows;
                    child.tilePos.x = tilePosX;
                    child.tilePos.y = tilePosY;
                    const newIndex = child.tilePosX + child.tilePosY * numRows;
                    if (spatialMap[oldIndex]) {
                        const index = spatialMap[oldIndex].indexOf(child);
                        if (index >= 0) {
                            spatialMap[oldIndex].splice(index, -1);
                        }
                    }
                    if (spatialMap[newIndex]) {
                        spatialMap[newIndex].push(child);
                    }
                    else {
                        spatialMap[newIndex] = [child];
                    }
                }
            }
            index = child.tilePos.x + child.tilePos.y * numRows;
        },

        createSpatialMap() {
            spatialMap.length = 0;

            for (child of this.children) {
                index = child.tilePos.x + child.tilePos.y * numRows;
                if (spatialMap[index]) {
                    spatialMap[index].push(child);
                }
                else {
                    spatialMap[index] = [child];
                }
            }
        },

        getAt(tilePos) {
            index = tilePos.x + tilePos.y * numRows;
            return spatialMap[index] || [];
        }
    }

    level.use(levelComp)

    map.forEach((row, i) => {

        const keys = row.split("")

        numRows = Math.max(keys.length, numRows)

        keys.forEach((key, j) => {
            level.spawn(key, vec2(j, i))
        })
    })

    level.createSpatialMap();

    return level
}

function area2(areaOptions) {
    return {
        id: "area2",
        area: areaOptions
    }
}

const level = addLevel(map, {
    tileWidth: 64,
    tileHeight: 64,
    pos: vec2(0, 0),
    tiles: {
        "#": () => [
            rect(64, 64),
            body({ isStatic: true }),
            area(),
            "wall",
            //opacity(0.5),
        ],
        "o": () => [
            sprite("bean"),
            body(),
            area(),
            "bean",
        ],
        "^": () => [
            pos(32, 32),
            rotate(0),
            anchor("center"),
            rect(64, 64),
            area(),
            laser(0),
            color(RED),
            opacity(0.0),
            "laser",
        ],
        "$": () => [
            pos(32, 32),
            circle(16),
            area2({
                shape: "circle",
                offset: vec2(),
                halfWidth: 16
            }),
            color(WHITE),
            //opacity(0.5),
            "sensor"
        ],
        "D": () => [
            pos(32, 32),
            rect(32, 32),
            anchor("center"),
            //rotate(45),
            area2({
                shape: "rect",
                offset: vec2(),
                halfWidth: 16,
                halfHeight: 16
            }),
            color(WHITE),
            //opacity(0.5),
            "sensor"
        ]
    }
});

level.get("laser").forEach(laser => {
    laser.onHover(() => {
        laser.showRing = true;
    });
    laser.onHoverEnd(() => {
        laser.showRing = false;
    });
    laser.onClick(() => {
        level.get("selected").forEach(s => s.unuse("selected"));
        laser.use("selected");
        laser.startVec = mousePos().sub(laser.pos);
        laser.startAngle = laser.angle;
    });
})

onMouseMove(pos => {
    level.get("selected").forEach(laser => {
        currentVec = mousePos().sub(laser.pos);
        const cos = laser.startVec.dot(currentVec);
        const sin = laser.startVec.cross(currentVec);
        const diffAngle = Math.atan2(sin, cos);
        laser.angle = laser.startAngle + rad2deg(diffAngle);
    });
});

onMouseRelease(pos => {
    level.get("selected").forEach(s => s.unuse("selected"));
});

Vec2.prototype.cross = function(other) {
    return this.x * other.y - this.y * other.x;
}

Vec2.prototype.normalize = function() {
    return this.scale(1 / this.len());
}

Vec2.prototype.floor = function() {
    return vec2(Math.floor(this.x), Math.floor(this.y));
}

Vec2.prototype.toAngle = function() {
    return Math.atan2(this.y, this.x);
}

Vec2.prototype.reflect = function(normal) {
    return this.sub(normal.scale(2 * this.dot(normal)));
}

function rayCastCircle(center, radius, origin, direction) {
    const a = direction.dot(direction);
    const centerToOrigin = origin.sub(center);
    const b = 2 * direction.dot(centerToOrigin);
    const c = centerToOrigin.dot(centerToOrigin) - radius * radius;
    const det = b * b - 4 * a * c;

    let t = Number.POSITIVE_INFINITY;

    if ((a <= Number.EPSILON) || (det < 0)) {
        return null;
    }
    else if (det == 0) {
        let t1 = -b / (2 * a);
        if (t1 >= 0) {
            t = t1;
        }
    }
    else {
        let t1 = (-b + Math.sqrt(det)) / (2 * a);
        let t2 = (-b - Math.sqrt(det)) / (2 * a);
        if (t1 >= 0) {
            t = Math.min(t, t1);
        }
        if (t2 >= 0) {
            t = Math.min(t, t2);
        }
    }

    if (t === Number.POSITIVE_INFINITY) {
        return null;
    }

    const point = origin.add(direction.scale(t));
    return {
        point,
        normal: point.sub(center).unit(),
        distance: t * direction.len()
    };
}

function rayCastEdge(origin, direction, a, b) {
    const r = direction;
    const s = b.sub(a);

    const det = r.cross(s);

    if (det === 0) {
        // Co-linear
        return null;
    }

    const dir = a.sub(origin);

    const t1 = dir.cross(s) / det;
    if (0 > t1) {
        // Behind ray
        return null;
    }

    const t2 = dir.cross(r) / det;
    if (0 > t2 || t2 > 1) {
        // Outside edge
        return null;
    }

    return t1;
}

function rayCastPolygon(points, origin, direction) {
    let minT = Number.POSITIVE_INFINITY;
    let index = null;
    for (let i = 0; i < points.length - 1; i++) {
        const t = rayCastEdge(origin, direction, points[i], points[i + 1]);
        if (t !== null && t < minT) {
            index = i;
            minT = t;
        }
    }
    const t = rayCastEdge(origin, direction, points[points.length - 1], points[0]);
    if (t !== null && t < minT) {
        index = points.length - 1;
        minT = t;
    }

    if (minT < Number.POSITIVE_INFINITY) {
        const point = origin.add(direction.scale(minT));
        return {
            point,
            normal: points[(index + 1) % points.length].sub(points[index]).normal().unit(),
            distance: minT * direction.len()
        };
    }
    else {
        return null;
    }
}

function rayCastRect(center, halfWidth, halfHeight, origin, direction) {
    return rayCastPolygon([
        center.add(-halfWidth, -halfHeight),
        center.add(halfWidth, -halfHeight),
        center.add(halfWidth, halfHeight),
        center.add(-halfWidth, halfHeight)
    ], origin, direction);
}

function rayCastObjectArea(object, area, origin, direction) {
    let hit;
    switch (area.shape) {
        case "circle":
            hit = rayCastCircle(object.pos.add(area.offset).scale(1 / 64), area.halfWidth / 64, origin, direction);
            break;
        case "rect":
            hit = rayCastRect(object.pos.add(area.offset).scale(1 / 64), area.halfWidth / 64, area.halfHeight / 64, origin, direction);
            break;
        default:
            return null;
    }
    if (hit) {
        hit.object = object;
    }
    return hit;
}

function rayCast(origin, direction, maxDistance = 64) {
    const pos = origin;
    const dir = direction.normalize();
    let t = 0;
    let gridPos = origin.floor();
    const step = vec2(dir.x > 0 ? 1 : -1, dir.y > 0 ? 1 : -1);
    const tDelta = vec2(Math.abs(1 / dir.x), Math.abs(1 / dir.y));
    let dist = vec2((step.x > 0) ? (gridPos.x + 1 - origin.x) : (origin.x - gridPos.x),
        (step.y > 0) ? (gridPos.y + 1 - origin.y) : (origin.y - gridPos.y));
    let tMax = vec2((tDelta.x < Infinity) ? tDelta.x * dist.x : Infinity,
        (tDelta.y < Infinity) ? tDelta.y * dist.y : Infinity);
    let steppedIndex = -1;
    while (t <= maxDistance) {
        const solidTile = map[gridPos.y][gridPos.x] == "#";
        if (solidTile) {
            return {
                point: pos.add(dir.scale(t)),
                normal: vec2(steppedIndex === 0 ? -step.x : 0,
                    steppedIndex === 1 ? -step.y : 0),
                distance: dir.len() * t,
                object: level,
                gridPos
            }
        }
        else {
            const objects = level.getAt(gridPos);
            // Raycast all objects and only keep valid collisions
            const collisions = objects.map(object => {
                if (object.area) {
                    return rayCastObjectArea(object, object.area, origin, direction);
                }
            }).filter(collision => collision != null);
            if (collisions.length) {
                // Look for the closest collision
                const closest = collisions.reduce((closest, collision) => closest.distance < collision.distance ? closest : collision, collisions[0]);
                closest.gridPos = gridPos;
                return closest;
            }
        }
        if (tMax.x < tMax.y) {
            gridPos.x += step.x;
            t = tMax.x;
            tMax.x += tDelta.x;
            steppedIndex = 0;
        } else {
            gridPos.y += step.y;
            t = tMax.y;
            tMax.y += tDelta.y;
            steppedIndex = 1;
        }
    }

    return null;
}

let bean = level.get("bean")[0];

console.log(bean.pos);
console.log(bean.pos.scale(1 / 64).add(0.5, 0.5))
{
    const hitPos = vec2();
    const hitNormal = vec2();
    const res = rayCast(bean.pos.sub(100, 100).scale(1 / 64).add(0.5, 0.5), vec2(1, 0), hitPos, hitNormal);
    console.log(res, hitPos, hitNormal);
}
{
    const hitPos = vec2();
    const hitNormal = vec2();
    const res = rayCast(bean.pos.sub(100, 100).scale(1 / 64).add(0.5, 0.5), vec2(0, 1), hitPos, hitNormal);
    console.log(res, hitPos, hitNormal);
}
{
    const hitPos = vec2();
    const hitNormal = vec2();
    const res = rayCast(bean.pos.sub(100, 100).scale(1 / 64).add(0.5, 0.5), vec2(-1, 0), hitPos, hitNormal);
    console.log(res, hitPos, hitNormal);
}
{
    const hitPos = vec2();
    const hitNormal = vec2();
    const res = rayCast(bean.pos.sub(100, 100).scale(1 / 64).add(0.5, 0.5), vec2(0, -1), hitPos, hitNormal);
    console.log(res, hitPos, hitNormal);
}

function circleCircleIntersection(c1, r1, c2, r2) {
    const v = c2.sub(c1);
    const d = v.len();
    const a = Math.sqrt(r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const h = Math.sqrt(r1 * r1 - a * a);
    const p = c1.add(v.scale(a / d));
    return [p.add(-v.y * h / d, v.x * h / d), p.add(v.y * h / d, -v.x * h / d)];
}

add([
    z(-1),
    {
        draw() {
            const angles = [];
            const origin = bean.pos.scale(1 / 64).add(0.5, 0.5);

            function pushTile(w, h) {
                pushAngle(w, h);
                pushAngle(w + 1, h);
                pushAngle(w + 1, h + 1);
                pushAngle(w, h + 1);
            }

            function pushAngle(w, h) {
                const angle = vec2(w, h).sub(origin).toAngle();
                angles.push(angle - 0.001);
                angles.push(angle);
                angles.push(angle + 0.001);
            }

            for (let h = 0; h < map.length; h++) {
                for (let w = 0; w < map[h].length; w++) {
                    if (map[h][w] == "#") {
                        pushTile(w, h);
                    }
                    else {
                        const objects = level.getAt(vec2(w, h));
                        objects.forEach(object => {
                            if (object.area) {
                                const area = object.area;
                                switch (area.shape) {
                                    case "circle":
                                        {
                                            const c1 = object.pos.add(area.offset).scale(1 / 64);
                                            const r1 = area.halfWidth / 64;
                                            //const ray = c1.sub(origin).normal().unit();
                                            //const p1 = c1.sub(ray.scale(area.halfWidth / 64));
                                            //const p2 = c1.add(ray.scale(area.halfWidth / 64));
                                            const c2 = origin;
                                            const d = c2.sub(c1).len();
                                            const r2 = Math.sqrt(d * d - r1 * r1);
                                            const [p1, p2] = circleCircleIntersection(c1, r1, c2, r2);
                                            pushAngle(p1.x, p1.y);
                                            pushAngle(p2.x, p2.y);
                                            /*drawLine({
                                                p1: p1.scale(64),
                                                p2: p2.scale(64),
                                                color: WHITE,
                                            })
                                            drawCircle({
                                                pos: c1.scale(64),
                                                radius: r1 * 64,
                                                outline: {
                                                    color: CYAN,
                                                    width: 1,
                                                },
                                                fill: false
                                            });
                                            drawCircle({
                                                pos: c2.scale(64),
                                                radius: r2 * 64,
                                                outline: {
                                                    color: CYAN,
                                                    width: 1,
                                                },
                                                fill: false
                                            });*/
                                        }
                                    case "rect":
                                        {
                                            const p = object.pos.add(area.offset).scale(1 / 64);
                                            const hw = area.halfWidth / 64;
                                            const hh = area.halfHeight / 64;
                                            pushAngle(p.x - hw, p.y - hh);
                                            pushAngle(p.x + hw, p.y - hh);
                                            pushAngle(p.x + hw, p.y + hh);
                                            pushAngle(p.x - hw, p.y + hh);
                                            break;
                                        }
                                }
                            }
                        });
                    }
                }
            }

            // Make sure angles are sorted correctly, use angles from 0 to 2PI, not -PI/2 to PI/2
            const uniqueAngles = [...new Set(angles.map(angle => angle < 0 ? 2 * Math.PI + angle : angle))].sort();

            // Since it is a concave polygon, make sure we start with the center
            const pts = [bean.pos.add(32, 32)];
            uniqueAngles.forEach(angle => {
                const hit = rayCast(origin, Vec2.fromAngle(rad2deg(angle)));
                if (hit) {
                    pts.push(hit.point.scale(64));
                }
            });
            // Add last point to close
            pts.push(pts[1]);

            drawPolygon({
                pts: pts,
                pos: vec2(0, 0),
                color: YELLOW,
                opacity: 0.5
            });

            /*for (let i = 1; i < pts.length; i++) {
                drawLine({
                    p1: pts[0],
                    p2: pts[i],
                    color: WHITE,
                })
            }*/

            /*for (let i = 1; i < pts.length - 1; i++) {
                drawTriangle({
                    p1: pts[0],
                    p2: pts[i],
                    p3: pts[i+1],
                    pos: vec2(100, 100),
                    color: YELLOW,
                    opacity: 0.5
                });
            }*/
        }
    }
]);

const SPEED = 320;

const dirs = {
    "left": LEFT,
    "right": RIGHT,
    "up": UP,
    "down": DOWN,
}

for (const dir in dirs) {
    onKeyDown(dir, () => {
        bean.move(dirs[dir].scale(SPEED))
    })
}