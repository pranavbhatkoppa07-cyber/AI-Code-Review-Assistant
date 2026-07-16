from datetime import datetime
from extensions import db


class Review(db.Model):
    __tablename__ = "reviews"

    id = db.Column(db.Integer, primary_key=True)

    file_id = db.Column(
        db.Integer,
        db.ForeignKey("files.id"),
        nullable=False
    )

    pylint_report = db.Column(db.JSON)
    bandit_report = db.Column(db.JSON)
    radon_report = db.Column(db.JSON)

    ai_review = db.Column(db.Text)

    overall_score = db.Column(db.Float)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    file = db.relationship(
        "File",
        back_populates="reviews"
    )