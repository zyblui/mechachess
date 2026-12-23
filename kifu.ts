namespace Kifu {
    export interface Attack {
        "coord": Coord,
        "card": number;
    }
    export type Annotation = "" | "!!" | "!" | "!?" | "?!" | "?" | "??";
}
class Kifu {
    static fromKifu(kifu: Kifu) {
        return new Kifu(kifu.board, {
            "attacks": kifu.attacks,
            "moveTo": kifu.moveTo,
            "pokemon": kifu.pokemon,
            "startCoord": kifu.startCoord
        });
    }
    #pokemon: Piece.PokemonNotationLowercase | "" = "";
    #startCoord: Coord | null = null;
    #moveTo: Coord | null = null;
    #attacks: Kifu.Attack[] = [];
    #continuation: Kifu[] = [];
    #board: Board;
    #comment: string = "";
    #annotation: Kifu.Annotation = "";
    #evaluation = {
        "winProb": 0,
        "prob": 1
    };
    constructor(board: Board, {
        pokemon = "", startCoord = null, moveTo = null, attacks = []
    }: {
        pokemon?: Piece.PokemonNotationLowercase | "",
        startCoord?: Coord | null;
        moveTo?: Coord | null;
        attacks?: Kifu.Attack[];
    } = {}) {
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
    addAttack(coord: Coord, cardValue: number) {
        this.attacks.push({
            "coord": coord,
            "card": cardValue
        });
    }
    kifuByIndex(index: number[]) {
        let arr = [];
        arr.push(this);
        for (let i of index) {
            arr.push(arr.pop()!.continuation[i]);
        }
        return arr.pop()!;
    }
}