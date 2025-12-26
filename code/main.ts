import kaboom, { EventController, GameObj, PosComp } from "kaboom"
import { BinaryHeap } from "./binary_heap"

// initialize context
kaboom();

// load assets
loadSprite("bean", "sprites/bean.png");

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

        getLevel() {
            return level;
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

/**
 * If a tile or object is an obstacle, it does not play along with the
 * path finding. It is as if the tile doesn't exist
 */
function obstacle(isObstacle: boolean = true) {
    let _isObstacle = isObstacle
    return {
        id: "obstacle",
        require: ["tile"],
        set isObstacle(isObstacle: boolean) {
            console.log("changed obstacle")
            if (_isObstacle !== isObstacle) {
                _isObstacle = isObstacle;
                this.getLevel().invalidateNavigationMap();
            }
        },
        get isObstacle() {
            console.log("got obstacle")
            return _isObstacle;
        }
    }
}

/**
 * If a tile or object is a graphnode, it can specify to which tiles can
 * be transitioned
 */
enum EdgeMask {
    None = 0,
    Left = 1,
    Top = 2,
    LeftTop = 3,
    Right = 4,
    Horizontal = 5,
    RightTop = 6,
    HorizontalTop = 7,
    Bottom = 8,
    LeftBottom = 9,
    Vertical = 10,
    LeftVertical = 11,
    RightBottom = 12,
    HorizontalBottom = 13,
    RightVertical = 14,
    All = 15,
};

function edges(mask: EdgeMask | string[] = EdgeMask.All) {
    const lookup = {
        "left": EdgeMask.Left,
        "top": EdgeMask.Top,
        "right": EdgeMask.Right,
        "bottom": EdgeMask.Bottom,
    }
    const _mask: EdgeMask = Array.isArray(mask) ?
        mask.map(s => lookup[s] || 0).reduce((mask, dir) => mask | dir, 0) :
        mask;
    return {
        id: "edges",
        require: ["tile"],
        mask: _mask,
        canGo(direction: EdgeMask) {
            return (_mask & direction) === direction;
        }
    }
}

function cost(cost: number = 1) {
    return {
        id: "cost",
        require: ["tile"],
        cost: cost,
    }
}

function pathfinding() {
    let _costMap: number[] | undefined;
    let _edgeMap: number[] | undefined;
    let _connectivityMap: number[] | undefined;

    return {
        id: "pathfinding",
        require: ["level"],
        add() {
            this.onNavigationMapInvalid(() => {
                console.log("onNavigationMapInvalid")
                this.invalidateNavigationMap();
                this.trigger("navigation_map_changed");
            });
        },

        invalidateNavigationMap() {
            console.log("Invalidating maps");
            _costMap = null;
            _edgeMap = null;
            _connectivityMap = null;
        },

        onNavigationMapChanged(cb: () => void): EventController {
            return this.on("navigation_map_changed", cb);
        },

        getTilePath(from: Vec2, to: Vec2, diagonals: boolean) {
            if (!_costMap) {
                this._createCostMap();
                console.log("Cost map", _costMap);
            }
            if (!_edgeMap) {
                this._createEdgeMap();
                console.log("Edge map", _edgeMap);
            }
            if (!_connectivityMap) {
                this._createConnectivityMap();
                console.log("Connectivity map", _connectivityMap);
            }

            // Tiles are outside the grid
            const numColumns = this.numColumns();
            const numRows = this.numRows();
            if (from.x < 0 || from.x >= numColumns ||
                from.y < 0 || from.y >= numRows) {
                console.log("start outside grid"); // throw Exception?
                return null;
            }
            if (to.x < 0 || to.x >= numColumns ||
                to.y < 0 || to.y >= numRows) {
                console.log("goal outside grid"); // throw Exception?
                return null;
            }

            const start = this._tile2Hash(from);
            const goal = this._tile2Hash(to);

            // Tiles are not accessible
            // If we test the start tile, we may get stuck
            /*if (_costMap[start] === Infinity) {
                console.log("start inaccessible"); // throw Exception?
                return null;
            }*/
            if (_costMap[goal] === Infinity) {
                console.log("goal inaccessible"); // throw Exception?
                return null;
            }

            // Same Tile, no waypoints needed
            if (start === goal) {
                console.log("same tile");
                return [];
            }

            // Tiles are not within the same section
            // If we test the start tile when invalid, we may get stuck
            if (_connectivityMap[start] != -1 && _connectivityMap[start] !== _connectivityMap[goal]) {
                console.log("different region");
                return null;
            }

            // Find a path
            interface CostNode { cost: number, node: number };
            const frontier = new BinaryHeap<CostNode>((a: CostNode, b: CostNode) => a.cost < b.cost);
            frontier.insert({ cost: 0, node: start });

            const cameFrom = new Map<number, number>();
            cameFrom.set(start, start);
            const costSoFar = new Map<number, number>();
            costSoFar.set(start, 0);

            while (frontier.length !== 0) {
                const current = frontier.remove()?.node;

                if (current === goal)
                    break;

                const neighbours = this._getNeighbours(current, diagonals);
                for (let next of neighbours) {
                    const newCost = (costSoFar.get(current) || 0) +
                        this._getCost(current, next) +
                        this._getHeuristic(next, goal);
                    if (!costSoFar.has(next) || newCost < costSoFar.get(next)) {
                        costSoFar.set(next, newCost);
                        frontier.insert({ cost: newCost, node: next });
                        cameFrom.set(next, current);
                    }
                }
            }

            const path = [];
            let node = goal;
            const p = this._hash2Tile(node);
            path.push(p);
            while (node !== start) {
                node = cameFrom.get(node);
                const p = this._hash2Tile(node);
                path.push(p);
            }
            return path.reverse();
        },

        getPath(from: Vec2, to: Vec2, diagonals: boolean) {
            const tw = this.tileWidth();
            const th = this.tileHeight();
            const path = this.getTilePath(this.pos2Tile(from), this.pos2Tile(to), diagonals);
            if (path) {
                return [from, ...path.slice(1, -1).map(tilePos => tilePos.scale(tw, th).add(tw / 2, th / 2)), to];
            }
            else {
                return null;
            }
        },

        /**
         * Private methods start here
         */

        _getNeighbours(node: number, diagonals: boolean) {
            const numColumns = this.numColumns();
            const numRows = this.numRows();
            const n = [];
            const x = Math.floor(node % numColumns);
            const left = x > 0 &&
                (_edgeMap[node] & EdgeMask.Left) &&
                _costMap[node - 1] !== Infinity;
            const top = node >= numColumns &&
                (_edgeMap[node] & EdgeMask.Top) &&
                _costMap[node - numColumns] !== Infinity;
            const right = x < numColumns - 1 &&
                (_edgeMap[node] & EdgeMask.Right) &&
                _costMap[node + 1] !== Infinity;
            const bottom = node < numColumns * numRows - numColumns - 1 &&
                (_edgeMap[node] & EdgeMask.Bottom) &&
                _costMap[node + numColumns] !== Infinity;
            if (diagonals) {
                if (left) {
                    if (top) { n.push(node - numColumns - 1); }
                    n.push(node - 1);
                    if (bottom) { n.push(node + numColumns - 1); }
                }
                if (top) {
                    n.push(node - numColumns);
                }
                if (right) {
                    if (top) { n.push(node - numColumns + 1); }
                    n.push(node + 1);
                    if (bottom) { n.push(node + numColumns + 1); }
                }
                if (bottom) {
                    n.push(node + numColumns);
                }
            }
            else {
                if (left) {
                    n.push(node - 1);
                }
                if (top) {
                    n.push(node - numColumns);
                }
                if (right) {
                    n.push(node + 1);
                }
                if (bottom) {
                    n.push(node + numColumns);
                }
            }
            return n;
        },

        _getCost(node: number, neighbour: number) {
            // Cost of destination tile
            return _costMap[neighbour];
        },

        _getHeuristic(node: number, goal: number) {
            // Euclidian distance to target
            const p1 = this._hash2Tile(node);
            const p2 = this._hash2Tile(goal);
            return p1.dist(p2);
        },

        // The obstacle map tells which tiles are accessible
        // Cost: accessible with cost
        // Infinite: inaccessible
        _createCostMap() {
            const spatialMap = this.getSpatialMap();
            const size = this.numRows() * this.numColumns();
            if (!_costMap) {
                _costMap = new Array<number>(size);
            }
            else {
                _costMap.length = size;
            }
            _costMap.fill(1, 0, size);
            for (let i = 0; i < spatialMap.length; i++) {
                const objects = spatialMap[i];
                if (objects) {
                    const len = objects.length;
                    let cost = 0;
                    for (let j = 0; j < len; j++) {
                        const object = objects[j];
                        if (object.isObstacle !== undefined) {
                            if (object.isObstacle) {
                                cost = Infinity;
                                break;
                            }
                        }
                        else {
                            cost += object.cost || 0;
                        }
                    }
                    _costMap[i] = cost || 1;
                }
            }
        },

        // The edge map tells which edges between nodes are walkable
        _createEdgeMap() {
            const spatialMap = this.getSpatialMap();
            const size = this.numRows() * this.numColumns();
            if (!_edgeMap) {
                _edgeMap = new Array<number>(size);
            }
            else {
                _edgeMap.length = size;
            }
            _edgeMap.fill(EdgeMask.All, 0, size);
            for (let i = 0; i < spatialMap.length; i++) {
                const objects = spatialMap[i];
                if (objects) {
                    const len = objects.length;
                    let mask = EdgeMask.All;
                    for (let j = 0; j < len; j++) {
                        if (objects[j].mask !== undefined) {
                            mask &= objects[j].mask;
                        }
                    }
                    _edgeMap[i] = mask;
                }
            }
        },

        // The connectivity map is used to see whether two locations are connected
        // -1: inaccesible n: connectivity group
        _createConnectivityMap() {
            const traverse = (i: number, index: number) => {
                let frontier: number[] = [];
                frontier.push(i);
                while (frontier.length > 0) {
                    const i = frontier.pop();
                    this._getNeighbours(i).forEach((i) => {
                        if (_connectivityMap[i] < 0) {
                            _connectivityMap[i] = index;
                            frontier.push(i);
                        }
                    });
                }
            }

            const size = this.numRows() * this.numColumns();
            if (!_connectivityMap) {
                _connectivityMap = new Array<number>(size);
            }
            else {
                _connectivityMap.length = size;
            }
            _connectivityMap.fill(-1, 0, size);
            let index = 0;
            for (let i = 0; i < _costMap.length; i++) {
                if (_connectivityMap[i] >= 0) { index++; continue; }
                traverse(i, index);
                index++;
            }
        }
    }
}

function pathfindingstub() {
    return {
        id: "pathfindingstub",
        invalidateNavigationMap() {
            this.unuse("pathfindingstub")
            this.use(pathfinding())
            return this.invalidateNavigationMap()
        },

        onNavigationMapChanged(cb: () => void): EventController {
            this.unuse("pathfindingstub")
            this.use(pathfinding())
            return this.onNavigationMapChanged(cb);
        },

        getTilePath(from: Vec2, to: Vec2, diagonals: boolean) {
            this.unuse("pathfindingstub")
            this.use(pathfinding())
            return this.getTilePath(from, to, diagonals)
        },

        getPath(from: Vec2, to: Vec2, diagonals: boolean) {
            this.unuse("pathfindingstub")
            this.use(pathfinding())
            return this.getPath(from, to, diagonals)
        }
    }
}

function addLevel(map: string[], opt: LevelOpt): GameObj<PosComp | LevelComp> {

    if (!opt.tileWidth || !opt.tileHeight) {
        throw new Error("Must provide tileWidth and tileHeight.")
    }

    const level = add([
        pos(opt.pos ?? vec2(0)),
    ])

    const numRows = map.length
    let numColumns = 0
    let spatialMap: GameObj[][] | undefined;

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

        spawn(this: GameObj<LevelComp>, key: string, ...args): GameObj {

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

            const object = level.add(comps);

            if (spatialMap) {
                this._insertIntoSpatialMap(object);
                this.trigger("spatial_map_changed");
                if (object.isObstacle !== undefined || object.cost) {
                    this.trigger("navigation_map_invalid");
                }
            }

            return object;
        },

        numRows() {
            return numRows
        },

        numColumns() {
            return numColumns
        },

        levelWidth() {
            return numColumns * opt.tileWidth
        },

        levelHeight() {
            return numRows * opt.tileHeight
        },

        tile2Pos(tilePos: Vec2) {
            return tilePos.scale(opt.tileWidth, opt.tileHeight);
        },

        pos2Tile(pos: Vec2) {
            return vec2(Math.floor(pos.x / opt.tileWidth), Math.floor(pos.y / opt.tileHeight));
        },

        getSpatialMap() {
            if (!spatialMap) {
                this._createSpatialMap();
            }
            return spatialMap;
        },

        onSpatialMapChanged(cb: () => void) {
            return this.on("spatial_map_changed", cb);
        },

        onNavigationMapInvalid(cb: () => void) {
            return this.on("navigation_map_invalid", cb);
        },

        getAt(tilePos: Vec2) {
            if (!spatialMap) {
                this._createSpatialMap();
            }
            const hash = this._tile2Hash(tilePos);
            return spatialMap[hash] || [];
        },

        update() {
            if (spatialMap) {
                this._updateSpatialMap();
            }
        },

        /**
         * Private methods start here
         */

        _tile2Hash(tilePos: Vec2) {
            return tilePos.x + tilePos.y * numColumns;
        },

        _hash2Tile(hash: number) {
            return vec2(Math.floor(hash % numColumns), Math.floor(hash / numColumns));
        },

        // The spatial map keeps track of the objects at each location
        _createSpatialMap() {
            spatialMap = [];
            for (const child of this.children) {
                this._insertIntoSpatialMap(child);
            }
        },

        _updateSpatialMap() {
            let spatialMapChanged = false;
            let navigationMapChanged = false;
            for (const child of this.children) {
                const tilePos = this.pos2Tile(child.pos);
                if (child.tilePos.x != tilePos.x || child.tilePos.y != tilePos.y) {
                    spatialMapChanged = true
                    navigationMapChanged = navigationMapChanged || (child.isObstacle !== undefined || child.cost);
                    this._removeFromSpatialMap(child);
                    child.tilePos.x = tilePos.x;
                    child.tilePos.y = tilePos.y;
                    this._insertIntoSpatialMap(child);
                }
            }
            if (spatialMapChanged) {
                console.log("spatialMapChanged");
                this.trigger("spatial_map_changed");
            }
            if (navigationMapChanged) {
                console.log("navigationMapChanged");
                this.trigger("navigation_map_invalid");
            }
        },

        _insertIntoSpatialMap(object: GameObj<any>) {
            const hash = this._tile2Hash(object.tilePos);
            if (spatialMap[hash]) {
                spatialMap[hash].push(object);
            }
            else {
                spatialMap[hash] = [object];
            }
        },

        _removeFromSpatialMap(object: GameObj<any>) {
            const hash = this._tile2Hash(object.tilePos);
            if (spatialMap[hash]) {
                const index = spatialMap[hash].indexOf(object);
                if (index >= 0) {
                    spatialMap[hash].splice(index, 1);
                }
            }
        },

    }

    level.use(levelComp)
    level.use(pathfindingstub())
    /*if (opt.usePathfinding) {
        level.use(pathfinding())
    }*/

    map.forEach((row, i) => {

        const keys = row.split("")

        numColumns = Math.max(keys.length, numColumns)

        keys.forEach((key, j) => {
            level.spawn(key, vec2(j, i))
        })
    })

    return level
}

