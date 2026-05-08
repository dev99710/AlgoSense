from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    from routes.ai import ai_bp
    from routes.questions import questions_bp
    from routes.progress import progress_bp

    app.register_blueprint(ai_bp, url_prefix="/api/ai")
    app.register_blueprint(questions_bp, url_prefix="/api/questions")
    app.register_blueprint(progress_bp, url_prefix="/api/progress")

    @app.route("/api/health")
    def health():
        return {"status": "ok", "version": "1.0.0"}

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=os.getenv("FLASK_DEBUG", "1") == "1", port=5000)
