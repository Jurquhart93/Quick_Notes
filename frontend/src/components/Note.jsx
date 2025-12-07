import { useRef, useEffect } from 'react';
import { setNewOffset, autoGrow, setZIndex, debounce } from '../utils';

const Note = ({ notes }) => {
    return (
        <div id="app">
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} />
            ))}
        </div>
    );
};

const NoteCard = ({ note }) => {
    const cardRef = useRef(null);
    const textAreaRef = useRef(null);
    const mouseStartPos = useRef({ x: 0, y: 0 });

    const position = typeof note.position === "string"
        ? JSON.parse(note.position || '{"x":50,"y":50}')
        : note.position || { x: 50, y: 50 };

    const { x = 50, y = 50 } = position;

    useEffect(() => {
        setZIndex(cardRef.current);
        autoGrow(textAreaRef);
    }, [note.body]);

    const savePosition = debounce(async (newPos) => {
        await fetch(`http://127.0.0.1:5000/update_note/${note.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ position: newPos }),
        });
    }, 1000);  // Checks every 1000ms

    // Drag and Drop
    const mouseDown = (e) => {
        if (e.target.tagName === "TEXTAREA") return;

        mouseStartPos.current = { x: e.clientX, y: e.clientY };
        setZIndex(cardRef.current);

        const mouseMove = (e) => {
            const delta = {
                x: mouseStartPos.current.x - e.clientX,
                y: mouseStartPos.current.y - e.clientY,
            };
            mouseStartPos.current = { x: e.clientX, y: e.clientY };

            setNewOffset(cardRef.current, delta);
        };

        const mouseUp = () => {
            document.removeEventListener("mousemove", mouseMove);
            document.removeEventListener("mouseup", mouseUp);

            const currentX = parseInt(cardRef.current.style.left) || x;
            const currentY = parseInt(cardRef.current.style.top) || y;
            savePosition({ x: currentX, y: currentY });
        };

        document.addEventListener("mousemove", mouseMove);
        document.addEventListener("mouseup", mouseUp);
    };

    // Updating Notes
    const saveBody = debounce(async (newBody) => {
        await fetch(`http://127.0.0.1:5000/update_note/${note.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ body: newBody }),
        });
    }, 1000); // Checks every 1000ms

    const handleTextChange = (e) => {
        const newBody = e.target.value;
        saveBody(newBody);
    };

    // Deleting Card 
    const deleteCard = async () => {
        await fetch(`http://127.0.0.1:5000/delete_note/${note.id}`, {
            method: "DELETE"
        })

        window.location.reload();
    };

    return (
        <article
            ref={cardRef}
            className="card"
            style={{
                position: "absolute",
                left: `${x}px`,
                top: `${y}px`,
                backgroundColor: note.colour || "#ffff88",
                zIndex: 1,
            }}
        >
            <header className="card-header" onMouseDown={mouseDown}>
                <i class="ri-delete-bin-line" onClick={deleteCard}></i>
            </header>

            <section className="card-body">
                <textarea
                    ref={textAreaRef}
                    defaultValue={note.body}
                    onInput={() => autoGrow(textAreaRef)}
                    onChange={handleTextChange}
                    placeholder="Click to edit..."
                    style={{
                        width: "100%",
                        minHeight: "100px",
                        resize: "none",
                        border: "none",
                        background: "transparent",
                        fontSize: "16px",
                        padding: "12px",
                        outline: "none",
                    }}
                />
            </section>
        </article>
    );
};

export default Note;