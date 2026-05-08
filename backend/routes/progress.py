from flask import Blueprint, jsonify, request

progress_bp = Blueprint("progress", __name__)

# In-memory store for demo; in production use SQLite/Redis
_progress = {}


@progress_bp.route("/record", methods=["POST"])
def record():
    data = request.get_json(force=True)
    topic = data.get("topic")
    correct = data.get("correct", False)
    difficulty = data.get("difficulty", "medium")

    if not topic:
        return jsonify({"error": "topic required"}), 400

    if topic not in _progress:
        _progress[topic] = {"correct": 0, "total": 0, "by_difficulty": {}}

    _progress[topic]["total"] += 1
    if correct:
        _progress[topic]["correct"] += 1

    d = _progress[topic]["by_difficulty"]
    if difficulty not in d:
        d[difficulty] = {"correct": 0, "total": 0}
    d[difficulty]["total"] += 1
    if correct:
        d[difficulty]["correct"] += 1

    acc = _progress[topic]["correct"] / _progress[topic]["total"] * 100
    return jsonify({"topic": topic, "accuracy": round(acc, 1)})


@progress_bp.route("/summary", methods=["GET"])
def summary():
    result = []
    for topic, data in _progress.items():
        acc = (data["correct"] / data["total"] * 100) if data["total"] else 0
        result.append({
            "topic": topic,
            "correct": data["correct"],
            "total": data["total"],
            "accuracy": round(acc, 1),
            "by_difficulty": data["by_difficulty"],
        })
    result.sort(key=lambda x: x["accuracy"])
    return jsonify({"progress": result})


@progress_bp.route("/reset", methods=["POST"])
def reset():
    _progress.clear()
    return jsonify({"status": "reset"})
