import { useState } from "react";

const NoteForm = ({ onNoteCreated }) => {
    const [body, setBody] = useState("");
    const [colour, setColour] = useState("#FED0FD");

    const generateRandomPosition = () => ({
        x: Math.random() * (window.innerWidth - 300) + 50,
        y: Math.random() * (window.innerHeight - 400) + 50,
    });

    const [position] = useState(generateRandomPosition());

    const onSubmit = async (e) => {
        e.preventDefault();

        const newNote = {
            body: "",
            colour: colour || "#FED0FD",
            position: { x: Math.random() * 600 + 50, y: Math.random() * 400 + 50 }
        };

        try {
            const res = await fetch("http://127.0.0.1:5000/create_note", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newNote),
            });

            if (res.ok) {
                setBody("");
                onNoteCreated();
            } else {
                const err = await res.json();
                alert(err.message || "Failed");
            }
        } catch (err) {
            alert("Network error");
        }
    };

    return (
        <form
            onSubmit={onSubmit}
            className="form"
        >
            <textarea
                placeholder="Write your note here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={6}
                style={{ width: "100%", padding: "12px", fontSize: "16px" }}
            />
            <input
                type="color"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
            />

            <button type='submit'><i className="ri-add-large-line"></i></button>
        </form>
    )
}

export default NoteForm;