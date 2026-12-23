class Game {
    #kifu: Kifu;
    #index: number[] = [];
    #ui: UI;
    #isAttacking: boolean = false;
    #isAttackingSecond: boolean = false;
    #startingCoord: Coord | null = null;
    #initBoard: Board;
    constructor(uiRoot: HTMLElement, board: Board) {
        this.#ui = new UI(uiRoot);
        this.#initBoard = board;
        this.#kifu = new Kifu(board);
        for (let piece of board.pieces) {
            this.placePiece(piece);
        }
        this.#ui.root.querySelector(".pieces")!.addEventListener("click", () => {
            this.clearChoice();
        });
        this.#ui.initSVG();
        this.#ui.root.querySelector(".reset")!.addEventListener("click", () => {
            this.reset();
        });
        for (let i of this.#ui.root.querySelectorAll<HTMLButtonElement>(".place-card")) {
            i.addEventListener("click", () => {
                if (i.dataset.for != "0") {
                    if ((this.currentBoard.remainingCards.includes(70) ? this.currentBoard.remainingCards : Board.INIT_CARDS).includes(Number(i.dataset.for))) {
                        this.currentBoard.drawSpecificCard(Number(i.dataset.for));
                    } else {
                        this.currentBoard.drawnCards.splice(this.currentBoard.drawnCards.indexOf(Number(i.dataset.for)), 1);
                    }
                } else {
                    let zeroCount = (this.currentBoard.remainingCards.includes(70) ? this.currentBoard.remainingCards : Board.INIT_CARDS)
                        .reduce((prev, cur) => prev + Number(cur == 0), 0);
                    switch (zeroCount) {
                        case 0:
                        case 1:
                            this.currentBoard.drawnCards.splice(this.currentBoard.drawnCards.indexOf(0), 1);
                            break;
                        case 2:
                            this.currentBoard.drawSpecificCard(0);
                            this.currentBoard.drawSpecificCard(0);
                    }
                }
                this.reset(this.currentBoard);
            });
        }
        for (let i of this.#ui.root.querySelectorAll<HTMLButtonElement>(".place-piece")) {
            i.addEventListener("click", () => {
                this.ui.deleteDots();
                if (i.classList.contains("selected")) {
                    i.classList.remove("selected");
                } else {
                    this.#ui.root.querySelector(".place-piece.selected")?.classList.remove("selected");
                    i.classList.add("selected");
                    if (i.dataset.for == "mov") {
                        for (let piece of this.currentBoard.pieces) {
                            this.ui.placeDot(piece.center).addEventListener("click", (e) => {
                                e.stopPropagation();
                                this.ui.deleteDots();
                                let destinations: Coord[] = [];
                                for (let m = 0; m < ((piece.isLegend) ? 5 : 6); m++) {
                                    for (let n = 0; n < ((piece.isLegend) ? 6 : 7); n++) {
                                        destinations.push(new Coord(m, n));
                                    }
                                }
                                for (let destination of destinations) {
                                    this.ui.placeDot(piece.centerWhenAt(destination)).addEventListener("click", () => {
                                        this.currentBoard.atArea(piece.areaWhenAt(destination)).forEach((v) => {
                                            if (v != piece) {
                                                this.currentBoard.pieces.splice(this.currentBoard.indexOf(v), 1);
                                            }
                                        });
                                        piece.coord = destination;
                                        this.reset(this.currentBoard);
                                        this.ui.deleteDots();
                                        i.classList.remove("selected");
                                    });
                                }
                            });
                        }
                    } else if (i.dataset.for == "") {
                        for (let piece of this.currentBoard.pieces) {
                            this.ui.placeDot(piece.center).addEventListener("click", () => {
                                this.currentBoard.killPiece(piece);
                                this.reset(this.currentBoard);
                                this.ui.deleteDots();
                                i.classList.remove("selected");
                            });
                        }
                    } else {
                        let piece = new Piece(
                            <Piece.PokemonNotationLowercase>i.dataset.for!.replace("d", "").toLowerCase(),
                            i.dataset.for!.toLowerCase() == i.dataset.for ? "gote" : "sente",
                            i.dataset.for!.at(-1) == "d",
                            new Coord(-1, -1)
                        );
                        let destinations: Coord[] = [];
                        for (let m = 0; m < ((piece.isLegend) ? 5 : 6); m++) {
                            for (let n = 0; n < ((piece.isLegend) ? 6 : 7); n++) {
                                destinations.push(new Coord(m, n));
                            }
                        }
                        for (let destination of destinations) {
                            this.ui.placeDot(piece.centerWhenAt(destination)).addEventListener("click", () => {
                                piece.pieceNo = this.currentBoard.pieceNoAvailable;
                                piece.coord = destination;
                                this.currentBoard.atArea(piece.area).forEach((v) => this.currentBoard.pieces.splice(this.currentBoard.indexOf(v), 1));
                                this.currentBoard.pieces.push(piece);
                                this.placePiece(piece);
                                this.reset(this.currentBoard);
                                this.ui.deleteDots();
                                i.classList.remove("selected");
                            });
                        }
                    }
                }
            });
        }
        this.#ui.root.querySelector(".import-pgn")!.addEventListener("input", () => {
            let reader = new FileReader();
            reader.addEventListener("loadend", () => {
                this.parsePGN(<string>reader.result);
            });
            reader.readAsText(this.#ui.root.querySelector<HTMLInputElement>(".import-pgn")!.files![0]);
        });
        this.#ui.root.querySelector(".fen")!.addEventListener("change", () => {
            this.reset(Board.fromFEN(this.#ui.root.querySelector<HTMLInputElement>(".fen")!.value));
        });
        this.#ui.root.querySelector(".player-to-move")!.addEventListener("input", () => {
            this.currentBoard.playerToMove = <PlayerName>this.#ui.root.querySelector<HTMLSelectElement>(".player-to-move")!.value;
            this.reset(this.currentBoard);
        });
        this.#ui.root.querySelector(".comment")!.addEventListener("input", () => {
            this.prevKifu.comment = this.#ui.root.querySelector<HTMLTextAreaElement>(".comment")!.value;
            this.renderKifu();
        });
        for (let i of this.#ui.root.querySelectorAll<HTMLButtonElement>(".annotation-btn")) {
            i.addEventListener("click", () => {
                if (this.prevKifu.annotation == i.dataset.for) {
                    this.prevKifu.annotation = "";
                    i.classList.remove("selected");
                } else {
                    this.prevKifu.annotation = i.dataset.for as Kifu.Annotation;
                    this.#ui.root.querySelector<HTMLButtonElement>(".annotation-btn.selected")?.classList.remove("selected");
                    i.classList.add("selected");
                }
                this.renderKifu();
            });
        }
        this.#ui.root.querySelectorAll(".event,.site,.date,.round,.name,.elo,.result").forEach((value) => value.addEventListener("input", () => {
            this.renderKifu();
        }));
        this.#ui.root.querySelector(".save-pgn")!.addEventListener("click", () => {
            let blob = new Blob([this.#ui.root.querySelector<HTMLTextAreaElement>(".pgn-preview")!.value], {
                type: "application/vnd.chess-pgn"
            });
            let blobURL = URL.createObjectURL(blob);
            let e = document.createElement("a");
            e.download = "notation.pgn";
            e.href = blobURL;
            e.click();
        });
        this.#ui.root.querySelector(".nav-init")!.addEventListener("click", () => {
            this.index = [];
            this.index.push(this.kifu.kifuByIndex(this.index).continuation.length - 1);
            this.renderKifu();
            this.renderBoard();
        });
        this.#ui.root.querySelector(".nav-prev")!.addEventListener("click", () => {
            this.index = this.index.slice(0, -2);
            this.index.push(this.kifu.kifuByIndex(this.index).continuation.length - 1);
            this.renderKifu();
            this.renderBoard();
        });
        this.#ui.root.querySelector(".nav-next")!.addEventListener("click", () => {
            this.index = this.index.slice(0, -1);
            if (this.currentKifu.continuation.length > 1) {
                this.index.push(0);
            }
            this.index.push(this.kifu.kifuByIndex(this.index).continuation.length - 1);
            this.renderKifu();
            this.renderBoard();
        });
        this.#ui.root.querySelector(".nav-last")!.addEventListener("click", () => {
            this.index = this.index.slice(0, -1);
            while (this.currentKifu.continuation.length > 1) {
                this.index.push(0);
            }
            this.index.push(this.kifu.kifuByIndex(this.index).continuation.length - 1);
            this.renderKifu();
            this.renderBoard();
        });
        this.endPly();
    }
    get kifu() {
        return this.#kifu;
    }
    set kifu(value) {
        this.#kifu = value;
    }
    get index() {
        return this.#index;
    }
    set index(value) {
        this.#index = value;
    }
    get ui() {
        return this.#ui;
    }
    set ui(value) {
        this.#ui = value;
    }
    get isAttacking() {
        return this.#isAttacking;
    }
    set isAttacking(value) {
        this.#isAttacking = value;
    }
    get isAttackingSecond() {
        return this.#isAttackingSecond;
    }
    set isAttackingSecond(value) {
        this.#isAttackingSecond = value;
    }
    get startingCoord() {
        return this.#startingCoord;
    }
    set startingCoord(value) {
        this.#startingCoord = value;
    }
    get initBoard() {
        return this.#initBoard;
    }
    set initBoard(value) {
        this.#initBoard = value;
    }
    get currentKifu() {
        return this.kifu.kifuByIndex(this.index);
    }
    get currentBoard() {
        return this.currentKifu.board;
    }
    get prevKifu() {
        return this.kifu.kifuByIndex(this.index.toSpliced(-1, 1));
    }
    get prevBoard() {
        return this.prevKifu.board;
    }
    parsePGN(text: string) {
        let games: string[][] = [];
        let game: string[] = [];
        let isStartOfMain = false;
        for (let line of text.split("\n")) {
            if (!line) {
                continue;
            }
            if (line[0] == "[" && isStartOfMain) {
                games.push([...game]);
                game = [];
                isStartOfMain = false;
            } else if (line[0] != "[") {
                isStartOfMain = true;
            }
            game.push(line);
        }
        games.push([...game]);
        let main = games[0].at(-1)!;
        let kifu = new Kifu(this.initBoard);
        this.parsePGNMain(main, kifu);
        this.kifu = kifu;
        for (let i of games[0]) {
            let match = i.match(/^\[(?<key>.*?)\s"(?<value>.*?)"\]$/);
            if (match) {
                switch (match.groups!.key) {
                    case "Event":
                        this.ui.root.querySelector<HTMLInputElement>(".event")!.value = match.groups!.value;
                        break;
                    case "Site":
                        this.ui.root.querySelector<HTMLInputElement>(".site")!.value = match.groups!.value;
                        break;
                    case "Date":
                        this.ui.root.querySelector<HTMLInputElement>(".date")!.value = match.groups!.value.replace(/([0-9]{4})-([0-9]{2})-([0-9]{2})/, "$1/$2/$3");
                        break;
                    case "Round":
                        this.ui.root.querySelector<HTMLInputElement>(".round")!.value = match.groups!.value;
                        break;
                    case "Sente":
                        this.ui.root.querySelector<HTMLInputElement>(".name.sente")!.value = match.groups!.value;
                        break;
                    case "Gote":
                        this.ui.root.querySelector<HTMLInputElement>(".name.gote")!.value = match.groups!.value;
                        break;
                    case "SenteElo":
                        this.ui.root.querySelector<HTMLInputElement>(".elo.sente")!.value = match.groups!.value;
                        break;
                    case "GoteElo":
                        this.ui.root.querySelector<HTMLInputElement>(".elo.gote")!.value = match.groups!.value;
                        break;
                    case "Result":
                        this.ui.root.querySelector<HTMLSelectElement>(".result")!.value = match.groups!.value;
                        break;
                }
            }
        }
        this.renderBoard();
        this.renderKifu();
    }
    parsePGNMain(text: string, kifu: Kifu) {
        const moveExp = `(?:[PNVCMTLH]|(?:E[1-3]))(?:@?[a-g][1-6])?(?:x[a-g][1-6](?:(?:=d)|=)?(?:\\([0-9]+\\))?){0,2}`;
        const moveWithAnnotationExp = `(?:${moveExp}[?!]{0,2})`;
        const moveWithTurnNumberExp = `(?:[0-9]+(?:\\.|(?:\\.\\.\\.))\\s)?${moveWithAnnotationExp}`;
        const moveWithCommentExp = `${moveWithTurnNumberExp}(?:\\s\\{.*?})?`;
        const movesWithCommentExp = `${moveWithCommentExp}(?:\\s${moveWithCommentExp})*`;
        const moveWithVariationExp = `(?<main>${moveWithCommentExp})(?<branches>(?:\\s\\(${movesWithCommentExp}\\))*)(?<restOfMain>(?:\\s${movesWithCommentExp})?)`;
        let matchGroups = text.match(new RegExp(moveWithVariationExp))!.groups!;
        let main = matchGroups.main + matchGroups.restOfMain;
        let branches = [main, ...[...matchGroups.branches.matchAll(new RegExp(`\\s\\((${movesWithCommentExp})\\)`, "g"))].map((v) => v[1])];
        for (let i of branches) {
            let tempKifu = new Kifu(Board.fromBoard(kifu.board));
            this.parseMove(i.match(new RegExp(moveWithCommentExp))![0], tempKifu);
            tempKifu.board.ply = kifu.board.ply + 1;
            kifu.continuation.push(tempKifu);
            let nextMoves = i.replace(new RegExp(`${moveWithCommentExp}\\s?`), "");
            if (!nextMoves) {
                tempKifu.continuation.push(new Kifu(Board.fromBoard(tempKifu.board)));
                continue;
            }
            this.parsePGNMain(nextMoves, tempKifu);
        }
        kifu.continuation.push(new Kifu(Board.fromBoard(kifu.board)));
    }
    parseMove(moveStr: string, kifu: Kifu) {
        let exp = /(?<piece>[PNVCMTLH]|(?:E[1-3]))(?<pos>(?:[a-g]|[1-6])?)(?<at>@?)(?<move>(?:[a-g][1-6])?)(?<attacks>(?:x[a-g][1-6](?:(?:=d)|=)?(?:\([0-9]+\))?){0,2})(?:\s\{(?<comment>.*?)\})?$/;
        let matchGroups = moveStr.match(exp)!.groups!;
        let attacksStr = matchGroups.attacks;
        let attacks = [...attacksStr.matchAll(/x([a-g][1-6](?:(?:=d)|=)?(?:\([0-9]+\))?)/g)].map((v) => v[1]);
        let pieces = kifu.board.getPiecesByNotation(<Piece.PokemonNotationLowercase>matchGroups.piece.toLowerCase(), kifu.board.playerToMove);
        let piece: Piece = pieces[0];
        if (pieces.length > 1) {
            let conflictPieces: Piece[] = [];
            for (let i of pieces) {
                if (kifu.board.canMoveTo(i, Coord.fromKifu(matchGroups.move || attacks[0].match(/[a-g][1-6]/)![0]))) {
                    conflictPieces.push(i);
                }
            }
            if (conflictPieces.length == 1) {
                piece = conflictPieces[0];
            } else {
                for (let i of conflictPieces) {
                    if ((Coord.LETTERS.includes(matchGroups.pos) && i.coord.kifuLetter == matchGroups.pos)
                        || (!Coord.LETTERS.includes(matchGroups.pos) && i.coord.kifuNumber == Number(matchGroups.pos))) {
                        piece = i;
                        break;
                    }
                }
            }
        }
        kifu.pokemon = piece.pokemonNotationLowercase;
        kifu.startCoord = Coord.fromCoord(piece.coord);
        if (matchGroups.at) {
            kifu.board.cost[kifu.board.playerToMove] -= Piece.COST_REQUIRED[piece.pokemonNotationLowercase as keyof typeof Piece.COST_REQUIRED];
        }
        if (matchGroups.move) {
            kifu.moveTo = Coord.fromKifu(matchGroups.move);
            piece.coord = Coord.fromCoord(kifu.moveTo);
        }
        for (let i of attacks) {
            let attackMatchGroups = i.match(/(?<target>[a-g][1-6])(?<result>(?:(?:=d)|=)?)(?:\((?<card>[0-9]+)\))?/)!.groups!;
            kifu.addAttack(Coord.fromKifu(attackMatchGroups.target), Number(attackMatchGroups.card || -1));
            if (attackMatchGroups.result == "=d") {
                kifu.board.damage(piece);
            } else if (attackMatchGroups.result != "=") {
                kifu.board.damage(kifu.board.at(Coord.fromKifu(attackMatchGroups.target))!);
            }
            if (attackMatchGroups.card) {
                kifu.board.drawSpecificCard(Number(attackMatchGroups.card));
            }
        }
        kifu.comment = matchGroups.comment || "";
        kifu.board.playerToMove = Piece.opponentOf(kifu.board.playerToMove);
        console.log(kifu.board);
    }
    reset(board = this.initBoard) {
        board.ply = 1;
        this.kifu = new Kifu(board);
        this.index = [];
        this.kifuNextPly();
        this.renderKifu();
        this.renderBoard();
    }
    pieceOnClick(e: PointerEvent, piece: Piece) {
        let tempPiece = this.currentBoard.pieceByNo(piece.pieceNo)!;
        if (tempPiece.player != this.currentBoard.playerToMove) {
            return;
        }
        e.stopPropagation();
        if (this.isAttacking) {
            return;
        }
        if (this.startingCoord?.equals(tempPiece.coord)) {
            this.clearChoice();
            return;
        } else {
            this.clearChoice();
        }
        this.startingCoord = tempPiece.coord;
        this.ui.placeGridHighlightFor(tempPiece.coord, tempPiece.isLegend, tempPiece.player);
        for (let i of this.currentBoard.findLegalMovesFor(tempPiece)) {
            this.ui.placeDot(this.currentBoard.transformCoord(i, tempPiece)).addEventListener("click", (e) => {
                e.stopPropagation();
                this.movePiece(tempPiece, i);
            });
        };
    }
    clearChoice() {
        if (this.isAttacking) {
            return;
        }
        this.startingCoord = new Coord(-1, -1);
        this.ui.deleteDots();
        this.ui.deleteGridHighlights(this.currentBoard.playerToMove);
    }
    damage(piece: Piece) {
        this.currentBoard.damage(piece);
        this.renderBoard();
    }
    placePiece(piece: Piece) {
        this.ui.placePiece(piece).addEventListener("click", (e) => {
            this.pieceOnClick(e, piece);
        });
    }
    changePiece(piece: Piece) {
        this.ui.changePiece(piece.coord, piece).addEventListener("click", (e) => {
            this.pieceOnClick(e, piece);
        });
    }
    movePiece(piece: Piece, coord: Coord) {
        this.ui.deleteDots();
        this.ui.deleteGridHighlights(Piece.opponentOf(piece.player));
        //Forfeit attack.
        if (piece.coord.equals(coord)) {
            this.endPly();
            return;
        }
        if (!this.isAttacking) {
            this.currentKifu.pokemon = piece.pokemonNotationLowercase;
            this.currentKifu.startCoord = Coord.fromCoord(piece.coord);
        }
        //Attack.
        if (this.currentBoard.at(coord) && this.currentBoard.at(coord) != piece) {
            this.ui.placeGridHighlightFor(coord, this.currentBoard.at(coord)!.isLegend, piece.player);
            this.attack(piece, this.currentBoard.at(coord)!);
            if (piece.isAlive && piece.isLegend && !this.isAttackingSecond) {
                //Legend pieces can attack two pieces at once.
                this.isAttackingSecond = true;
                this.placeDotsForAttacks(piece, coord);
            } else {
                this.endPly();
            }
            return;
        }
        //Simply move.
        this.ui.placeGridHighlightFor(coord, piece.isLegend, piece.player);
        this.ui.movePiece(piece, coord);
        this.currentKifu.moveTo = coord;
        if (!piece.coord.isInBoard) {
            //If a legend piece moves into board...
            piece.coord = coord;
            this.currentBoard.cost[this.currentBoard.playerToMove] -= Piece.COST_REQUIRED[piece.pokemonNotationLowercase as keyof typeof Piece.COST_REQUIRED];
            this.ui.updateCost(this.currentBoard.playerToMove, this.currentBoard.cost[this.currentBoard.playerToMove]);
            this.endPly();
            return;
        }
        piece.coord = coord;
        //After moving, check if there are available attacks.
        this.placeDotsForAttacks(piece);
    }
    drawCard() {
        if (this.currentBoard.drawnCards.includes(70)) {
            this.ui.removeCards();
        }
        let value = this.currentBoard.drawCard();
        this.ui.drawCard(value);
        return value;
    }
    placeDotsForAttacks(piece: Piece, firstAttackCoord: Coord | null = null) {
        this.isAttacking = true;
        let legalMoves = this.currentBoard.findLegalMovesFor(piece, true, firstAttackCoord);
        if (!legalMoves.length) {
            this.endPly();
            return;
        }
        for (let i of legalMoves) {
            this.ui.placeDot(this.currentBoard.transformCoord(i, piece)).addEventListener("click", (e) => {
                e.stopPropagation();
                this.movePiece(piece, i);
            });
        };
    }
    attack(attacker: Piece, defender: Piece) {
        if (attacker.power > defender.power) {
            this.currentKifu.addAttack(defender.coord, -1);
            this.damage(defender);
        } else {
            let value = this.drawCard();
            this.currentKifu.addAttack(defender.coord, value);
            if (attacker.power + value > defender.power) {
                this.damage(defender);
            } else if (attacker.power + value < defender.power) {
                this.damage(attacker);
            }
        }
    }
    endPly() {
        this.isAttacking = false;
        this.isAttackingSecond = false;
        this.startingCoord = null;
        this.currentBoard.endPly();
        this.kifuNextPly();
        this.renderKifu();
        this.renderBoard();
        if (this.currentBoard.playerToMove == this.ui.root.querySelector<HTMLSelectElement>(".engine-role")!.value) {
            let depth = Number(this.ui.root.querySelector<HTMLInputElement>(".depth")!.value);
            let value = EngineMgr.go(this.currentBoard, depth);
            console.log(value);
            console.log(value.lines[0].continuation);
        }
    }
    kifuNextPly() {
        this.currentKifu.continuation.push(new Kifu(Board.fromBoard(this.currentBoard)));
        if (this.index.length) {
            this.prevKifu.continuation.push(new Kifu(Board.fromBoard(this.prevBoard)));
        }
        this.index.push(0);
    }
    kifuToStr(index: number[]) {
        let tempKifu = this.kifu.kifuByIndex(index);
        let str = "";
        if (!tempKifu.pokemon) {
            return str;
        }
        str += tempKifu.pokemon.toUpperCase();
        let prevBoard = this.kifu.kifuByIndex(index.toSpliced(-1, 1)).board;
        let piece = prevBoard.at(this.kifu.kifuByIndex(index).startCoord!)!;
        let conflictPieces: Piece[] = [];
        for (let i of prevBoard.getPiecesByNotation(piece.pokemonNotationLowercase, piece.player)) {
            if (i != piece && prevBoard.canMoveTo(i, tempKifu.moveTo || tempKifu.attacks[0].coord)) {
                conflictPieces.push(i);
            }
        }
        for (let i of conflictPieces) {
            if (i.coord.y == piece.coord.y) {
                str += tempKifu.startCoord!.kifuLetter;
            }
        }
        for (let i of conflictPieces) {
            if (i.coord.x == piece.coord.x) {
                str += tempKifu.startCoord!.kifuNumber;
            }
        }
        if (tempKifu.moveTo) {
            if (!piece.coord.isInBoard) {
                str += "@";
            }
            str += tempKifu.moveTo.kifu;
        }
        for (let i of tempKifu.attacks) {
            str += `x${i.coord.kifu}`;
            if (i.card != -1) {
                if (piece.power + i.card == prevBoard.at(i.coord)!.power) {
                    str += "=";
                }
                if (piece.power + i.card < prevBoard.at(i.coord)!.power) {
                    str += "=d";
                }
                str += `(${i.card})`;
            }
        }
        return str;
    }
    static indexEqual(index1: number[], index2: number[]) {
        if (index1.length != index2.length) {
            return false;
        }
        for (let i = 0; i < index1.length; i++) {
            if (index1[i] != index2[i]) {
                return false;
            }
        }
        return true;
    }
    renderKifuIn(index: number[]) {
        let nodeList: (string | Node)[] = [];
        let tempKifu = this.kifu.kifuByIndex(index);
        if (tempKifu.continuation.length <= 1) {
            return nodeList;
        }
        for (let i = 0; i < tempKifu.continuation.length - 1; i++) {
            let branchNodeList: (string | Node)[] = [];
            if (tempKifu.board.playerToMove == "sente") {
                branchNodeList.push(UI.turnNumber(index.length / 2 + 1));
            } else if (i > 0 || !index.length || (index.at(-1)! == 0 && this.kifu.kifuByIndex(index.slice(0, -1)).continuation.length > 2) || tempKifu.comment) {
                branchNodeList.push(UI.turnNumber(Math.floor(index.length / 2) + 1, true));
            }
            let kifuDiv = UI.generateKifu(this.kifuToStr([...index, i]), tempKifu.continuation[i].annotation);
            kifuDiv.dataset.index = [...index, i].join(",");
            kifuDiv.addEventListener("click", () => {
                this.index = [...index, i, this.kifu.kifuByIndex([...index, i]).continuation.length - 1];
                this.renderKifu();
                this.renderBoard();
            });
            branchNodeList.push(kifuDiv);
            if (tempKifu.continuation[i].comment) {
                branchNodeList.push(UI.commentText(tempKifu.continuation[i].comment));
            }
            if (i > 0) {
                branchNodeList.push(...this.renderKifuIn([...index, i]));
                let commentDiv = UI.comment();
                commentDiv.append(...branchNodeList);
                nodeList.push(commentDiv);
            } else {
                nodeList.push(...branchNodeList);
            }
        }
        nodeList.push(...this.renderKifuIn([...index, 0]));
        return nodeList;
    }
    renderKifu() {
        this.ui.root.querySelector(".notation")!.replaceChildren(...this.renderKifuIn([]));
        let tempIndex: number[] = [];
        while (this.kifu.kifuByIndex(tempIndex).continuation.length > 1) {
            tempIndex.push(0);
        }
        let tempBoard = this.kifu.kifuByIndex(tempIndex).board;
        if (!(tempBoard.getPiecesByNotation("t", "sente").length
            || tempBoard.getPiecesByNotation("e1", "sente").length
            || tempBoard.getPiecesByNotation("e2", "sente").length
            || tempBoard.getPiecesByNotation("e3", "sente").length)) {
            this.ui.root.querySelector<HTMLSelectElement>(".result")!.value = "0-1";
        } else if (!(tempBoard.getPiecesByNotation("t", "gote").length
            || tempBoard.getPiecesByNotation("e1", "gote").length
            || tempBoard.getPiecesByNotation("e2", "gote").length
            || tempBoard.getPiecesByNotation("e3", "gote").length)) {
            this.ui.root.querySelector<HTMLSelectElement>(".result")!.value = "1-0";
        }
        if (this.ui.root.querySelector<HTMLSelectElement>(".result")!.value != "*") {
            this.ui.root.querySelector(".notation")!.append(UI.result(this.ui.root.querySelector<HTMLSelectElement>(".result")!.value));
        }
        for (let i of this.ui.root.querySelectorAll<HTMLDivElement>(".kifu")) {
            if (Game.indexEqual(Game.indexFromElement(i), this.index.toSpliced(-1, 1))) {
                i.classList.add("current-kifu");
            } else {
                i.classList.remove("current-kifu");
            }
        }
        this.ui.updatePGNPreview(this.pgn);
    }
    renderBoard() {
        for (let i of this.ui.root.querySelectorAll<SVGSVGElement>(`.pieces .piece`)) {
            if (!this.currentBoard.pieceByNo(Number(i.dataset.no))) {
                i.parentElement!.remove();
            }
        }
        for (let i of this.currentBoard.pieces) {
            let pieceElement = this.ui.root.querySelector<SVGSVGElement>(`.piece[data-no="${i.pieceNo}"]`);
            if (pieceElement) {
                this.ui.movePieceFromCoord(Coord.fromElement(pieceElement), i.coord);
                this.changePiece(i);
            } else {
                this.placePiece(i);
            }
        }
        this.ui.updateCosts(this.currentBoard.cost);
        this.ui.removeCards();
        for (let i of this.currentBoard.drawnCards) {
            this.ui.drawCard(i);
        }
        this.ui.root.querySelector<HTMLTextAreaElement>(".comment")!.value = this.prevKifu.comment;
        for (let i of document.querySelectorAll<HTMLButtonElement>(".annotation-btn")) {
            if (i.dataset.for == this.prevKifu.annotation) {
                i.classList.add("selected");
            } else {
                i.classList.remove("selected");
            }
        }
        for (let i of this.#ui.root.querySelectorAll<HTMLButtonElement>(".place-card")) {
            if ((this.currentBoard.remainingCards.includes(70) ? this.currentBoard.remainingCards : Board.INIT_CARDS).includes(Number(i.dataset.for))) {
                i.classList.add("selected");
            } else {
                i.classList.remove("selected");
            }
        }
        this.ui.root.querySelector<HTMLInputElement>(".fen")!.value = this.currentBoard.fen;
        this.ui.root.querySelector<HTMLSelectElement>(".player-to-move")!.value = this.currentBoard.playerToMove;
    }
    static indexFromElement(element: HTMLElement) {
        let result = element.dataset.index!.split(",");
        let result2: number[] = [];
        for (let i of result) {
            result2.push(Number(i));
        }
        return result2;
    }
    get pgn() {
        let str = "";
        str += `[Game "Pokemon Battle Chess"]\n`;
        str += `[Event "${this.ui.root.querySelector<HTMLInputElement>(".event")!.value}"]\n`;
        str += `[Site "${this.ui.root.querySelector<HTMLInputElement>(".site")!.value}"]\n`;
        str += `[Date "${this.ui.root.querySelector<HTMLInputElement>(".date")!.value}"]\n`;
        str += `[Round "${this.ui.root.querySelector<HTMLInputElement>(".round")!.value}"]\n`;
        str += `[Sente "${this.ui.root.querySelector<HTMLInputElement>(".name.sente")!.value}"]\n`;
        str += `[Gote "${this.ui.root.querySelector<HTMLInputElement>(".name.gote")!.value}"]\n`;
        str += `[SenteElo "${this.ui.root.querySelector<HTMLInputElement>(".elo.sente")!.value}"]\n`;
        str += `[GoteElo "${this.ui.root.querySelector<HTMLInputElement>(".elo.gote")!.value}"]\n`;
        str += `[Result "${this.ui.root.querySelector<HTMLSelectElement>(".result")!.value}"]\n`;
        str += `[Variant "Standard"]\n`;
        if (this.kifu.kifuByIndex([]).board.fen != "1 n v e1 c n 1/2 m p m 2/7/7/2 M P M 2/1 N C E1 V N 1 s 002347 0 0 LHlh") {
            str += `[SetUp "1"]\n`;
            str += `[FEN "${this.kifu.kifuByIndex([]).board.fen}"]\n`;
        }
        str += "\n";
        str += `${this.pgnIn([])}${this.ui.root.querySelector<HTMLSelectElement>(".result")!.value}`;
        return str;
    }
    pgnIn(index: number[]): string {
        let str = "";
        let tempKifu = this.kifu.kifuByIndex(index);
        if (tempKifu.continuation.length <= 1) {
            return "";
        }
        for (let i = 0; i < tempKifu.continuation.length - 1; i++) {
            if (i > 0) {
                str += "(";
            }
            if (tempKifu.board.playerToMove == "sente") {
                str += `${index.length / 2 + 1}. `;
            } else if (i > 0 || !index.length || (index.at(-1)! == 0 && this.kifu.kifuByIndex(index.slice(0, -1)).continuation.length > 2) || tempKifu.comment) {//FIXME
                str += `${Math.floor(index.length / 2) + 1}... `;
            }
            str += this.kifuToStr([...index, i]);
            if (tempKifu.continuation[i].annotation) {
                str += tempKifu.continuation[i].annotation;
            }
            str += " ";
            if (tempKifu.continuation[i].comment) {
                str += `{${tempKifu.continuation[i].comment}} `;
            }
            if (i > 0) {
                str += this.pgnIn([...index, i]);
                str = str.slice(0, -1);
                str += ") ";
            }
        }
        str += this.pgnIn([...index, 0]);
        return str;
    }
};