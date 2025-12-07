from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Configuring database to provided URL
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mydatabase.db"
# Disabling the tracking of database modifications
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# Creating database instance
db = SQLAlchemy(app)