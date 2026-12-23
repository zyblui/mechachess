
class MechaUI {
    static initTab(root: HTMLElement) {
        for (let i of root.querySelectorAll<HTMLDivElement>(".tab")) {
            i.addEventListener("click", () => {
                root.querySelector(`.tab.selected`)!.classList.remove("selected");
                i.classList.add("selected");
                root.querySelector(`.tab-content.show`)!.classList.remove("show");
                root.querySelector(`.tab-content[data-for="${i.dataset.for}"]`)!.classList.add("show");
            });
        }
    }
}