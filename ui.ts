class UI {
    #root: HTMLElement;
    constructor(root: HTMLElement) {
        this.#root = root;
    }
    get root() {
        return this.#root;
    }
    set root(value) {
        this.#root = value;
    }
    static piece(piece: Piece) {
        let name = piece.name;
        if (name == "magikarp" && piece.isDamaged) {
            name = "gyarados";
        }
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("piece");
        if (piece.player == "gote") {
            svg.classList.add("opposite");
        }
        svg.dataset.no = piece.pieceNo.toString();
        svg.setAttribute("viewBox", "0 0 256 256");
        let outerRect = document.createElementNS(SVG_NS, "rect");
        outerRect.setAttribute("x", "10");
        outerRect.setAttribute("y", "10");
        if (piece.isDamaged) {
            outerRect.setAttribute("fill", "white");
            outerRect.setAttribute("stroke", "black");
            outerRect.setAttribute("stroke-width", "3px");
        } else {
            outerRect.setAttribute("fill", settings.colors[piece.player]);
        }
        outerRect.setAttribute("width", "236");
        outerRect.setAttribute("height", "236");
        outerRect.setAttribute("rx", "36");
        outerRect.setAttribute("ry", "36");
        let innerRect = document.createElementNS(SVG_NS, "rect");
        innerRect.setAttribute("x", "32");
        innerRect.setAttribute("y", "32");
        innerRect.setAttribute("fill", (piece.isDamaged) ? settings.colors[piece.player] : "white");
        innerRect.setAttribute("width", "192");
        innerRect.setAttribute("height", "192");
        innerRect.setAttribute("rx", "27");
        innerRect.setAttribute("ry", "27");
        let image = document.createElementNS(SVG_NS, "image");
        image.setAttribute("href", `img/${name}.png`);
        image.setAttribute("x", "64");
        image.setAttribute("y", "48");
        image.setAttribute("width", "128");
        image.setAttribute("height", "128");
        let nameText = document.createElementNS(SVG_NS, "text");
        nameText.setAttribute("x", "128");
        nameText.setAttribute("y", "206");
        nameText.setAttribute("font-size", "18pt");
        nameText.setAttribute("fill", (piece.isDamaged) ? "white" : settings.colors[piece.player]);
        nameText.setAttribute("text-anchor", "middle");
        nameText.setAttribute("dominant-baseline", "auto");
        nameText.setAttribute("font-family", "Inter");
        nameText.setAttribute("font-weight", "bold");
        nameText.innerHTML = Translation.translate("pokemon", name);
        svg.append(outerRect, innerRect, image, nameText);
        if (piece.power) {
            let powerText = document.createElementNS(SVG_NS, "text");
            powerText.setAttribute("x", "206");
            powerText.setAttribute("y", "176");
            powerText.setAttribute("font-size", "36pt");
            powerText.setAttribute("fill", (piece.isDamaged) ? "white" : settings.colors[piece.player]);
            powerText.setAttribute("text-anchor", "end");
            powerText.setAttribute("font-family", "Inter");
            powerText.setAttribute("font-weight", "bold");
            powerText.innerHTML = piece.power.toString();
            svg.append(powerText);
        }
        for (let direction of Direction.DIRECTIONS) {
            let movement = piece.movement(direction);
            let path = document.createElementNS(SVG_NS, "path");
            path.setAttribute("transform", `rotate(${direction.deg}, 128, 128)`);
            path.setAttribute("stroke", "black");
            path.setAttribute("stroke-width", "3");
            path.setAttribute("stroke-linecap", "round");
            path.setAttribute("stroke-linejoin", "round");
            if (movement == "one") {
                path.setAttribute("d", "M118 25 L128 15 L138 25");
                path.setAttribute("fill", "transparent");
            } else if (movement == "two") {
                path.setAttribute("d", "M118 40 L128 30 L138 40 M118 25 L128 15 L138 25");
                path.setAttribute("fill", "transparent");
            } else if (movement == "any") {
                path.setAttribute("d", "M118 25 L128 15 L138 25 Z");
            }
            svg.append(path);
        }
        return svg;
    }
    static slot() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("piece");
        svg.setAttribute("viewBox", "0 0 256 256");
        let outerRect = document.createElementNS(SVG_NS, "rect");
        outerRect.setAttribute("x", "10");
        outerRect.setAttribute("y", "10");
        outerRect.setAttribute("fill", "lightgray");
        outerRect.setAttribute("width", "236");
        outerRect.setAttribute("height", "236");
        outerRect.setAttribute("rx", "36");
        outerRect.setAttribute("ry", "36");
        let innerRect = document.createElementNS(SVG_NS, "rect");
        innerRect.setAttribute("x", "32");
        innerRect.setAttribute("y", "32");
        innerRect.setAttribute("fill", "#f3f3f3");
        innerRect.setAttribute("width", "192");
        innerRect.setAttribute("height", "192");
        innerRect.setAttribute("rx", "27");
        innerRect.setAttribute("ry", "27");
        svg.append(outerRect, innerRect);
        return svg;
    }
    static cardSlot() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("piece");
        svg.setAttribute("viewBox", "0 0 256 256");
        let outerRect = document.createElementNS(SVG_NS, "rect");
        outerRect.setAttribute("x", "10");
        outerRect.setAttribute("y", "10");
        outerRect.setAttribute("stroke", "#333");
        outerRect.setAttribute("stroke-width", "9");
        outerRect.setAttribute("width", "236");
        outerRect.setAttribute("height", "236");
        outerRect.setAttribute("rx", "36");
        outerRect.setAttribute("ry", "36");
        outerRect.setAttribute("stroke-dasharray", "27");
        svg.append(outerRect);
        return svg;
    }
    static cardBack() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("piece");
        svg.setAttribute("viewBox", "0 0 256 256");
        let outerRect = document.createElementNS(SVG_NS, "rect");
        outerRect.setAttribute("x", "10");
        outerRect.setAttribute("y", "10");
        outerRect.setAttribute("fill", "#333");
        outerRect.setAttribute("stroke", "#666");
        outerRect.setAttribute("stroke-width", "9");
        outerRect.setAttribute("width", "236");
        outerRect.setAttribute("height", "236");
        outerRect.setAttribute("rx", "36");
        outerRect.setAttribute("ry", "36");
        let plusSign = document.createElementNS(SVG_NS, "path");
        plusSign.setAttribute("d", "M158 64 L226 64 M192 30 L192 98");
        plusSign.setAttribute("fill", "transparent");
        plusSign.setAttribute("stroke", "#D23B30");
        plusSign.setAttribute("stroke-width", "9");
        plusSign.setAttribute("stroke-linecap", "round");
        let text = document.createElementNS(SVG_NS, "text");
        text.innerHTML = Translation.translate("others", "plusPowerCard");
        text.setAttribute("x", "0");
        text.setAttribute("y", "128");
        text.setAttribute("font-size", "36pt");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        svg.append(outerRect, plusSign, text);
        return svg;
    }
    static card(value: number) {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("piece");
        svg.classList.add("card");
        svg.dataset.value = value.toString();
        svg.setAttribute("viewBox", "0 0 256 256");
        let outerRect = document.createElementNS(SVG_NS, "rect");
        outerRect.setAttribute("x", "10");
        outerRect.setAttribute("y", "10");
        outerRect.setAttribute("stroke", "#333");
        outerRect.setAttribute("fill", "white");
        outerRect.setAttribute("stroke-width", "9");
        outerRect.setAttribute("width", "236");
        outerRect.setAttribute("height", "236");
        outerRect.setAttribute("rx", "36");
        outerRect.setAttribute("ry", "36");
        let minorText = document.createElementNS(SVG_NS, "text");
        minorText.innerHTML = Translation.translate("others", (value == 70) ? "shuffle" : "plusPower");
        minorText.setAttribute("font-weight", "bold");
        minorText.setAttribute("x", "128");
        minorText.setAttribute("y", "30");
        minorText.setAttribute("dominant-baseline", "hanging");
        minorText.setAttribute("text-anchor", "middle");
        minorText.setAttribute("font-size", "18pt");
        let text = document.createElementNS(SVG_NS, "text");
        text.setAttribute("x", "128");
        text.setAttribute("y", "143");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-size", "72pt");
        text.setAttribute("font-weight", "bold");
        let tspan1 = document.createElementNS(SVG_NS, "tspan");
        tspan1.innerHTML = "+";
        let tspan2 = document.createElementNS(SVG_NS, "tspan");
        tspan2.innerHTML = value.toString();
        tspan2.setAttribute("fill", "#D23B30");
        text.append(tspan1, tspan2);
        svg.append(outerRect, minorText, text);
        return svg;
    }
    static dot() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("dot");
        svg.setAttribute("viewBox", "0 0 256 256");
        let circle = document.createElementNS(SVG_NS, "circle");
        circle.setAttribute("cx", "128");
        circle.setAttribute("cy", "128");
        circle.setAttribute("r", "30");
        circle.setAttribute("fill", "green");
        circle.setAttribute("opacity", "0.3");
        svg.append(circle);
        return svg;
    }
    static gridHighlight() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.classList.add("grid-highlight");
        svg.setAttribute("viewBox", "0 0 256 256");
        let rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", "0");
        rect.setAttribute("y", "0");
        rect.setAttribute("width", "256");
        rect.setAttribute("height", "256");
        rect.setAttribute("fill", "green");
        rect.setAttribute("opacity", "0.3");
        svg.append(rect);
        return svg;
    }
    static costIcon() {
        let svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 256 256");
        for (let i = 0; i < 3; i++) {
            let rect = document.createElementNS(SVG_NS, "rect");
            rect.setAttribute("x", (30 + i * 48).toString());
            rect.setAttribute("y", (30 + i * 48).toString());
            rect.setAttribute("width", "100");
            rect.setAttribute("height", "100");
            rect.setAttribute("fill", "white");
            rect.setAttribute("stroke", "black");
            rect.setAttribute("stroke-width", "9px");
            rect.setAttribute("stroke-linejoin", "round");
            svg.append(rect);
        }
        return svg;
    }
    initSVG() {
        this.placeSlots();
        this.placeCardSlots();
        this.placeCostIcons();
        this.placeCardBack();
        this.placeCards();
        MechaUI.initTab(this.root);
    }
    placeCard(value: number) {
        let pieceContainer = document.createElement("div");
        pieceContainer.classList.add("piece-container");
        pieceContainer.style.top = "0";
        pieceContainer.style.left = "0";
        let piece = UI.card(value);
        piece.dataset.index = "0";
        pieceContainer.append(piece);
        this.root.querySelector(".cards")!.prepend(pieceContainer);
    }
    placeSlots() {
        for (let i of this.root.querySelectorAll(".slot-large")) {
            i.append(UI.slot());
        }
    }
    placeCardSlots() {
        for (let i of this.root.querySelectorAll(".card-slot")) {
            i.append(UI.cardSlot());
        }
    }
    placeCostIcons() {
        for (let i of this.root.querySelectorAll(".cost-icon")) {
            i.append(UI.costIcon());
        }
    }
    placeCardBack() {
        let pieceContainer = document.createElement("div");
        pieceContainer.classList.add("piece-container");
        pieceContainer.style.top = "0";
        pieceContainer.style.left = "0";
        let piece = UI.cardBack();
        pieceContainer.append(piece);
        this.root.querySelector(".cards")!.append(pieceContainer);
    }
    placeCards() {
        for (let i of Board.INIT_CARDS) {
            this.placeCard(i);
        }
    }
    updateCost(player: PlayerName, cost: number) {
        this.root.querySelector(`.${player}-cost-number`)!.innerHTML = cost.toString();
    }
    updateCosts(cost: Cost) {
        this.updateCost("sente", cost.sente);
        this.updateCost("gote", cost.gote);
    }
    pieceAt(coord: Coord) {
        return this.root.querySelector(`.piece[data-x="${coord.x}"][data-y="${coord.y}"]`) as SVGSVGElement;
    }
    placePiece(piece: Piece) {
        let pieceContainer = document.createElement("div");
        pieceContainer.classList.add("piece-container");
        if (piece.isLegend) {
            pieceContainer.classList.add("large");
        }
        UI.setStyleCoord(pieceContainer, piece.coord);
        let pieceElement = UI.piece(piece);
        UI.setDatasetCoord(pieceElement, piece.coord);
        pieceContainer.append(pieceElement);
        this.root.querySelector(".pieces")!.append(pieceContainer);
        return pieceElement;
    };
    changePiece(coord: Coord, piece: Piece) {
        let parent = this.pieceAt(coord)!.parentElement!;
        this.pieceAt(coord)!.remove();
        let pieceElement = UI.piece(piece);
        UI.setDatasetCoord(pieceElement, piece.coord);
        parent.append(pieceElement);
        return pieceElement;
    }
    placeDot(coord: Coord) {
        let pieceContainer = document.createElement("div");
        pieceContainer.classList.add("piece-container");
        UI.setStyleCoord(pieceContainer, coord);
        let dot = UI.dot();
        pieceContainer.append(dot);
        this.root.querySelector(".pieces")!.append(pieceContainer);
        return dot;
    }
    placeGridHighlightFor(coord: Coord, isLegend = false, player: PlayerName) {
        let pieceContainer = document.createElement("div");
        pieceContainer.classList.add("piece-container");
        if (isLegend) {
            pieceContainer.classList.add("large");
        }
        UI.setStyleCoord(pieceContainer, coord);
        let gridHighlight = UI.gridHighlight();
        gridHighlight.dataset.player = player;
        pieceContainer.append(gridHighlight);
        this.root.querySelector(".pieces")!.prepend(pieceContainer);
    }
    movePiece(piece: Piece, coord: Coord) {
        this.movePieceFromCoord(piece.coord, coord);
    }
    movePieceFromCoord(fromCoord: Coord, toCoord: Coord) {
        let element = this.pieceAt(fromCoord);
        UI.setDatasetCoord(element, toCoord);
        UI.setStyleCoord(element.parentElement!, toCoord);
    }
    deletePiece(coord: Coord) {
        this.pieceAt(coord).parentElement!.remove();
    }
    deleteDots() {
        for (let i of document.querySelectorAll(".dot")) {
            i.parentElement!.remove();
        }
    }
    deleteGridHighlights(player: PlayerName) {
        for (let i of document.querySelectorAll(`.grid-highlight[data-player="${player}"]`)) {
            i.parentElement!.remove();
        }
    }
    cardNotDrawn(value: number) {
        return this.root.querySelector(`.card[data-value="${value}"]:not(.drawn-out)`) as SVGSVGElement;
    }
    drawCard(value: number) {
        let element = this.cardNotDrawn(value);
        element.classList.add("drawn-out");
        for (let i = 1; i <= 6; i++) {
            if (this.root.querySelector(`.card[data-index="${i}"]`)) {
                continue;
            }
            element.dataset.index = i.toString();
            element.parentElement!.style.left = `calc(100% / 7 * ${i})`;
            break;
        }
    }
    removeCards() {
        for (let i of this.root.querySelectorAll<SVGSVGElement>(".card")) {
            i.dataset.index = "0";
            i.parentElement!.style.left = "0";
            i.classList.remove("drawn-out");
        }
    }
    updatePGNPreview(content: string) {
        this.root.querySelector<HTMLTextAreaElement>(".pgn-preview")!.value = content;
    }
    static generateKifu(text: string, /*player: PlayerName,*/ annotation: Kifu.Annotation = "") {
        let kifuDiv = document.createElement("div");
        kifuDiv.classList.add("kifu");
        //kifuDiv.dataset.player = player;
        kifuDiv.append(text);
        if (annotation) {
            let annotationSpan = document.createElement("span");
            annotationSpan.classList.add("annotation");
            annotationSpan.innerText = annotation;
            kifuDiv.append(annotationSpan);
        }
        return kifuDiv;
    }
    static comment() {
        let commentDiv = document.createElement("div");
        commentDiv.classList.add("comment");
        return commentDiv;
    }
    static commentText(text: string) {
        let textDiv = document.createElement("div");
        textDiv.classList.add("comment-text");
        textDiv.innerText = text;
        return textDiv;
    }
    static turnNumber(number: number, omitFirstPly = false) {
        let turnDiv = document.createElement("div");
        turnDiv.classList.add("turn-number");
        turnDiv.innerText = `${number}${omitFirstPly ? "... " : ". "}`;
        return turnDiv;
    }
    static result(score: string) {
        let resultDiv = document.createElement("div");
        resultDiv.classList.add("match-result");
        let resultScore = document.createElement("div");
        resultScore.classList.add("result-score");
        resultScore.innerText = score;
        let resultWinner = document.createElement("div");
        resultWinner.classList.add("result-winner");
        if (score == "1-0") {
            resultWinner.innerText = "Sente won";
        } else if (score == "0-1") {
            resultWinner.innerText = "Gote won";
        } else {
            resultWinner.innerText = "Draw";
        }
        resultDiv.append(resultScore, resultWinner);
        return resultDiv;
    }
    static setStyleCoord(element: HTMLElement, coord: Coord) {
        element.style.top = `calc(100% / 6 * ${coord.x})`;
        element.style.left = `calc(100% / 11 * ${coord.y + 2})`;
    }
    static setDatasetCoord(element: HTMLOrSVGElement, coord: Coord) {
        element.dataset.x = coord.x.toString();
        element.dataset.y = coord.y.toString();
    }
}