export const setNewOffset = (card, mouseMoveDir = { x: 0, y: 0 }) => {
    if (!card) return { x: 0, y: 0 };

    // Parse current pixel values from style.left and style.top
    const currentLeft = parseInt(card.style.left) || 0;
    const currentTop = parseInt(card.style.top) || 0;

    // Updating position
    const newLeft = currentLeft - mouseMoveDir.x;
    const newTop = currentTop - mouseMoveDir.y;

    // Prevent going off-screen
    const boundedLeft = Math.max(0, newLeft);
    const boundedTop = Math.max(0, newTop);

    // Apply immediately
    card.style.left = `${boundedLeft}px`;
    card.style.top = `${boundedTop}px`;

    return { x: boundedLeft, y: boundedTop };
};

export function autoGrow(textAreaRef) {
    const textarea = textAreaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = textAreaRef.current.scrollHeight + "px";
}

export const setZIndex = (selectedCard) => {
    selectedCard.style.zIndex = 999;

    Array.from(document.getElementsByClassName("card")).forEach((card) => {
        if (card !== selectedCard) {
            card.style.zIndex = selectedCard.style.zIndex - 1;
        }
    });
};

// Debounce func to limit how often a user can call a function (2000ms)
export function debounce(func, delay = 2000) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}