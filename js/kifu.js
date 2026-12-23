"use strict";
class Kifu {
    static fromKifu(kifu) {
        return new Kifu(kifu.board, {
            "attacks": kifu.attacks,
            "moveTo": kifu.moveTo,
            "pokemon": kifu.pokemon,
            "startCoord": kifu.startCoord
        });
    }
    #pokemon = "";
    #startCoord = null;
    #moveTo = null;
    #attacks = [];
    #continuation = [];
    #board;
    #comment = "";
    #annotation = "";
    #evaluation = {
        "winProb": 0,
        "prob": 1
    };
    constructor(board, { pokemon = "", startCoord = null, moveTo = null, attacks = [] } = {}) {
        this.#board = board;
        this.#pokemon = pokemon;
        this.#startCoord = startCoord;
        this.#moveTo = moveTo;
        this.#attacks = attacks;
    }
    get pokemon() {
        return this.#pokemon;
    }
    set pokemon(value) {
        this.#pokemon = value;
    }
    get startCoord() {
        return this.#startCoord;
    }
    set startCoord(value) {
        this.#startCoord = value;
    }
    get moveTo() {
        return this.#moveTo;
    }
    set moveTo(value) {
        this.#moveTo = value;
    }
    get attacks() {
        return this.#attacks;
    }
    set attacks(value) {
        this.#attacks = value;
    }
    get continuation() {
        return this.#continuation;
    }
    set continuation(value) {
        this.#continuation = value;
    }
    get board() {
        return this.#board;
    }
    set board(value) {
        this.#board = value;
    }
    get comment() {
        return this.#comment;
    }
    set comment(value) {
        this.#comment = value;
    }
    get annotation() {
        return this.#annotation;
    }
    set annotation(value) {
        this.#annotation = value;
    }
    get evaluation() {
        return this.#evaluation;
    }
    set evaluation(value) {
        this.#evaluation = value;
    }
    addAttack(coord, cardValue) {
        this.attacks.push({
            "coord": coord,
            "card": cardValue
        });
    }
    kifuByIndex(index) {
        let arr = [];
        arr.push(this);
        for (let i of index) {
            arr.push(arr.pop().continuation[i]);
        }
        return arr.pop();
    }
}
