class Board {
    static INIT_CARDS = [0, 0, 20, 30, 40, 70];
    static fromBoard(board: Board) {
        return new Board(Piece.fromPieces(board.pieces), {
            "cost": {
                "sente": board.cost.sente,
                "gote": board.cost.gote
            },
            "ply": board.ply,
            "playerToMove": board.playerToMove,
            "drawnCards": [...board.drawnCards]
        });
    }
    static fromFEN(fen: string) {
        // FEN example: 1 n v e1 c n 1/2 m p m 2/7/7/2 M P M 2/1 C V E1 V N 1 s 002347 0 0 LHlh
        let pieceExp = `(?:[1-7]|(?:[A-Za-z]d?)|(?:[Ee][123]))`;
        let lineExp = `(?:(?:${pieceExp}\\s){0,6}${pieceExp})`;
        let fenExp = `(?<board>(?:${lineExp}\\/){5}${lineExp})\\s(?<player>[sg])\\s(?<cards>[02347]{0,6})\\s(?<costs>[0-9]+\\s[0-9]+)\\s(?<legends>[LHlh]{0,4})`;
        let match = fen.match(new RegExp(fenExp));
        let board = new Board([]);
        if (!match) {
            return board;
        }
        let matchGroups = match.groups!;
        let boardSplit = matchGroups.board.split("/");
        for (let i = 0; i < 6; i++) {
            let lineSplit = boardSplit[i].split(" ");
            let colNo = 0;
            for (let j of lineSplit) {
                if (Number.isNaN(Number(j))) {
                    board.pieces.push(new Piece(
                        <Piece.PokemonNotationLowercase>j.replace("d", "").toLowerCase(),
                        j.toLowerCase() == j ? "gote" : "sente",
                        j.at(-1) == "d",
                        new Coord(i, colNo)
                    ));
                    colNo++;
                } else {
                    colNo += Number(j);
                }
            }
        }
        board.drawnCards = [...this.INIT_CARDS];
        for (let i of matchGroups.cards.split("")) {
            board.drawnCards.splice(board.drawnCards.indexOf(Number(i) * 10), 1);
        }
        if (matchGroups.player == "s") {
            board.playerToMove = "sente";
            board.ply = 0;
        } else {
            board.playerToMove = "gote";
            board.ply = 1;
        }
        board.cost.sente = Number(matchGroups.costs[0]);
        board.cost.gote = Number(matchGroups.costs[1]);
        for (let i of matchGroups.legends.split("")) {
            board.pieces.push(new Piece(
                <Piece.PokemonNotationLowercase>i.toLowerCase(),
                i.toLowerCase() == i ? "gote" : "sente",
                false,
                Coord.LEGEND_COORDS[<keyof typeof Coord.LEGEND_COORDS>i]
            ));
        }
        return board;
    }
    #pieces: Piece[] = [];
    #cost: Cost;
    #ply: number;
    #playerToMove: PlayerName;
    #drawnCards: number[];
    constructor(pieces: Piece[], {
        cost = {
            "sente": 0,
            "gote": 0
        },
        ply = -1,
        playerToMove = "gote",
        drawnCards = []
    }: {
        cost?: {
            "gote": number,
            "sente": number;
        },
        ply?: number,
        playerToMove?: PlayerName,
        drawnCards?: number[];
    } = {}) {
        this.#cost = cost;
        this.#ply = ply;
        this.#playerToMove = playerToMove;
        this.#drawnCards = drawnCards;
        for (let i = 0; i < pieces.length; i++) {
            if (pieces[i].pieceNo == -1) {
                pieces[i].pieceNo = i;
            }
            this.#pieces.push(pieces[i]);
        }
    }
    get pieces() {
        return this.#pieces;
    }
    set pieces(value) {
        this.#pieces = value;
    }
    get cost() {
        return this.#cost;
    }
    set cost(value) {
        this.#cost = value;
    }
    get ply() {
        return this.#ply;
    }
    set ply(value) {
        this.#ply = value;
    }
    get playerToMove() {
        return this.#playerToMove;
    }
    set playerToMove(value) {
        this.#playerToMove = value;
    }
    get drawnCards() {
        return this.#drawnCards;
    }
    set drawnCards(value) {
        this.#drawnCards = value;
    }
    get remainingCards() {
        let arr = [...Board.INIT_CARDS];
        for (let i of this.drawnCards) {
            arr.splice(arr.indexOf(i), 1);
        }
        return arr;
    }
    get turn() {
        return Board.plyToTurn(this.ply);
    }
    get numOfCardsDrawn() {
        return this.drawnCards.length;
    }
    get fen() {
        let result = "";
        let boardArr: string[] = [];
        for (let i = 0; i < 6; i++) {
            let lineArr: string[] = [];
            let empties = 0;
            for (let j = 0; j < 7; j++) {
                let piece = this.at(new Coord(i, j));
                if (piece?.coord.equals(new Coord(i, j))) {
                    if (empties) {
                        lineArr.push(empties.toString());
                        empties = 0;
                    }
                    lineArr.push(piece.notation);
                } else {
                    empties++;
                }
            }
            if (empties) {
                lineArr.push(empties.toString());
            }
            boardArr.push(lineArr.join(" "));
        }
        result = boardArr.join("/");
        result += ` ${this.playerToMove.at(0)}`;
        result += ` ${(this.remainingCards.includes(70) ? this.remainingCards : Board.INIT_CARDS).map((value) => value / 10).join("")}`;
        result += ` ${this.cost.sente} ${this.cost.gote}`;
        result += " ";
        for (let i of ["L", "H", "l", "h"]) {
            let piece = this.getPiecesByNotation(<Piece.PokemonNotationLowercase>i.toLowerCase(), i.toLowerCase() == i ? "gote" : "sente")[0];
            if (piece && !piece.coord.isInBoard) {
                result += i;
            }
        }
        return result;
    }
    get pieceNoAvailable() {
        for (let i = 0; ; i++) {
            if (!this.pieceByNo(i)) {
                return i;
            }
        }
    }
    at(coord: Coord) {
        for (let piece of this.pieces) {
            if (piece.occupies(coord)) {
                return piece;
            }
        }
        return null;
    }
    atArea(coords: Coord[]) {
        let pieceList: Piece[] = [];
        for (let i of coords) {
            if (this.at(i) && !pieceList.includes(this.at(i)!)) {
                pieceList.push(this.at(i)!);
            }
        }
        return pieceList;
    }
    indexOf(piece: Piece) {
        for (let i = 0; i < this.pieces.length; i++) {
            if (this.pieces[i] == piece) {
                return i;
            }
        }
        return -1;
    }
    pieceByNo(pieceNo: number) {
        for (let i of this.pieces) {
            if (i.pieceNo == pieceNo) {
                return i;
            }
        }
        return null;
    }
    killPiece(piece: Piece) {
        this.pieces.splice(this.indexOf(piece), 1);
        piece.isAlive = false;
    }
    nextPlayer() {
        if (this.playerToMove == "sente") {
            this.playerToMove = "gote";
        } else {
            this.playerToMove = "sente";
        }
    }
    isOccupiedByPiecesExcept(area: Coord[], piece: Piece) {
        for (let i of area) {
            if (this.at(i) && this.at(i) != piece) {
                return true;
            }
        }
        return false;
    }
    findLegalMovesFor(piece: Piece, attackOnly = false, firstAttackCoord: Coord | null = null) {
        let destinations: Coord[] = [];
        //Put a Legend piece onto board.
        if (!piece.coord.isInBoard) {
            if (piece.isLegend && this.cost[this.playerToMove] < Piece.COST_REQUIRED[piece.pokemonNotationLowercase as keyof typeof Piece.COST_REQUIRED]) {
                return destinations;
            }
            for (let i = 0; i < 5; i++) {
                for (let j = 0; j < 6; j++) {
                    let tempCoord = new Coord(i, j);
                    if (!this.isOccupiedByPiecesExcept(piece.areaWhenAt(tempCoord), piece)) {
                        destinations.push(new Coord(i, j));
                    }
                }
            }
            return destinations;
        }
        //If piece is already on board...
        for (let direction of Direction.DIRECTIONS) {
            let movement = piece.movement(direction);
            let gridCount = 0;
            if (movement == "one") {
                gridCount = 1;
            } else if (movement == "two") {
                gridCount = 2;
            } else if (movement == "any") {
                gridCount = Infinity;
            }
            let actualDirection = direction;
            if (this.playerToMove == "gote") {
                actualDirection = new Direction(-direction.x, -direction.y);
            }
            for (let i = 1; i <= gridCount; i++) {
                let coordSum: Coord = piece.coord.add(actualDirection.multiply(i));
                if (piece.canBePlacedOn(coordSum)) {
                    //this part needs to be rewritten
                    let areaAtCoordSum = piece.areaWhenAt(coordSum);
                    let region = Piece.removePieceFromList(this.atArea(areaAtCoordSum), piece);
                    if (region.length) {
                        //Pieces can only attack adjacent pieces.
                        if (i > 1) {
                            break;
                        }
                        //If this is a Legend piece's second attack, then the region must contain firstAttackCoord.
                        if (firstAttackCoord && !firstAttackCoord.isIn(areaAtCoordSum)) {
                            break;
                        }
                        //Otherwise perform normal checking.
                        for (let target of region) {
                            if (!piece.isEgg && target.player != piece.player && (!firstAttackCoord || target != this.at(firstAttackCoord))) {
                                //This grid is a target to attack.
                                destinations.push(target.coord);
                            }
                        }
                        //A piece cannot move to a place if there is another piece blocking its way.
                        break;
                    } else if (!attackOnly) {
                        //Piece can move to this place.
                        destinations.push(coordSum);
                    }
                } else {
                    break;
                }
            }
        }
        if (attackOnly && destinations.length) {
            destinations.push(piece.coord);
        }
        return destinations;
    }
    transformCoord(coord: Coord, piece: Piece) {
        if (this.at(coord) && this.at(coord) != piece) {
            return this.at(coord)!.center;
        } else {
            return piece.centerWhenAt(coord);
        }
    }
    getPiecesByNotation(notation: Piece.PokemonNotationLowercase, player: PlayerName) {
        let pieceList: Piece[] = [];
        for (let piece of this.pieces) {
            if (piece.pokemonNotationLowercase == notation && piece.player == player) {
                pieceList.push(piece);
            }
        }
        return pieceList;
    }
    canMoveTo(piece: Piece, coord: Coord) {
        return coord.isIn(this.findLegalMovesFor(piece));
    }
    static plyToTurn(ply: number) {
        return Math.floor((ply + 1) / 2);
    }
    drawCard() {
        if (this.drawnCards.includes(70)) {
            this.drawnCards = [];
        }
        let index = Math.floor(Math.random() * this.remainingCards.length);
        let value = this.remainingCards[index];
        this.drawnCards.push(value);
        return value;
    }
    drawSpecificCard(value: number) {
        if (this.drawnCards.includes(70)) {
            this.drawnCards = [];
        }
        this.drawnCards.push(value);
    }
    endPly() {
        this.nextPlayer();
        this.ply++;
    }
    damage(piece: Piece) {
        if (piece.isEgg) {
            piece.pokemonNotationLowercase = Piece.EGG_DMG_SEQ[piece.pokemonNotationLowercase as keyof typeof Piece.EGG_DMG_SEQ];
            this.cost[piece.player]++;
        } else if (piece.isDamaged) {
            this.killPiece(piece);
            if (!piece.isLegend) {
                this.cost[piece.player]++;
            }
        } else {
            piece.isDamaged = true;
        }
    }
}