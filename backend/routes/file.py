import os

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required

from extensions import db
from models.file import File

file_bp = Blueprint("file", __name__)

UPLOAD_FOLDER = "uploads"


# -----------------------------
# Upload File
# -----------------------------
@file_bp.route("/upload/<int:project_id>", methods=["POST"])
@jwt_required()
def upload_file(project_id):

    if "file" not in request.files:
        return jsonify({
            "message": "No file selected"
        }), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({
            "message": "Invalid filename"
        }), 400

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    path = os.path.join(UPLOAD_FOLDER, file.filename)

    file.save(path)

    new_file = File(
        filename=file.filename,
        filepath=path,
        project_id=project_id
    )

    db.session.add(new_file)
    db.session.commit()

    return jsonify({
        "message": "File uploaded successfully",
        "file": new_file.to_dict()
    }), 201


# -----------------------------
# Get Files of a Project
# -----------------------------
@file_bp.route("/project/<int:project_id>", methods=["GET"])
@jwt_required()
def get_project_files(project_id):

    files = File.query.filter_by(project_id=project_id).all()

    return jsonify({
        "files": [file.to_dict() for file in files]
    }), 200