function agent({ speed = 64, diagonals = true }: { speed?: number, diagonals?: boolean } = {}) {
    let _target: Vec2 | null = null;
    let _path: Vec2[] | null = null;
    let _index: number | null = null;
    let _speed = speed || 1;
    let _diagonals = diagonals;
    let _changedEventCleanup: EventController | null = null;

    function reflectPoint(point: Vec2, focus: Vec2) {
        return point.add((focus.sub(point).scale(2)))
    }

    function seek(target: GameObj<pos>) {
        return agent => { return target.pos.sub(agent.pos).unit() }
    }

    function flee(target: GameObj<pos>) {
        return agent => { return agent.pos.sub(target.pos).unit() }
    }

    function cohereWith(targets: GameObj<pos>[], distance: number, angle: number) {
        return agent => {
            let pos = vec2()
            let count = 0
            for (const target of targets) {
                if (target === agent) { continue }
                if (target.pos.sdist(agent.pos) < distance * distance) {
                    pos = pos.add(target.pos)
                    count++
                }
            }
            return count ? pos.scale(1 / count).sub(agent.pos).unit() : pos
        }
    }

    function separateFrom(targets: GameObj<pos>[], distance: number, angle: number) {
        return agent => {
            let pos = vec2()
            let count = 0
            for (const target of targets) {
                if (target === agent) { continue }
                if (target.pos.sdist(agent.pos) < distance * distance) {
                    pos = pos.add(target.pos)
                    count++
                }
            }
            return count ? agent.pos.sub(pos.scale(1 / count)).unit() : pos
        }
    }

    function alignWith(targets: GameObj<pos>[], distance: number, angle: number) {
        return agent => {
            let dir = vec2()
            let count = 0
            for (const target of targets) {
                if (target === agent) { continue }
                if (target.pos.sdist(agent.pos) < distance * distance) {
                    dir = dir.add(target.vel)
                    count++
                }
            }
            return count ? dir.unit() : dir
        }
    }

    const _rules = [];
    let _moving = 0;
    let _dir = vec2();

    return {
        id: "agent",
        require: ["pos", "tile"],

        getDistanceToTarget() {
            return _target ? this.pos.dist(_target) : 0;
        },
        getNextLocation() {
            return _path && _index ? _path[_index] : null;
        },
        getPath() {
            return _path ? _path.slice() : null;
        },
        getTarget() {
            return _target;
        },
        isNavigationFinished() {
            return _path ? _index === null : true;
        },
        isTargetReachable() {
            return _path !== null;
        },
        isTargetReached() {
            return _target ? this.pos.eq(_target) : true;
        },
        setTarget(target: Vec2) {
            _target = target;
            _path = this.getLevel().getPath(this.pos, target, _diagonals);
            const started = _index === null
            _index = _path ? 0 : null;
            if (_path) {
                if (!_changedEventCleanup) {
                    _changedEventCleanup = this.getLevel().onNavigationMapChanged(() => {
                        if (_path && _index !== null) {
                            console.log("recalculating path");
                            _path = this.getLevel().getPath(this.pos, target, _diagonals);
                            _index = _path ? 0 : null;
                            if (_path) {
                                this.trigger("navigation-next", this, _path[_index]);
                            }
                            else {
                                this.trigger("navigation-ended", this);
                            }
                        }
                    });
                    this.onDestroy(() => { _changedEventCleanup.cancel() });
                }
                if (started) {
                    this.trigger("navigation-started", this);
                }
                this.trigger("navigation-next", this, _path[_index]);
            }
            else {
                this.trigger("navigation-ended", this);
            }
        },
        seekAgent(target: GameObj<PosComp>) {
            _rules.push(seek(target))
        },
        fleeAgent(target: GameObj<PosComp>) {
            _rules.push(flee(target))
        },
        cohereWithAgents(targets: GameObj<pos>[], distance: number, angle: number) {
            _rules.push(cohereWith(targets, distance, angle))
        },
        separateFromAgents(targets: GameObj<pos>[], distance: number, angle: number) {
            _rules.push(separateFrom(targets, distance, angle))
        },
        alignWithAgents(targets: GameObj<pos>[], distance: number, angle: number) {
            _rules.push(alignWith(targets, distance, angle))
        },
        set speed(speed: number) {
            _speed = speed;
        },
        get dir() {
            return _dir;
        },
        update() {
            if (_path && _index !== null) {
                if (this.pos.sdist(_path[_index]) < 2) {
                    if (_index === _path.length - 1) {
                        this.pos = _target.clone();
                        _index = null;
                        this.trigger("navigation-ended", this);
                        this.trigger("target-reached", this);
                        return;
                    }
                    else {
                        _index++;
                        this.trigger("navigation-next", this, _path[_index]);
                    }

                }
                this.moveTo(_path[_index], _speed);
            }
            else if (_rules.length) {
                let dir = vec2()
                for (const rule of _rules) {
                    const v = rule(this)
                    dir = dir.add(v)
                }
                if (dir.x !== 0 || dir.y !== 0) {
                    _dir = dir
                    this.setTarget(this.pos.add(dir.scale(_speed)))
                }
            }
        },
        onNavigationStarted(cb) {
            return this.on("navigation-started", cb);
        },
        onNavigationNext(cb) {
            return this.on("navigation-next", cb);
        },
        onNavigationEnded(cb) {
            return this.on("navigation-ended", cb);
        },
        onTargetReached(cb) {
            return this.on("target-reached", cb);
        },
        inspect() {
            return {
                target: JSON.stringify(_target),
                path: JSON.stringify(_path)
            };
        },
    }
}

