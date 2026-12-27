document.querySelectorAll(".popup-close").forEach((closeButton) => {
    closeButton.addEventListener("click", () => {
        if (closeButton.classList.contains("is-closing")) {
            return;
        }

        const popup = closeButton.closest(".popup");
        const spans = closeButton.querySelectorAll("span");
        let finishedPathCount = 0;

        spans.forEach((span) => {
            span.addEventListener("animationend", () => {
                finishedPathCount++;
                if (finishedPathCount === spans.length) {
                    popup.addEventListener("transitionend", (event) => {
                        if (event.target === popup && event.propertyName === "opacity") {
                            popup.style.display = "none";
                        }
                    });
                    popup.classList.add("is-fading-out");
                }
            }, { once: true });
        });
        closeButton.classList.add("is-closing");
    });
});