from config import db # Importing db variable from config.py file
import json

# SQL Schema
class Note(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    body = db.Column(db.String(300), unique=False, nullable=False)
    colour = db.Column(db.String(7), default="#FFFF88")
    position = db.Column(db.Text, nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "body": self.body,
            "colour": self.colour, 
            "position": json.loads(self.position)
        }
    @staticmethod
    def from_json(data):
        return Note(
            body=data.get("body", ""),
            colour=data.get("colour", "FFFF88"),
            position=json.dumps(data.get("postition", {"x": 50, "y": 50}))
        )