const map = [
    "~epw~~~~~~~~",
    "*yuf+>~~~~~~",
    "!g^kn#->~/->",
    "|######i~|#i",
    "|######i~|#i",
    "|######i~|#i",
    "l=#####i~l=j",
    "~~|####i~~~~",
    "~~l=====xxxb"
];

onLoad(() => {
    loadSprite("ground", "sprites/Tilemap_Flat.png",
        {
            sliceX: 10,
            sliceY: 4
        })
    loadSprite("elevation", "sprites/Tilemap_Elevation.png",
        {
            sliceX: 4,
            sliceY: 8
        })
    loadSprite("bridge", "sprites/Bridge_All.png",
        {
            sliceX: 3,
            sliceY: 4
        })
    loadSprite("water", "sprites/Water.png")
    loadAseprite("pawn_blue", "sprites/Pawn_Blue.png", "Pawn_Blue.json")
    loadAseprite("tree", "sprites/Tree.png", "Tree.json")
    loadAseprite("sheep", "sprites/Happy_Sheep.png", "Happy_Sheep.json")
    loadSprite("shrub", "sprites/09.png")
    loadSprite("house_blue", "sprites/House_Blue.png")
    loadSprite("tower_blue", "sprites/Tower_Blue.png")
    loadSprite("castle_blue", "sprites/Castle_Blue.png")

    go("main")
})

