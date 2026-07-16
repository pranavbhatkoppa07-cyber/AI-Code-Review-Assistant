from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from sqlalchemy import func

from models.user import User
from models.project import Project
from models.file import File
from models.review import Review
from extensions import db

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/stats", methods=["GET"])
@jwt_required()
def dashboard_stats():

    total_users = User.query.count()
    total_projects = Project.query.count()
    total_files = File.query.count()
    total_reviews = Review.query.count()

    average_score = db.session.query(
        func.avg(Review.overall_score)
    ).scalar()

    if average_score is None:
        average_score = 0

    return jsonify({
        "total_users": total_users,
        "total_projects": total_projects,
        "total_files": total_files,
        "total_reviews": total_reviews,
        "average_score": round(float(average_score), 2)
    })

@dashboard_bp.route("/recent", methods=["GET"])
@jwt_required()
def recent_reviews():

    reviews = Review.query.order_by(
        Review.created_at.desc()
    ).limit(5).all()

    data = []

    for review in reviews:

        file = File.query.get(review.file_id)

        data.append({
            "id": review.id,
            "filename": file.filename,
            "score": review.overall_score,
            "created_at": review.created_at.strftime("%Y-%m-%d %H:%M")
        })

    return jsonify(data)