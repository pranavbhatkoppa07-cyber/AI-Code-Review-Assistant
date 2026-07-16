from flask import Flask
from flask_cors import CORS

from config import Config
from extensions import db, jwt, bcrypt


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    print("=" * 60)
    print("SECRET_KEY =", app.config.get("SECRET_KEY"))
    print("JWT_SECRET_KEY =", app.config.get("JWT_SECRET_KEY"))
    print("=" * 60)

    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)
    CORS(app)

    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        print("INVALID TOKEN:", error)
        return {"msg": error}, 422

    @jwt.unauthorized_loader
    def missing_token_callback(error):
        print("MISSING TOKEN:", error)
        return {"msg": error}, 401

    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        print("TOKEN EXPIRED")
        return {"msg": "Token expired"}, 401

    @jwt.revoked_token_loader
    def revoked_token_callback(jwt_header, jwt_payload):
        print("TOKEN REVOKED")
        return {"msg": "Token revoked"}, 401

    import models.user
    import models.project
    import models.file
    import models.review

    from routes.auth import auth_bp
    from routes.project import project_bp
    from routes.file import file_bp
    from routes.review import review_bp
    from routes.dashboard import dashboard_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(project_bp, url_prefix="/api/projects")
    app.register_blueprint(file_bp, url_prefix="/api/files")
    app.register_blueprint(review_bp, url_prefix="/api/review")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")

    @app.route("/")
    def home():
        return {
            "message": "AI Code Review Assistant Backend Running Successfully!"
        }

    with app.app_context():
        db.create_all()

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)