scene("main", () => {

    add([
        rect(width(), height()),
        z(-2),
        color(70, 171, 169)
    ]);

    function zsync() {
        return {
            id: "zsync",
            require: ["pos", "z"],
            add() {
                this.z = this.pos.y
            }
        }
    }

    function autozsync() {
        return {
            id: "autozsync",
            require: ["pos", "z"],
            update() {
                this.z = this.pos.y
            }
        }
    }

    const level = addLevel(map, {
        tileWidth: 64,
        tileHeight: 64,
        pos: vec2(0, 0),
        usePathfinding: true,
        tiles: {
            "~": () => [
                "water",
                obstacle()
            ],
            "/": () => [
                sprite("ground", { frame: 0 }),
                "grass"
            ],
            "*": () => [
                sprite("ground", { frame: 0 }),
                "grass",
                edges(EdgeMask.Bottom)
            ],
            "-": () => [
                sprite("ground", { frame: 1 }),
                "grass"
            ],
            "+": () => [
                sprite("ground", { frame: 1 }),
                "grass",
                edges(EdgeMask.RightBottom)
            ],
            ">": () => [
                sprite("ground", { frame: 2 }),
                "grass"
            ],
            "|": () => [
                sprite("ground", { frame: 10 }),
                "grass"
            ],
            "!": () => [
                sprite("ground", { frame: 10 }),
                "grass",
                edges(EdgeMask.Vertical)
            ],
            "#": () => [
                sprite("ground", { frame: 11 }),
                "grass"
            ],
            "n": () => [
                sprite("ground", { frame: 11 }),
                "grass",
                edges(EdgeMask.RightVertical)
            ],
            "i": () => [
                sprite("ground", { frame: 12 }),
                "grass"
            ],
            "l": () => [
                sprite("ground", { frame: 20 }),
                "grass"
            ],
            "=": () => [
                sprite("ground", { frame: 21 }),
                "grass"
            ],
            "j": () => [
                sprite("ground", { frame: 22 }),
                "grass"
            ],
            "x": () => [
                sprite("ground", { frame: 31 }),
                "grass"
            ],
            "b": () => [
                sprite("ground", { frame: 32 }),
                "grass"
            ],
            "e": () => [
                sprite("elevation", { frame: 0 }),
                "rock",
                edges(EdgeMask.RightBottom)
            ],
            "p": () => [
                sprite("elevation", { frame: 1 }),
                "rock",
                edges(EdgeMask.HorizontalBottom)
            ],
            "w": () => [
                sprite("elevation", { frame: 2 }),
                "rock",
                edges(EdgeMask.LeftBottom)
            ],
            "a": () => [
                sprite("elevation", { frame: 4 }),
                "rock"
            ],
            "s": () => [
                sprite("elevation", { frame: 5 }),
                "rock"
            ],
            "d": () => [
                sprite("elevation", { frame: 6 }),
                "rock"
            ],
            "y": () => [
                sprite("elevation", { frame: 8 }),
                "rock",
                edges(EdgeMask.RightTop)
            ],
            "u": () => [
                sprite("elevation", { frame: 9 }),
                "rock"
            ],
            "f": () => [
                sprite("elevation", { frame: 10 }),
                "rock",
                edges(EdgeMask.LeftTop)
            ],
            "g": () => [
                sprite("elevation", { frame: 12 }),
                "rock",
                obstacle()
            ],
            "h": () => [
                sprite("elevation", { frame: 13 }),
                "rock",
                obstacle()
            ],
            "k": () => [
                sprite("elevation", { frame: 14 }),
                "rock",
                obstacle()
            ],
            "^": () => [
                sprite("elevation", { frame: 31 }),
                "rock"
            ],
            "o": () => [
                pos(32, 32),
                sprite("pawn_blue", { anim: "Idle" }),
                anchor(vec2(0, 0.75)),
                z(1),
                agent({ speed: 64, diagonals: true }),
                autozsync(),
                "pawn",
            ],
            "@": () => [
                pos(0, 0),
                sprite("sheep", { anim: "Idle" }),
                anchor(vec2(0, 0.75)),
                z(1),
                agent({ speed: 16, diagonals: true }),
                autozsync(),
                "sheep",
            ],
            "S": () => [
                pos(32, 48),
                sprite("shrub"),
                anchor(vec2(0, 0.5)),
                z(1),
                "shrub",
                zsync(),
                cost(10)
            ],
            "T": () => [
                pos(32, 32),
                sprite("tree", { anim: "Idle" }),
                anchor("bot"),
                z(1),
                "tree",
                zsync(),
                cost(10)
            ],
            "B": () => [
                sprite("bridge", { frame: 0 }),
                z(1),
                "bridge",
                zsync()
            ],
            "H": () => [
                sprite("house_blue", { frame: 0 }),
                anchor(vec2(-1, 0.15)),
                z(1),
                "house",
                zsync(),
                obstacle()
            ],
            "W": () => [
                sprite("tower_blue", { frame: 0 }),
                anchor(vec2(-1, 0.25)),
                z(1),
                "tower",
                zsync(),
                obstacle()
            ],
            "C": () => [
                sprite("castle_blue", { frame: 0 }),
                anchor(vec2(-1, 0.35)),
                z(1),
                "castle",
                zsync(),
                obstacle()
            ],
            "O": () => [
                obstacle()
            ]
        }
    });

    let path;
    const pawn = level.spawn("o", vec2(1, 1));
    /*level.spawn("@", vec2(5, 3));
    level.spawn("@", vec2(3, 3));
    level.spawn("@", vec2(5, 5));*/

    level.spawn("S", vec2(4, 2));
    level.spawn("S", vec2(5, 2));
    level.spawn("S", vec2(6, 2));
    level.spawn("S", vec2(6, 3));
    level.spawn("S", vec2(6, 4));
    level.spawn("S", vec2(5, 4));
    level.spawn("S", vec2(4, 4));
    level.spawn("S", vec2(4, 3));

    level.spawn("T", vec2(10, 3));
    level.spawn("T", vec2(11, 4));
    level.spawn("T", vec2(3, 5));

    /*const sheep = level.get("sheep")
    sheep.forEach(s => {
        s.cohereWithAgents(sheep, 256)
        s.separateFromAgents(sheep, 32)
        s.separateFromAgents([pawn], 64)
        s.onNavigationStarted(() => {
            s.play("Bouncing");
            console.log(s.id, "started", s.curAnim())
        });
        s.onNavigationEnded(() => {
            s.play("Idle");
            console.log(s.id, "ended", s.curAnim())
        });
    })*/


    pawn.onNavigationStarted(pawn => {
        pawn.play("Run");
        path = pawn.getPath();
        console.log("onNavigationStarted", path);
    });

    pawn.onNavigationNext((pawn, waypoint) => {
        pawn.flipX = waypoint.x < pawn.pos.x;
        path = pawn.getPath();
        console.log("onNavigationNext", path);
    });

    pawn.onNavigationEnded(pawn => {
        pawn.play("Idle");
        path = null;
        //pawn.destroy();
    });

    onMousePress("left", () => {
        const pos = mousePos();
        pawn.setTarget(pos);
    });

    enum BuildAction {
        Bridge,
        House,
        Tower,
        Castle
    }
    let buildAction: BuildAction = BuildAction.Bridge;
    let buildAnchor: Vec2 | null = null;
    let buildTarget: Vec2 | null = null;
    onMousePress("right", () => {
        const pos = mousePos();
        buildAnchor = level.pos2Tile(pos);
    });

    onMouseMove(() => {
        if (buildAnchor) {
            const pos = mousePos();
            buildTarget = level.pos2Tile(pos);
        }
    });

    onMouseRelease("right", () => {
        if (buildTarget) {
            place(buildAction, buildAnchor, buildTarget);
        }
        buildAnchor = null;
        buildTarget = null;
    });

    onDraw(() => {
        /*if (path) {
            drawLines({
                pts: path,
                width: 4,
                pos: vec2(0, 0),
                color: rgb(0, 0, 255),
            });
        }*/
        if (buildAnchor) {
            drawPlacement(buildAction, buildAnchor, buildTarget || buildAnchor);
        }
    });

    function canPlaceBridge(anchorTile: Vec2, length: number, offset: Vec2) {
        // Bridge needs to span 3 tiles
        if (length < 2) {
            return false;
        }
        // Bridge needs to span water and can't be blocked
        for (let i = 1; i < length; i++) {
            const tilePos = anchorTile.add(offset.scale(i));
            const objects = level.getAt(tilePos);
            if (objects.length > 1 || (objects.length > 0 && !objects[0].is("water"))) {
                return false;
            }
        }
        return true;
    }

    function getBridgeBuildInfo(anchorTile: Vec2, targetTile: Vec2) {
        const w = Math.abs(targetTile.x - anchorTile.x);
        const h = Math.abs(targetTile.y - anchorTile.y);
        let length: number, offset: Vec2, frames: number[];
        if (w >= h) {
            anchorTile = anchorTile.x < targetTile.x ? anchorTile : targetTile;
            length = w;
            offset = vec2(1, 0);
            frames = [0, 1, 2];
        }
        else {
            anchorTile = anchorTile.y < targetTile.y ? anchorTile : targetTile;
            length = h;
            offset = vec2(0, 1);
            frames = [3, 6, 9];
        }

        return {
            anchorTile,
            length,
            offset,
            frames
        };
    }

    function drawBridgePlacement(anchorTile1: Vec2, targetTile: Vec2) {
        const {
            anchorTile,
            length,
            offset,
            frames
        } = getBridgeBuildInfo(anchorTile1, targetTile);

        let color = canPlaceBridge(anchorTile, length, offset) ? WHITE : RED;

        drawSprite({
            sprite: "bridge",
            pos: level.tile2Pos(anchorTile),
            frame: frames[0],
            color: color,
            opacity: 0.5
        });
        for (let i = 1; i < length; i++) {
            drawSprite({
                sprite: "bridge",
                pos: level.tile2Pos(anchorTile.add(offset.scale(i))),
                frame: frames[1],
                color: color,
                opacity: 0.5
            });
        }
        if (length > 0) {
            drawSprite({
                sprite: "bridge",
                pos: level.tile2Pos(anchorTile.add(offset.scale(length))),
                frame: frames[2],
                color: color,
                opacity: 0.5
            });
        }
    }

    function placeBridge(anchorTile1: Vec2, targetTile: Vec2) {
        const {
            anchorTile,
            length,
            offset,
            frames
        } = getBridgeBuildInfo(anchorTile1, targetTile);

        if (!canPlaceBridge(anchorTile, length, offset)) {
            return;
        }

        let bridge = level.spawn("B", anchorTile);
        bridge.frame = frames[0];
        for (let i = 1; i < length; i++) {
            const tilePos = anchorTile.add(offset.scale(i));
            level.getAt(tilePos).forEach(object => {
                if (object.isObstacle !== undefined) {
                    object.isObstacle = false;
                }
            });
            level.invalidateNavigationMap()
            bridge = level.spawn("B", tilePos);
            bridge.frame = frames[1];
        }
        bridge = level.spawn("B", anchorTile.add(offset.scale(length)));
        bridge.frame = frames[2];
    }

    function canPlaceHouse(anchorTile: Vec2, targetTile: Vec2) {
        // House needs to span solid ground and can't be blocked
        for (let i = 0; i < 2; i++) {
            const tilePos = targetTile.add(i, 0);
            const objects = level.getAt(tilePos);
            if (objects.length > 1 || (objects.length > 0 && objects[0].is("water"))) {
                return false;
            }
        }
        return true;
    }

    function drawHousePlacement(anchorTile: Vec2, targetTile: Vec2) {
        let color = canPlaceHouse(anchorTile, targetTile) ? WHITE : RED;

        drawSprite({
            sprite: "house_blue",
            anchor: vec2(-1, 0.15),
            pos: level.tile2Pos(targetTile),
            color: color,
            opacity: 0.5
        });
    }

    function placeHouse(anchorTile: Vec2, targetTile: Vec2) {
        if (!canPlaceHouse(anchorTile, targetTile)) {
            return;
        }

        const house = level.spawn("H", targetTile);
        const extraHouseObstacle = level.spawn("O", targetTile.add(1, 0));
    }

    function canPlaceTower(anchorTile: Vec2, targetTile: Vec2) {
        // Tower needs to span solid ground and can't be blocked
        for (let i = 0; i < 2; i++) {
            const tilePos = targetTile.add(i, 0);
            const objects = level.getAt(tilePos);
            if (objects.length > 1 || (objects.length > 0 && objects[0].is("water"))) {
                return false;
            }
        }
        return true;
    }

    function drawTowerPlacement(anchorTile: Vec2, targetTile: Vec2) {
        let color = canPlaceTower(anchorTile, targetTile) ? WHITE : RED;

        drawSprite({
            sprite: "tower_blue",
            anchor: vec2(-1, 0.25),
            pos: level.tile2Pos(targetTile),
            color: color,
            opacity: 0.5
        });
    }

    function placeTower(anchorTile: Vec2, targetTile: Vec2) {
        if (!canPlaceTower(anchorTile, targetTile)) {
            return;
        }

        const tower = level.spawn("W", targetTile);
        const extraTowerObstacle = level.spawn("O", targetTile.add(1, 0));
    }

    function canPlaceCastle(anchorTile: Vec2, targetTile: Vec2) {
        // Castle needs to span solid ground and can't be blocked
        for (let i = 0; i < 5; i++) {
            const tilePos = targetTile.add(i, 0);
            const objects = level.getAt(tilePos);
            if (objects.length > 1 || (objects.length > 0 && objects[0].is("water"))) {
                return false;
            }
        }
        return true;
    }

    function drawCastlePlacement(anchorTile: Vec2, targetTile: Vec2) {
        let color = canPlaceCastle(anchorTile, targetTile) ? WHITE : RED;

        drawSprite({
            sprite: "castle_blue",
            anchor: vec2(-1, 0.35),
            pos: level.tile2Pos(targetTile),
            color: color,
            opacity: 0.5
        });
    }

    function placeCastle(anchorTile: Vec2, targetTile: Vec2) {
        if (!canPlaceCastle(anchorTile, targetTile)) {
            return;
        }

        const castle = level.spawn("C", targetTile);
        for (let i = 1; i < 5; i++) {
            level.spawn("O", targetTile.add(i, 0));
        }
    }

    function drawPlacement(action: BuildAction, buildAnchor: Vec2, buildTarget: Vec2) {
        switch (action) {
            case BuildAction.Bridge:
                drawBridgePlacement(buildAnchor, buildTarget);
                break;
            case BuildAction.House:
                drawHousePlacement(buildAnchor, buildTarget);
                break;
            case BuildAction.Tower:
                drawTowerPlacement(buildAnchor, buildTarget);
                break;
            case BuildAction.Castle:
                drawCastlePlacement(buildAnchor, buildTarget);
                break;
        }
    }

    function place(action: BuildAction, buildAnchor: Vec2, buildTarget: Vec2) {
        switch (action) {
            case BuildAction.Bridge:
                placeBridge(buildAnchor, buildTarget);
                break;
            case BuildAction.House:
                placeHouse(buildAnchor, buildTarget);
                break;
            case BuildAction.Tower:
                placeTower(buildAnchor, buildTarget);
                break;
            case BuildAction.Castle:
                placeCastle(buildAnchor, buildTarget);
                break;
        }
    }

    Vec2.prototype.cross = function(other: Vec2) {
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

    Vec2.prototype.reflect = function(normal: Vec2) {
        return this.sub(normal.scale(2 * this.dot(normal)));
    }

    Vec2.prototype.project = function(on: Vec2) {
        return on.scale(on.dot(this) / on.len());
    }

    Vec2.prototype.reject = function(on: Vec2) {
        return this.sub(this.project(on));
    }

    /*const SPEED = 320;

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
    }*/

    const hud = add([
        pos(0, height() - 64),
        rect(width(), 64),
        color(BLACK),
        opacity(0.5)
    ]);

    const bridgeButton = hud.add([
        pos(0, 0),
        sprite("bridge", { frame: 0 }),
        color(WHITE),
        area(),
        "build-bridge",
        "build-button"
    ]);
    bridgeButton.onClick(() => {
        buildAction = BuildAction.Bridge;
        hud.get("build-button").forEach(button => button.color = rgb(180, 180, 180));
        bridgeButton.color = WHITE;
    });

    const houseButton = hud.add([
        pos(74, -20),
        scale(0.45),
        sprite("house_blue", { frame: 0 }),
        color(180, 180, 180),
        area(),
        "build-house",
        "build-button"
    ]);
    houseButton.onClick(() => {
        buildAction = BuildAction.House;
        hud.get("build-button").forEach(button => button.color = rgb(180, 180, 180));
        houseButton.color = WHITE;
    });

    const towerButton = hud.add([
        pos(128, -40),
        scale(0.45),
        sprite("tower_blue", { frame: 0 }),
        color(180, 180, 180),
        area(),
        "build-tower",
        "build-button"
    ]);
    towerButton.onClick(() => {
        buildAction = BuildAction.Tower;
        hud.get("build-button").forEach(button => button.color = rgb(180, 180, 180));
        towerButton.color = WHITE;
    });

    const castleButton = hud.add([
        pos(192, -47),
        scale(0.45),
        sprite("castle_blue", { frame: 0 }),
        color(180, 180, 180),
        area(),
        "build-castle",
        "build-button"
    ]);
    castleButton.onClick(() => {
        buildAction = BuildAction.Castle;
        hud.get("build-button").forEach(button => button.color = rgb(180, 180, 180));
        castleButton.color = WHITE;
    });

})
