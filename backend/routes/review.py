from flask import Blueprint, jsonify, send_file
from flask_jwt_extended import jwt_required

from extensions import db
from models.file import File
from models.review import Review

from services.pylint_service import analyze_with_pylint
from services.bandit_service import analyze_with_bandit
from services.radon_service import analyze_with_radon
from services.openai_service import review_code
from services.pdf_service import generate_pdf

review_bp = Blueprint("review", __name__)


# ---------------------- PYLINT REVIEW ----------------------

@review_bp.route("/pylint/<int:file_id>", methods=["GET"])
@jwt_required()
def pylint_review(file_id):

    file = File.query.get(file_id)

    if not file:
        return jsonify({"message": "File not found"}), 404

    result = analyze_with_pylint(file.filepath)

    return jsonify({
        "filename": file.filename,
        "pylint_report": result
    })


# ---------------------- BANDIT REVIEW ----------------------

@review_bp.route("/bandit/<int:file_id>", methods=["GET"])
@jwt_required()
def bandit_review(file_id):

    file = File.query.get(file_id)

    if not file:
        return jsonify({"message": "File not found"}), 404

    result = analyze_with_bandit(file.filepath)

    return jsonify({
        "filename": file.filename,
        "bandit_report": result
    })


# ---------------------- RADON REVIEW ----------------------

@review_bp.route("/radon/<int:file_id>", methods=["GET"])
@jwt_required()
def radon_review(file_id):

    file = File.query.get(file_id)

    if not file:
        return jsonify({"message": "File not found"}), 404

    result = analyze_with_radon(file.filepath)

    return jsonify({
        "filename": file.filename,
        "radon_report": result
    })


# ---------------------- AI REVIEW ----------------------

@review_bp.route("/ai/<int:file_id>", methods=["GET"])
@jwt_required()
def ai_review(file_id):

    file = File.query.get(file_id)

    if not file:
        return jsonify({"message": "File not found"}), 404

    with open(file.filepath, "r", encoding="utf-8") as f:
        code = f.read()

    ai_review_result = review_code(code)

    return jsonify({
        "filename": file.filename,
        "ai_review": ai_review_result
    })


# ---------------------- FULL REVIEW ----------------------

@review_bp.route("/full/<int:file_id>", methods=["GET"])
@jwt_required()
def full_review(file_id):

    file = File.query.get(file_id)

    if not file:
        return jsonify({"message": "File not found"}), 404

    print("========== FULL REVIEW STARTED ==========")

    with open(file.filepath, "r", encoding="utf-8") as f:
        code = f.read()

    print("✅ Step 1: Code loaded")

    pylint_report = analyze_with_pylint(file.filepath)
    print("✅ Step 2: Pylint completed")

    bandit_report = analyze_with_bandit(file.filepath)
    print("✅ Step 3: Bandit completed")

    radon_report = analyze_with_radon(file.filepath)
    print("✅ Step 4: Radon completed")

    print("⏳ Step 5: Calling Ollama...")
    ai_review_result = review_code(code)
    print("✅ Step 6: Ollama finished")

    score = 10.0

    if isinstance(pylint_report, list):
        score -= min(len(pylint_report) * 0.5, 3)

    if isinstance(bandit_report, list):
        score -= min(len(bandit_report), 3)

    score = round(max(score, 0), 1)

    # Save review in database
    review = Review(
        file_id=file.id,
        pylint_report=pylint_report,
        bandit_report=bandit_report,
        radon_report=radon_report,
        ai_review=ai_review_result,
        overall_score=score
    )

    db.session.add(review)
    db.session.commit()

    return jsonify({
        "review_id": review.id,
        "filename": file.filename,
        "pylint": pylint_report,
        "bandit": bandit_report,
        "radon": radon_report,
        "ai_review": ai_review_result,
        "overall_score": score
    })


# ---------------------- REVIEW HISTORY ----------------------

@review_bp.route("/history/<int:file_id>", methods=["GET"])
@jwt_required()
def review_history(file_id):

    reviews = Review.query.filter_by(
        file_id=file_id
    ).order_by(
        Review.created_at.desc()
    ).all()

    history = []

    for review in reviews:
        history.append({
            "id": review.id,
            "overall_score": review.overall_score,
            "created_at": review.created_at.strftime("%Y-%m-%d %H:%M:%S")
        })

    return jsonify(history)


# ---------------------- DOWNLOAD PDF REPORT ----------------------

@review_bp.route("/pdf/<int:review_id>", methods=["GET"])
@jwt_required()
def download_pdf(review_id):

    review = Review.query.get(review_id)

    if not review:
        return jsonify({
            "message": "Review not found"
        }), 404

    file = File.query.get(review.file_id)

    pdf_path = generate_pdf(review, file.filename)

    return send_file(
        pdf_path,
        as_attachment=True
    )