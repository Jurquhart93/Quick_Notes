from flask import request, jsonify
from config import app, db
from models import Note
import json

@app.route("/notes", methods=["GET"])
def get_notes():
    notes = Note.query.all()

    # Converting all notes to json
    return jsonify({"notes": [n.to_json() for n in notes]})

@app.route("/create_note", methods=["POST"])
def create_note():
    data = request.get_json()

    note = Note(
        body=data.get("body", "New note"),
        colour=data.get("colour", "#FFFF88"),
        position=json.dumps(data.get("position", {"x": 50, "y": 50}))
    )
    db.session.add(note)
    db.session.commit()

# Returning JsON data and setting status code
    return jsonify(note.to_json()), 201

@app.route("/update_note/<int:note_id>", methods=["PATCH"])
def update_note(note_id):
    note = Note.query.get_or_404(note_id)
    data = request.get_json()

    if "body" in data:
        note.body = data["body"]
    if "colour" in data:
        note.colour = data["colour"]
    if "position" in data:
        note.position = json.dumps(data["position"])

    db.session.commit()
    return jsonify(note.to_json())

@app.route("/delete_note/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    note = Note.query.get(note_id)

    if not note:
        return jsonify({"message": "Post not found"}), 404
    
    db.session.delete(note)
    db.session.commit()
    return jsonify({"message": "Post deleted"}), 200

if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)