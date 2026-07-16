from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.project import Project

project_bp = Blueprint("project", __name__)


# -----------------------------
# Create Project
# -----------------------------
@project_bp.route("", methods=["POST"])
@jwt_required()
def create_project():

    user_id = get_jwt_identity()
    data = request.get_json()

    name = data.get("name")
    description = data.get("description")

    if not name:
        return jsonify({
            "message": "Project name is required"
        }), 400

    project = Project(
        name=name,
        description=description,
        user_id=int(user_id)
    )

    db.session.add(project)
    db.session.commit()

    return jsonify({
        "message": "Project created successfully",
        "project": project.to_dict()
    }), 201


# -----------------------------
# Get All Projects
# -----------------------------
@project_bp.route("", methods=["GET"])
@jwt_required()
def get_projects():

    user_id = get_jwt_identity()

    projects = Project.query.filter_by(user_id=int(user_id)).all()

    return jsonify({
        "projects": [project.to_dict() for project in projects]
    }), 200


# -----------------------------
# Delete Project
# -----------------------------
@project_bp.route("/<int:project_id>", methods=["DELETE"])
@jwt_required()
def delete_project(project_id):

    user_id = get_jwt_identity()

    project = Project.query.filter_by(
        id=project_id,
        user_id=int(user_id)
    ).first()

    if not project:
        return jsonify({
            "message": "Project not found"
        }), 404

    db.session.delete(project)
    db.session.commit()

    return jsonify({
        "message": "Project deleted successfully"
    }), 200