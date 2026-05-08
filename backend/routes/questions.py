import json
import os
from flask import Blueprint, jsonify, request

questions_bp = Blueprint("questions", __name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "questions.json")


def load_questions():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


@questions_bp.route("/", methods=["GET"])
def get_questions():
    questions = load_questions()
    topic = request.args.get("topic", "").lower()
    difficulty = request.args.get("difficulty", "").lower()
    limit = int(request.args.get("limit", 0))

    if topic:
        questions = [q for q in questions if q["topic"] == topic]
    if difficulty:
        questions = [q for q in questions if q["difficulty"] == difficulty]

    # Strip answers for listing
    safe = [{k: v for k, v in q.items() if k != "answer"} for q in questions]

    if limit:
        safe = safe[:limit]

    return jsonify({"questions": safe, "total": len(safe)})


@questions_bp.route("/<int:qid>", methods=["GET"])
def get_question(qid):
    questions = load_questions()
    q = next((q for q in questions if q["id"] == qid), None)
    if not q:
        return jsonify({"error": "Not found"}), 404
    return jsonify(q)


@questions_bp.route("/topics", methods=["GET"])
def get_topics():
    questions = load_questions()
    topics = list({q["topic"] for q in questions})
    return jsonify({"topics": sorted(topics)})


@questions_bp.route("/check", methods=["POST"])
def check_answer():
    data = request.get_json(force=True)
    qid = data.get("id")
    selected = data.get("selected")
    questions = load_questions()
    q = next((q for q in questions if q["id"] == qid), None)
    if not q:
        return jsonify({"error": "Not found"}), 404
    correct = q["answer"] == selected
    return jsonify({
        "correct": correct,
        "answer": q["answer"],
        "explanation": q["explanation"],
    })
