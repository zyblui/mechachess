"use strict";
class Coord {
    static LETTERS = ["a", "b", "c", "d", "e", "f", "g"];
    static fromCoord(coord) {
        return new Coord(coord.x, coord.y);
    }
    static fromKifu(kifuStr) {
        return new Coord(6 - Number(kifuStr[1]), this.LETTERS.indexOf(kifuStr[0]));
    }
    static LEGEND_COORDS = {
        "L": new Coord(2, 7),
        "H": new Coord(0, 7),
        "l": new Coord(2, -2),
        "h": new Coord(4, -2)
    };
    #x = 0;
    #y = 0;
    constructor(x, y) {
        this.#x = x;
        this.#y = y;
    }
    get x() {
        return this.#x;
    }
    set x(newValue) {
        this.#x = newValue;
    }
    get y() {
        return this.#y;
    }
    set y(newValue) {
        this.#y = newValue;
    }
    get isInBoard() {
        return this.y >= 0 && this.y < 7 && this.x >= 0 && this.x < 6;
    }
    get kifuLetter() {
        return Coord.LETTERS[this.y];
    }
    get kifuNumber() {
        return 6 - this.x;
    }
    get kifu() {
        return this.kifuLetter + this.kifuNumber;
    }
    add(coord) {
        return new Coord(this.x + coord.x, this.y + coord.y);
    }
    multiply(num) {
        return new Coord(this.x * num, this.y * num);
    }
    static fromElement(element) {
        return new Coord(Number(element.dataset.x), Number(element.dataset.y));
    }
    equals(coord) {
        return this.x == coord.x && this.y == coord.y;
    }
    isIn(coordList) {
        for (let coord of coordList) {
            if (this.equals(coord)) {
                return true;
            }
        }
        return false;
    }
}
class Direction extends Coord {
    static DIRECTIONS = [
        new Direction(0, 1),
        new Direction(1, 1),
        new Direction(1, 0),
        new Direction(1, -1),
        new Direction(0, -1),
        new Direction(-1, -1),
        new Direction(-1, 0),
        new Direction(-1, 1)
    ];
    static DIRECTION_DEG = {
        "tl": -45,
        "t": 0,
        "tr": 45,
        "l": -90,
        "r": 90,
        "b": 180,
        "bl": -135,
        "br": 135
    };
    get directionName() {
        let str = "";
        if (this.x < 0)
            str += "t";
        else if (this.x > 0)
            str += "b";
        if (this.y > 0)
            str += "r";
        else if (this.y < 0)
            str += "l";
        return str;
    }
    get deg() {
        return Direction.DIRECTION_DEG[this.directionName];
    }
}
