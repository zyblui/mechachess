class EngineMgr {
    static go(board: Board, depth: number) {
        console.log(EngineMgr.fenFrom(board));
        return Engine.go(Engine.parseFEN(EngineMgr.fenFrom(board)), depth, 3);
    }
    static fenFrom(board: Board) {
        // FEN example: 1 n v e1 c n 1/2 m p m 2/7/7/2 M P M 2/1 C V E1 V N 1 s 002347 0 0 LHlh
        let result = "";
        let boardArr: string[] = [];
        for (let i = 0; i < 6; i++) {
            let lineArr: string[] = [];
            let empties = 0;
            for (let j = 0; j < 7; j++) {
                let piece = board.at(new Coord(i, j));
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
        result += ` ${board.playerToMove.at(0)}`;
        result += ` ${(board.remainingCards.includes(70) ? board.remainingCards : Board.INIT_CARDS).map((value) => value / 10).join("")}`;
        result += ` ${board.cost.sente} ${board.cost.gote}`;
        result += ` ${["L", "H", "l", "h"].map((value) => board.getPiecesByNotation(
            <Piece.PokemonNotationLowercase>value.toLowerCase(),
            value.toLowerCase() == value ? "gote" : "sente"
        )[0]?.coord.isInBoard ? "" : value).join("")}`;//FIXME
        return result;
    }
}