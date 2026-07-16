import os
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph


def generate_pdf(review, file_name):
    """
    Generates a PDF report for a review.
    Returns the generated PDF file path.
    """

    reports_folder = "reports"

    if not os.path.exists(reports_folder):
        os.makedirs(reports_folder)

    pdf_path = os.path.join(
        reports_folder,
        f"AI_Report_{review.id}.pdf"
    )

    doc = SimpleDocTemplate(pdf_path)
    styles = getSampleStyleSheet()

    story = []

    story.append(Paragraph("<b>AI Code Review Report</b>", styles["Title"]))
    story.append(Paragraph(f"<b>File Name:</b> {file_name}", styles["Normal"]))
    story.append(Paragraph(f"<b>Review ID:</b> {review.id}", styles["Normal"]))
    story.append(Paragraph(f"<b>Overall Score:</b> {review.overall_score}/10", styles["Normal"]))
    story.append(Paragraph(f"<b>Generated On:</b> {review.created_at}", styles["Normal"]))

    story.append(Paragraph("<br/><b>Pylint Report</b>", styles["Heading2"]))
    story.append(Paragraph(str(review.pylint_report), styles["BodyText"]))

    story.append(Paragraph("<br/><b>Bandit Report</b>", styles["Heading2"]))
    story.append(Paragraph(str(review.bandit_report), styles["BodyText"]))

    story.append(Paragraph("<br/><b>Radon Report</b>", styles["Heading2"]))
    story.append(Paragraph(str(review.radon_report), styles["BodyText"]))

    story.append(Paragraph("<br/><b>AI Review</b>", styles["Heading2"]))
    story.append(Paragraph(review.ai_review.replace("\n", "<br/>"), styles["BodyText"]))

    doc.build(story)

    return pdf_path