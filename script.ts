const SVG_NS = "http://www.w3.org/2000/svg";
let settings: {
    "lang": keyof typeof Translation.TRANSLATION;
    "colors": {
        "sente": string,
        "gote": string;
    };
} = {
    "lang": "zh",
    "colors": {
        "sente": "#ff8080",
        "gote": "#00ccff"
    }
};
let ui = new UI(document.getElementById("game")!);
let board = new Board([
    new Piece("n", "gote", false, new Coord(0, 1)),
    new Piece("v", "gote", false, new Coord(0, 2)),
    new Piece("e1", "gote", false, new Coord(0, 3)),
    new Piece("c", "gote", false, new Coord(0, 4)),
    new Piece("n", "gote", false, new Coord(0, 5)),
    new Piece("m", "gote", false, new Coord(1, 2)),
    new Piece("p", "gote", false, new Coord(1, 3)),
    new Piece("m", "gote", false, new Coord(1, 4)),
    new Piece("h", "gote", false, new Coord(4, -2)),
    new Piece("l", "gote", false, new Coord(2, -2)),
    new Piece("n", "sente", false, new Coord(5, 1)),
    new Piece("c", "sente", false, new Coord(5, 2)),
    new Piece("e1", "sente", false, new Coord(5, 3)),
    new Piece("v", "sente", false, new Coord(5, 4)),
    new Piece("n", "sente", false, new Coord(5, 5)),
    new Piece("m", "sente", false, new Coord(4, 2)),
    new Piece("p", "sente", false, new Coord(4, 3)),
    new Piece("m", "sente", false, new Coord(4, 4)),
    new Piece("h", "sente", false, new Coord(0, 7)),
    new Piece("l", "sente", false, new Coord(2, 7))
]);
let game = new Game(document.getElementById("game")!, board);
type PlayerName = "sente" | "gote";
type Movement = "no" | "one" | "two" | "any";
type Cost = {
    [p in PlayerName]: number
};