"use strict";
class Piece {
    static PIECES = {
        "p": {
            "name": "pikachu",
            "power": {
                "initial": 80,
                "damaged": 60
            },
            "movement": {
                "initial": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "n": {
            "name": "meowth",
            "power": {
                "initial": 70,
                "damaged": 60
            },
            "movement": {
                "initial": {
                    "tl": "one",
                    "t": "two",
                    "tr": "one",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "v": {
            "name": "venusaur",
            "power": {
                "initial": 100,
                "damaged": 70
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "any",
                    "tr": "no",
                    "l": "any",
                    "r": "any",
                    "b": "any",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "no",
                    "t": "two",
                    "tr": "no",
                    "l": "two",
                    "r": "two",
                    "b": "two",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "e1": {
            "name": "egg1",
            "power": {
                "initial": 0,
                "damaged": 0
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "no",
                    "tr": "no",
                    "l": "no",
                    "r": "no",
                    "b": "no",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "no",
                    "t": "no",
                    "tr": "no",
                    "l": "no",
                    "r": "no",
                    "b": "no",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "e2": {
            "name": "egg2",
            "power": {
                "initial": 0,
                "damaged": 0
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "no",
                    "tr": "no",
                    "l": "one",
                    "r": "one",
                    "b": "no",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "no",
                    "t": "no",
                    "tr": "no",
                    "l": "no",
                    "r": "no",
                    "b": "no",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "e3": {
            "name": "egg3",
            "power": {
                "initial": 0,
                "damaged": 0
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "one",
                    "tr": "no",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "no",
                    "t": "no",
                    "tr": "no",
                    "l": "no",
                    "r": "no",
                    "b": "no",
                    "bl": "no",
                    "br": "no"
                }
            }
        },
        "c": {
            "name": "charizard",
            "power": {
                "initial": 100,
                "damaged": 70
            },
            "movement": {
                "initial": {
                    "tl": "any",
                    "t": "no",
                    "tr": "any",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "any",
                    "br": "any"
                },
                "damaged": {
                    "tl": "any",
                    "t": "no",
                    "tr": "any",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "any",
                    "br": "any"
                }
            }
        },
        "m": {
            "name": "magikarp",
            "power": {
                "initial": 40,
                "damaged": 90
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "one",
                    "tr": "no",
                    "l": "no",
                    "r": "no",
                    "b": "no",
                    "bl": "one",
                    "br": "one"
                },
                "damaged": {
                    "tl": "no",
                    "t": "two",
                    "tr": "no",
                    "l": "one",
                    "r": "one",
                    "b": "no",
                    "bl": "two",
                    "br": "two"
                }
            }
        },
        "t": {
            "name": "togepi",
            "power": {
                "initial": 40,
                "damaged": 70
            },
            "movement": {
                "initial": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "one",
                    "br": "one"
                },
                "damaged": {
                    "tl": "one",
                    "t": "two",
                    "tr": "one",
                    "l": "two",
                    "r": "two",
                    "b": "two",
                    "bl": "one",
                    "br": "one"
                }
            }
        },
        "l": {
            "name": "lugia",
            "power": {
                "initial": 120,
                "damaged": 100
            },
            "movement": {
                "initial": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "one",
                    "br": "one"
                },
                "damaged": {
                    "tl": "one",
                    "t": "one",
                    "tr": "one",
                    "l": "no",
                    "r": "no",
                    "b": "one",
                    "bl": "one",
                    "br": "one"
                }
            }
        },
        "h": {
            "name": "ho-oh",
            "power": {
                "initial": 90,
                "damaged": 120
            },
            "movement": {
                "initial": {
                    "tl": "no",
                    "t": "one",
                    "tr": "no",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                },
                "damaged": {
                    "tl": "no",
                    "t": "one",
                    "tr": "no",
                    "l": "one",
                    "r": "one",
                    "b": "one",
                    "bl": "no",
                    "br": "no"
                }
            }
        }
    };
    static EGG_PIECES = ["e1", "e2", "e3"];
    static EGG_DMG_SEQ = {
        "e1": "e2",
        "e2": "e3",
        "e3": "t"
    };
    static COST_REQUIRED = {
        "h": 3,
        "l": 4
    };
    static LEGEND_PIECES = ["l", "h"];
    static opponentOf(player) {
        return (player == "sente") ? "gote" : "sente";
    }
    static removePieceFromList(list, piece) {
        while (list.indexOf(piece) != -1) {
            list.splice(list.indexOf(piece), 1);
        }
        return list;
    }
    static fromPiece(piece) {
        return new Piece(piece.pokemonNotationLowercase, piece.player, piece.isDamaged, piece.coord, piece.pieceNo);
    }
    static fromPieces(pieces) {
        let result = [];
        for (let i of pieces) {
            result.push(Piece.fromPiece(i));
        }
        return result;
    }
    #pokemonNotationLowercase;
    #player;
    #isDamaged = false;
    #coord = new Coord(-1, -1);
    #isAlive = true;
    #pieceNo;
    constructor(pokemonNotationLowercase, player, isDamaged, coord, pieceNo = -1) {
        this.#pokemonNotationLowercase = pokemonNotationLowercase;
        this.#player = player;
        this.#isDamaged = isDamaged;
        this.#coord = coord;
        this.#pieceNo = pieceNo;
    }
    get pokemonNotationLowercase() {
        return this.#pokemonNotationLowercase;
    }
    set pokemonNotationLowercase(value) {
        this.#pokemonNotationLowercase = value;
    }
    get player() {
        return this.#player;
    }
    set player(value) {
        this.#player = value;
    }
    get isDamaged() {
        return this.#isDamaged;
    }
    set isDamaged(value) {
        if (this.isEgg) {
            return;
        }
        this.#isDamaged = value;
    }
    get coord() {
        return this.#coord;
    }
    set coord(value) {
        this.#coord = value;
    }
    get isAlive() {
        return this.#isAlive;
    }
    set isAlive(value) {
        this.#isAlive = value;
    }
    get pieceNo() {
        return this.#pieceNo;
    }
    set pieceNo(value) {
        this.#pieceNo = value;
    }
    get isDamagedString() {
        return (this.isDamaged) ? "damaged" : "initial";
    }
    get pokemonNotationUppercase() {
        return this.pokemonNotationLowercase.toUpperCase();
    }
    get pokemonNotation() {
        return (this.player == "sente") ? this.pokemonNotationUppercase : this.pokemonNotationLowercase;
    }
    get notation() {
        return (this.pokemonNotation + ((this.isDamaged) ? "d" : ""));
    }
    get name() {
        return Piece.PIECES[this.pokemonNotationLowercase].name;
    }
    get power() {
        return Piece.PIECES[this.pokemonNotationLowercase].power[this.isDamagedString];
    }
    movement(direction) {
        return Piece.PIECES[this.pokemonNotationLowercase].movement[this.isDamagedString][direction.directionName];
    }
    get isLegend() {
        return Piece.LEGEND_PIECES.includes(this.pokemonNotationLowercase);
    }
    get isEgg() {
        return Piece.EGG_PIECES.includes(this.pokemonNotationLowercase);
    }
    get area() {
        return this.areaWhenAt(this.coord);
    }
    get center() {
        return this.centerWhenAt(this.coord);
    }
    centerWhenAt(coord) {
        if (this.isLegend) {
            return new Coord(coord.x + 0.5, coord.y + 0.5);
        }
        else {
            return coord;
        }
    }
    areaWhenAt(coord) {
        if (this.isLegend) {
            return [coord, coord.add(new Direction(0, 1)), coord.add(new Direction(1, 0)), coord.add(new Direction(1, 1))];
        }
        else {
            return [coord];
        }
    }
    occupies(coord) {
        for (let i of this.area) {
            if (i.equals(coord)) {
                return true;
            }
        }
        return false;
    }
    canBePlacedOn(coord) {
        for (let i of this.areaWhenAt(coord)) {
            if (!i.isInBoard)
                return false;
        }
        return true;
    }
    isInSameCoord(piece) {
        return this.coord.equals(piece.coord);
    }
}
