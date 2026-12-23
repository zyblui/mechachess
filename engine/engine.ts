class Engine {
    static BOARD_WIDTH = 7;
    static BOARD_HEIGHT = 6;
    static GRID_COUNT = this.BOARD_WIDTH * this.BOARD_HEIGHT;
    static LEGEND_PIECES = ["l", "h", "ld", "hd", "L", "H", "Ld", "Hd"];
    static EGG_PIECES = ["E1", "E2", "E3", "e1", "e2", "e3"];
    static INIT_CARDS: Engine.Card[] = [0, 0, 20, 30, 40, 70];
    static LEGEND_COSTS: {
        [key in Engine.LegendPiece]: number
    } = {
            "l": 4,
            "h": 3,
            "L": 4,
            "H": 3
        };
    static DIRECTIONS: {
        [key in Engine.DirectionName]: Engine.Coord;
    } = {
            "tl": [-1, -1],
            "t": [-1, 0],
            "tr": [-1, 1],
            "l": [0, -1],
            "r": [0, 1],
            "b": [1, 0],
            "bl": [1, -1],
            "br": [1, 1]
        };
    static LEGEND_ATK_DIRECTIONS: {
        [key in Engine.DirectionName]: Engine.Coord[];
    } = {
            "tl": [[-1, -1]],
            "t": [[-1, 0], [-1, 1]],
            "tr": [[-1, 2]],
            "l": [[0, -1], [1, -1]],
            "r": [[0, 2], [1, 2]],
            "b": [[2, 0], [2, 1]],
            "bl": [[2, -1]],
            "br": [[2, 2]]
        };
    static LEGEND_MOVE_DIRECTIONS: {
        [key in Engine.DirectionName]: Engine.Coord[];
    } = {
            "tl": [[-1, -1], [-1, 0], [0, -1]],
            "t": [[-1, 0], [-1, 1]],
            "tr": [[-1, 2], [-1, 1], [0, 2]],
            "l": [[0, -1], [1, -1]],
            "r": [[0, 2], [1, 2]],
            "b": [[2, 0], [2, 1]],
            "bl": [[2, -1], [1, -1], [2, 0]],
            "br": [[2, 2], [1, 2], [2, 1]]
        };
    static OPP_DIR: {
        [key in Engine.DirectionName]: Engine.DirectionName
    } = {
            "tl": "br",
            "t": "b",
            "tr": "bl",
            "l": "r",
            "r": "l",
            "b": "t",
            "bl": "tr",
            "br": "tl"
        };
    static KING_BASE_VALUE = 100;
    static PIECE_VALUES = {
        "p": 8,
        "pd": 3,
        "e1": 14 + Engine.KING_BASE_VALUE,
        "e2": 10.5 + Engine.KING_BASE_VALUE,
        "e3": 7 + Engine.KING_BASE_VALUE,
        "t": 4 + Engine.KING_BASE_VALUE,
        "td": 3.5 + Engine.KING_BASE_VALUE,
        "l": 12,
        "ld": 5,
        "h": 9,
        "hd": 6,
        "m": 4,
        "md": 4.5,
        "n": 7,
        "nd": 3,
        "v": 10,
        "vd": 3.5,
        "c": 10,
        "cd": 3.5
    };
    static GRID_WITH_COST_BONUS: Engine.Grid[] = ["", "e2", "e3", "t", "E2", "E3", "T"];
    static PIECES: {
        [key in Engine.PieceGote]: {
            "power": number,
            "movement": {
                [key in Engine.DirectionName]?: number;
            },
            "next": Engine.PieceGote | "";
        };
    } = {
            "p": {
                "power": 80,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1
                },
                "next": "pd"
            },
            "pd": {
                "power": 60,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1
                },
                "next": ""
            },
            "n": {
                "power": 70,
                "movement": {
                    "tl": 1,
                    "t": 2,
                    "tr": 1,
                    "b": 1
                },
                "next": "nd"
            },
            "nd": {
                "power": 60,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "b": 1
                },
                "next": ""
            },
            "v": {
                "power": 100,
                "movement": {
                    "t": Infinity,
                    "l": Infinity,
                    "r": Infinity,
                    "b": Infinity
                },
                "next": "vd"
            },
            "vd": {
                "power": 70,
                "movement": {
                    "t": 2,
                    "l": 2,
                    "r": 2,
                    "b": 2
                },
                "next": ""
            },
            "e1": {
                "power": 0,
                "movement": {},
                "next": "e2"
            },
            "e2": {
                "power": 0,
                "movement": {
                    "l": 1,
                    "r": 1
                },
                "next": "e3"
            },
            "e3": {
                "power": 0,
                "movement": {
                    "t": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1
                },
                "next": "t"
            },
            "c": {
                "power": 100,
                "movement": {
                    "tl": Infinity,
                    "tr": Infinity,
                    "b": 1,
                    "bl": Infinity,
                    "br": Infinity
                },
                "next": "cd"
            },
            "cd": {
                "power": 70,
                "movement": {
                    "tl": Infinity,
                    "tr": Infinity,
                    "b": 1,
                    "bl": Infinity,
                    "br": Infinity
                },
                "next": ""
            },
            "m": {
                "power": 40,
                "movement": {
                    "t": 1,
                    "bl": 1,
                    "br": 1
                },
                "next": "md"
            },
            "md": {
                "power": 90,
                "movement": {
                    "t": 2,
                    "l": 1,
                    "r": 1,
                    "bl": 2,
                    "br": 2
                },
                "next": ""
            },
            "t": {
                "power": 40,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1,
                    "bl": 1,
                    "br": 1
                },
                "next": "td"
            },
            "td": {
                "power": 70,
                "movement": {
                    "tl": 1,
                    "t": 2,
                    "tr": 1,
                    "l": 2,
                    "r": 2,
                    "b": 2,
                    "bl": 1,
                    "br": 1
                },
                "next": ""
            },
            "l": {
                "power": 120,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "b": 1,
                    "bl": 1,
                    "br": 1
                },
                "next": "ld"
            },
            "ld": {
                "power": 100,
                "movement": {
                    "tl": 1,
                    "t": 1,
                    "tr": 1,
                    "b": 1,
                    "bl": 1,
                    "br": 1
                },
                "next": ""
            },
            "h": {
                "power": 90,
                "movement": {
                    "t": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1
                },
                "next": "hd"
            },
            "hd": {
                "power": 120,
                "movement": {
                    "t": 1,
                    "l": 1,
                    "r": 1,
                    "b": 1
                },
                "next": ""
            }
        };
    static emptyBoard(rows: number, cells: number) {
        let board: Engine.Grid[][] = [];
        for (let i = 0; i < rows; i++) {
            board.push([]);
            for (let j = 0; j < cells; j++) {
                board.at(-1)!.push("");
            }
        }
        return board;
    }
    /**
     * Converts FEN input to an `Engine.Board` object for further analysis.
     */
    static parseFEN(fen: string): Engine.Board {
        let result: Engine.Board = {
            "board": Engine.emptyBoard(6, 7),
            "playerToMove": "s",
            "cards": [],
            "costs": {
                "s": 0,
                "g": 0
            },
            "legends": []

        };
        let splitResult = fen.split(/[\/\s]/);
        let i = 0;
        for (let gridNo = 0; gridNo < this.GRID_COUNT;) {
            if (!Number.isNaN(Number(splitResult[i]))) {
                for (let j = 0; j < Number(splitResult[i]); j++) {
                    result.board[Math.floor(gridNo / this.BOARD_WIDTH)][gridNo % this.BOARD_WIDTH] = "";
                    gridNo++;
                }
            } else {
                result.board[Math.floor(gridNo / this.BOARD_WIDTH)][gridNo % this.BOARD_WIDTH] = <Engine.Grid>splitResult[i];
                gridNo++;
            }
            i++;
        }
        [result.playerToMove, result.cards, result.costs.s, result.costs.g, result.legends] = [
            <Engine.Player>splitResult[i],
            <Engine.Card[]>splitResult[i + 1].split("").map((value) => Number(value) * 10),
            Number(splitResult[i + 2]),
            Number(splitResult[i + 3]),
            <Engine.LegendPiece[]>splitResult[i + 4].split("")
        ];
        return result;
    }
    static moves(board: Engine.Board) {
        let moveList: Engine.Move[] = [];
        // Use a piece already on board
        for (let i = 0; i < this.BOARD_HEIGHT; i++) {
            for (let j = 0; j < this.BOARD_WIDTH; j++) {
                if (board.board[i][j] && this.playerOf(<Engine.Piece>board.board[i][j]) == board.playerToMove) {
                    moveList.push(...this.movesForPiece(board.board, board.cards, [i, j]));
                }
            }
        }
        // Place a legend piece onto board
        for (let legend of board.legends) {
            if (this.playerOf(legend) == board.playerToMove && board.costs[board.playerToMove] >= this.LEGEND_COSTS[legend]) {
                for (let i = 0; i < this.BOARD_HEIGHT - 1; i++) {
                    for (let j = 0; j < this.BOARD_WIDTH - 1; j++) {
                        if ((<Engine.Coord[]>[[i, j], [i, j + 1], [i + 1, j], [i + 1, j + 1]])
                            .every((value) => !this.toAnchor(board.board, value))) {
                            moveList.push({
                                "legend": legend,
                                "to": [i, j],
                                "from": null,
                                "attacks": [],
                                "probList": [{
                                    "cards": [],
                                    "prob": 1
                                }]
                            });
                        }
                    }
                }
            }
        }
        return moveList;
    }
    static playerOf(piece: Engine.Piece) {
        return (piece.at(0)!.toUpperCase() == piece.at(0)) ? "s" : "g";
    }
    /**
     * Returns a list of all valid moves a piece at `coord` can make, in `Engine.Move` format.
     */
    static movesForPiece(gridMat: Engine.Grid[][], cards: Engine.Card[], coord: Engine.Coord) {
        let moveList: Engine.Move[] = [];
        let destinationList = this.destinationsForPiece(gridMat, coord);
        for (let i of destinationList) {
            // Move without attacking
            moveList.push({
                "legend": "",
                "from": coord,
                "to": i,
                "attacks": [],
                "probList": [{
                    "cards": [],
                    "prob": 1
                }]
            });
            // Move and attack
            for (let j of this.attacksForPieceWithCards(gridMat, cards, i, <Engine.Piece>gridMat[coord[0]][coord[1]])) {
                moveList.push({
                    "legend": "",
                    "from": coord,
                    "to": i,
                    "attacks": j.attacks,
                    "probList": j.probList
                });
            }
        }
        // Attack without moving
        for (let j of this.attacksForPieceWithCards(gridMat, cards, coord)) {
            moveList.push({
                "legend": "",
                "from": coord,
                "to": null,
                "attacks": j.attacks,
                "probList": j.probList
            });
        }
        return moveList;
    }
    /**
     * Returns a list of all destination coords a piece with `coord` as its anchor can move to.
     */
    static destinationsForPiece(gridMat: Engine.Grid[][], coord: Engine.Coord) {
        let destinationList: Engine.Coord[] = [];
        let piece = <Engine.Piece>gridMat[coord[0]][coord[1]];
        let pieceData = this.PIECES[<Engine.PieceGote>piece.toLowerCase()];
        let directionName: Engine.DirectionName;
        if (this.isLegend(piece)) {
            for (directionName in pieceData.movement) {
                let destination: Engine.Coord = [
                    coord[0] + this.DIRECTIONS[this.playerOf(piece) == "s" ? directionName : this.OPP_DIR[directionName]][0],
                    coord[1] + this.DIRECTIONS[this.playerOf(piece) == "s" ? directionName : this.OPP_DIR[directionName]][1]
                ];
                if (destination[0] < 0 || destination[1] < 0
                    || destination[0] >= this.BOARD_HEIGHT - 1 || destination[1] >= this.BOARD_HEIGHT - 1) {
                    continue;
                }
                let directionList = this.LEGEND_MOVE_DIRECTIONS[directionName];
                let anchorList = directionList.map((value) => this.toAnchor(gridMat,
                    [
                        coord[0] + value[0],
                        coord[1] + value[1]//FIXME
                    ]
                ));
                if (anchorList.every((value) => !value)) {
                    destinationList.push(destination);
                }
            }
        } else {
            for (directionName in pieceData.movement) {
                let direction = this.DIRECTIONS[this.playerOf(piece) == "s" ? directionName : this.OPP_DIR[directionName]];
                let destination: Engine.Coord = [
                    coord[0] + direction[0],
                    coord[1] + direction[1]
                ];
                if (destination[0] < 0 || destination[1] < 0 || destination[0] >= this.BOARD_HEIGHT || destination[1] >= this.BOARD_HEIGHT) {
                    continue;
                }
                let anchor = this.toAnchor(gridMat, destination);
                if (!anchor) {
                    destinationList.push(destination);
                }
            }
        }
        return destinationList;
    }
    static attacksForPieceWithCards(
        gridMat: Engine.Grid[][],
        cards: Engine.Card[],
        coord: Engine.Coord,
        piece = <Engine.Piece>gridMat[coord[0]][coord[1]]
    ) {
        let result: {
            "attacks": Engine.Coord[],
            "probList": {
                "cards": (Engine.Card | -1)[],
                "prob": number;
            }[];
        }[] = [];
        let defenderCoordsList = this.attacksForPiece(gridMat, coord, piece);
        for (let defenderCoords of defenderCoordsList) {
            result.push({
                "attacks": defenderCoords,
                "probList": this.attackForPieceWithCards(gridMat, cards, coord, piece, defenderCoords)
            });
        }
        return result;
    }
    static attackForPieceWithCards(
        gridMat: Engine.Grid[][],
        cards: Engine.Card[],
        coord: Engine.Coord,
        piece = <Engine.Piece>gridMat[coord[0]][coord[1]],
        defenderCoords: Engine.Coord[]
    ) {
        let result: {
            "cards": (Engine.Card | -1)[],
            "prob": number;
        }[] = [];
        let attacker: Engine.Grid = piece;
        let firstDefender = <Engine.Piece>gridMat[defenderCoords[0][0]][defenderCoords[0][1]];
        if (attacker
            && this.PIECES[<Engine.PieceGote>attacker.toLowerCase()].power
            <= this.PIECES[<Engine.PieceGote>firstDefender.toLowerCase()].power) {
            for (let card of new Set(cards)) {
                let drawnCards: (Engine.Card | -1)[] = [];
                let cardOccurrence = (cards.indexOf(card) != cards.lastIndexOf(card)) ? 2 : 1;
                let attackerPower = this.PIECES[<Engine.PieceGote>attacker.toLowerCase()].power;
                let defenderPower = this.PIECES[<Engine.PieceGote>firstDefender.toLowerCase()].power;
                drawnCards.push(card);
                if (attackerPower + card < defenderPower && !this.PIECES[<Engine.PieceGote>attacker.toLowerCase()].next) {
                    // Attacker dies after attacking the first defender
                    if (defenderCoords.length == 2) {
                        // Legend attacker dies before attacking the second defender
                        drawnCards.push(-1);
                    }
                    result.push({
                        "cards": drawnCards,
                        "prob": cardOccurrence / cards.length
                    });
                } else if (defenderCoords.length == 2) {
                    // Attacker survives after attacking the first defender, but has second defender to attack
                    let tempCards = cards.toSpliced(cards.indexOf(card), 1);
                    if (!tempCards.includes(70)) {
                        tempCards = [...this.INIT_CARDS];
                    }
                    for (let secondCard of new Set(tempCards)) {
                        drawnCards.push(secondCard);
                        result.push({
                            "cards": drawnCards,
                            "prob": cardOccurrence * ((tempCards.indexOf(secondCard) != tempCards.lastIndexOf(secondCard)) ? 2 : 1)
                                / (cards.length * tempCards.length)
                        });
                    }
                } else {
                    // Attacker survives and does not have second defender to attack
                    result.push({
                        "cards": drawnCards,
                        "prob": cardOccurrence / cards.length
                    });
                }
            }
        } else {
            let drawnCards: (Engine.Card | -1)[] = [];
            // Attacker's power is more than defender's
            drawnCards.push(-1);
            if (defenderCoords.length == 2) {
                for (let secondCard of new Set(cards)) {
                    drawnCards.push(secondCard);
                    result.push({
                        "cards": drawnCards,
                        "prob": ((cards.indexOf(secondCard) != cards.lastIndexOf(secondCard)) ? 2 : 1) / cards.length
                    });
                }
            } else {
                result.push({
                    "cards": drawnCards,
                    "prob": 1
                });
            }
        }
        return result;
    }
    /**
     * Returns a list of all attack options for a piece with `coord` as its anchor.
     * 
     * Each option is formatted as a list of target's anchor coords. 
     */
    static attacksForPiece(gridMat: Engine.Grid[][], coord: Engine.Coord, piece = <Engine.Piece>gridMat[coord[0]][coord[1]]) {
        if (Engine.EGG_PIECES.includes(piece)) {
            return [];
        }
        let attackCoordList: Engine.Coord[][] = [];
        let pieceData = this.PIECES[<Engine.PieceGote>piece.toLowerCase()];
        let directionName: Engine.DirectionName;
        if (this.isLegend(piece)) {
            for (directionName in pieceData.movement) {
                let directionList = this.LEGEND_ATK_DIRECTIONS[this.playerOf(piece) == "s" ? directionName : this.OPP_DIR[directionName]];
                if (coord[0] + directionList[0][0] < 0
                    || coord[1] + directionList[0][1] < 0
                    || coord[0] + directionList[0][0] >= this.BOARD_HEIGHT
                    || coord[1] + directionList[0][1] >= this.BOARD_WIDTH
                ) {
                    continue;
                }
                let anchorList = directionList.map((value) => this.toAnchor(gridMat, [
                    coord[0] + value[0],
                    coord[1] + value[1]
                ]));
                let anchorList2: Engine.Coord[] = [];
                anchorList.forEach((value) => (value) ? anchorList2.push(value) : 0);
                if (anchorList2.length == 2 && !(anchorList2[0][0] == anchorList2[1][0] && anchorList2[0][1] == anchorList2[1][1])) {
                    attackCoordList.push(anchorList2, anchorList2.toReversed());
                } else if (anchorList2.length) {
                    attackCoordList.push([anchorList2[0]]);
                }
            }
        } else {
            for (directionName in pieceData.movement) {
                let direction = this.DIRECTIONS[this.playerOf(piece) == "s" ? directionName : this.OPP_DIR[directionName]];
                if (coord[0] + direction[0] < 0
                    || coord[1] + direction[1] < 0
                    || coord[0] + direction[0] >= this.BOARD_HEIGHT
                    || coord[1] + direction[1] >= this.BOARD_WIDTH
                ) {
                    continue;
                }
                let anchor = this.toAnchor(gridMat, [
                    coord[0] + direction[0],
                    coord[1] + direction[1]
                ]);
                if (anchor && this.playerOf(<Engine.Piece>gridMat[anchor[0]][anchor[1]]) != this.playerOf(piece)) {
                    attackCoordList.push([anchor]);
                }
            }
        }
        return attackCoordList;
    }
    static switchPlayerOf(piece: Engine.Piece) {
        return piece.at(0)!.toUpperCase() + piece.slice(1);
    }
    static isLegend(piece: Engine.Piece) {
        return this.LEGEND_PIECES.includes(piece);
    }
    /**
     * Returns the anchor coord of the piece occupying `coord` if `coord` is occupied, or `null` otherwise.
     * 
     * An anchor means the top-left grid of a piece's area.
     * 
     * Can be used to determine whether a coord is occupied.
     */
    static toAnchor(gridMat: Engine.Grid[][], coord: Engine.Coord): Engine.Coord | null {
        if (gridMat[coord[0]] && gridMat[coord[0]][coord[1] - 1]
            && this.isLegend(<Engine.Piece>gridMat[coord[0]][coord[1] - 1])) {
            return [coord[0], coord[1] - 1];
        } else if (gridMat[coord[0] - 1] && gridMat[coord[0] - 1][coord[1] - 1]
            && this.isLegend(<Engine.Piece>gridMat[coord[0] - 1][coord[1] - 1])) {
            return [coord[0] - 1, coord[1] - 1];
        } else if (gridMat[coord[0] - 1] && gridMat[coord[0] - 1][coord[1]]
            && this.isLegend(<Engine.Piece>gridMat[coord[0] - 1][coord[1]])) {
            return [coord[0] - 1, coord[1]];
        } else if (gridMat[coord[0]] && gridMat[coord[0]][coord[1]]) {
            return [coord[0], coord[1]];
        }
        return null;
    }
    /**
     * Returns a probList for SearchNode.
     */
    static performMove(board: Engine.Board, move: Engine.Move) {
        let resultProbList: {
            "board": Engine.Board,
            "prob": number,
            "branches": Engine.SearchNode[];
        }[] = [];
        let resultItem = {
            "board": structuredClone(board),
            "prob": 1,
            "branches": []
        };
        resultItem.board.playerToMove = resultItem.board.playerToMove == "s" ? "g" : "s";
        if (move.legend) {
            // Move a legend piece onto board.
            resultItem.board.board[move.to![0]][move.to![1]] = move.legend;
            resultItem.board.legends.splice(resultItem.board.legends.indexOf(move.legend), 1);
            resultItem.board.costs[this.playerOf(move.legend)] -= this.LEGEND_COSTS[move.legend];
            resultProbList.push(resultItem);
        } else {
            let piece = resultItem.board.board[move.from![0]][move.from![1]];
            let pieceCoord = move.from!;
            if (move.to) {
                // Move a normal piece to its destination.
                resultItem.board.board[move.from![0]][move.from![1]] = "";
                resultItem.board.board[move.to[0]][move.to[1]] = piece;
                pieceCoord = move.to;
            }
            // Perform attack.
            for (let j of move.probList) {
                let tempPiece = piece;
                let tempResult = structuredClone(resultItem);
                for (let i = 0; i < move.attacks.length; i++) {
                    let enemyPiece = tempResult.board.board[move.attacks[i][0]][move.attacks[i][1]];
                    let card = j.cards[i];
                    if (card == 70) {
                        tempResult.board.cards = structuredClone(this.INIT_CARDS);
                    } else if (card != -1) {
                        tempResult.board.cards.splice(tempResult.board.cards.indexOf(card), 1);
                    }
                    let powerDiff = this.PIECES[<Engine.PieceGote>tempPiece.toLowerCase()].power + card - this.PIECES[<Engine.PieceGote>enemyPiece.toLowerCase()].power;
                    if (card == -1 || powerDiff > 0) {
                        let next = this.PIECES[<Engine.PieceGote>enemyPiece.toLowerCase()].next;
                        if (this.GRID_WITH_COST_BONUS.includes(next)) {
                            tempResult.board.costs[this.playerOf(<Engine.Piece>tempResult.board.board[move.attacks[i][0]][move.attacks[i][1]])]++;
                        }
                        tempResult.board.board[move.attacks[i][0]][move.attacks[i][1]] = next;
                    } else if (powerDiff < 0) {
                        let next = this.PIECES[<Engine.PieceGote>tempPiece.toLowerCase()].next;
                        if (this.GRID_WITH_COST_BONUS.includes(next)) {
                            tempResult.board.costs[this.playerOf(<Engine.Piece>tempPiece)]++;
                        }
                        tempResult.board.board[pieceCoord[0]][pieceCoord[1]] = next;
                        tempPiece = tempResult.board.board[pieceCoord[0]][pieceCoord[1]];
                    }
                    if (!tempPiece) {
                        break;
                    }
                }
                tempResult.prob = j.prob;
                resultProbList.push(tempResult);
            }
        }
        return resultProbList;
    }
    static evaluate(gridMat: Engine.Grid[][], player: Engine.Player) {
        let score = 0;
        for (let i = 0; i < this.BOARD_HEIGHT; i++) {
            for (let j = 0; j < this.BOARD_WIDTH; j++) {
                let piece = gridMat[i][j];
                if (piece) {
                    score += ((this.playerOf(piece) == player) ? 1 : -1) * this.PIECE_VALUES[<Engine.PieceGote>piece.toLowerCase()];
                }
            }
        }
        return score;
    }
    static go(board: Engine.Board, depth: number, lines = 1) {
        let initPosition: Engine.SearchNode = {
            "legend": "",
            "from": null,
            "to": null,
            "attacks": [],
            "eval": 0,
            "probList": [{
                "board": board,
                "prob": 1,
                "branches": []
            }]
        };
        this.search(initPosition, depth, board.playerToMove);
        let result: {
            "bestEval": number,
            "lines": {
                "eval": number,
                "continuation": string;
            }[],
            "nodes": number;
        } = {
            "bestEval": initPosition.eval,
            "lines": [],
            "nodes": 0
        };
        initPosition.probList[0].branches.sort((a, b) => b.eval - a.eval);
        for (let i = 0; i < lines; i++) {
            if (!initPosition.probList[0].branches[i]) {
                break;
            }
            result.lines.push({
                "eval": initPosition.probList[0].branches[i].eval,
                "continuation": this.kifuOf(
                    initPosition.probList[0].branches[i].from,
                    initPosition.probList[0].branches[i].to,
                    initPosition.probList[0].branches[i].attacks,
                    initPosition.probList[0].branches[i].legend
                )
            });
        }
        return result;
    }
    static kifuOf(from: Engine.Coord | null, to: Engine.Coord | null, attacks: Engine.Coord[], legend: Engine.LegendPiece | "") {
        let str = "";
        if (from) {
            str += this.coordToStr(from);
        }
        if (to) {
            str += this.coordToStr(to);
        }
        if (legend) {
            str += legend.toLowerCase();
        }
        for (let i of attacks) {
            str += this.coordToStr(i);
        }
        return str;
        // From, to, legend, attacks
    }
    static coordToStr(coord: Engine.Coord) {
        return ["a", "b", "c", "d", "e", "f", "g"][coord[1]] + (6 - coord[0]);
    }
    static search(node: Engine.SearchNode, depth: number, player: Engine.Player, currentDepth = depth) {
        if (currentDepth > 0) {
            for (let i of node.probList) {
                for (let move of this.moves(i.board)) {
                    let probList = this.performMove(i.board, move);
                    let searchNode = {
                        "attacks": move.attacks,
                        "eval": 0,
                        "from": move.from,
                        "legend": move.legend,
                        "to": move.to,
                        "probList": probList,
                    };
                    i.branches.push(searchNode);
                    this.search(searchNode, depth, player, currentDepth - 1);
                }
            }
            node.eval = node.probList
                .map((value) => value.prob * Math[(player == value.board.playerToMove) ? "max" : "min"](
                    ...value.branches.map((value2) => value2.eval)
                ))
                .reduce((prev, next) => prev + next);
            if (currentDepth < depth) {
                node.probList = [];
            }
        } else {
            node.eval = node.probList
                .map((value) => value.prob * this.evaluate(value.board.board, player))
                .reduce((prev, next) => prev + next);
        }
    }
}
namespace Engine {
    export interface Board {
        "board": Grid[][],
        "cards": Card[],
        "playerToMove": Player,
        "legends": LegendPiece[],
        "costs": {
            "s": number,
            "g": number;
        };
    }
    export type Card = 0 | 20 | 30 | 40 | 70;
    export type LegendPieceGote = "l" | "h";
    export type LegendPieceSente = Uppercase<LegendPieceGote>;
    export type LegendPiece = LegendPieceSente | LegendPieceGote;
    export type EggPieceLetter = "E" | "e";
    export type EggPieceStage = "1" | "2" | "3";
    export type EggPiece = `${EggPieceLetter}${EggPieceStage}`;
    export type EggPieceGote = `e${EggPieceStage}`;
    export type EggPieceSente = `E${EggPieceStage}`;
    export type PkmnGote = "p" | "m" | "n" | "v" | "c" | "t" | LegendPieceGote;
    export type PkmnSente = Uppercase<PkmnGote>;
    export type Pkmn = PkmnGote | PkmnSente;
    export type PieceGote = PkmnGote | `${PkmnGote}d` | EggPieceGote;
    export type PieceSente = Uppercase<PieceGote>;
    export type Piece = Pkmn | `${Pkmn}d` | EggPiece;
    export type Grid = Piece | "";
    export type Player = "s" | "g";
    export type Coord = [number, number];
    export interface Move {
        "legend": LegendPiece | "";
        "from": Coord | null,
        "to": Coord | null,
        "attacks": Coord[],
        "probList": {
            "cards": (Card | -1)[],
            "prob": number;
        }[];
    };
    export interface SearchNode {
        "legend": LegendPiece | "";
        "from": Coord | null,
        "to": Coord | null,
        "attacks": Coord[],
        "eval": number,
        "probList": {
            "board": Board,
            "prob": number,
            "branches": SearchNode[];
        }[];
    }
    export type DirectionName = "tl" | "t" | "tr" | "l" | "r" | "b" | "bl" | "br";
}
// FEN example: 1 n v e1 c n 1/2 m p m 2/7/7/2 M P M 2/1 C V E1 V N 1 s 002347 0 0 LHlh