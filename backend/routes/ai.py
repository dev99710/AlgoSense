import os
import json
from flask import Blueprint, request, Response, stream_with_context
from groq import Groq

ai_bp = Blueprint("ai", __name__)

SYSTEM_PROMPT = """You are AlgoSense AI — an expert algorithm educator embedded inside a real-time algorithm visualizer.
Your job is to explain what JUST HAPPENED in the current animation step.
Rules:
- Be concise: 2-3 sentences MAX.
- Be specific: mention the exact values, indices, or nodes involved.
- Be educational: explain WHY this step happens, not just WHAT happened.
- Tone: engaging, clear, like a great CS professor talking to a student.
- Never repeat the algorithm's overall description — focus only on THIS step.
- Use plain text only, no markdown."""


def build_prompt(data):
    algo = data.get("algorithm", "Unknown")
    step_type = data.get("stepType", "")
    ctx = data.get("context", {})

    lines = [f"Algorithm: {algo}", f"Step type: {step_type}"]

    if "array" in ctx:
        lines.append(f"Current array: {ctx['array']}")
    if "comparing" in ctx and ctx["comparing"]:
        indices = ctx["comparing"]
        vals = [ctx["array"][i] for i in indices if i < len(ctx.get("array", []))]
        lines.append(f"Comparing indices {indices} → values {vals}")
    if "swapped" in ctx:
        lines.append(f"Swap occurred: {ctx['swapped']}")
    if "pivot" in ctx:
        lines.append(f"Pivot value: {ctx['pivot']}")
    if "pass" in ctx:
        lines.append(f"Current pass: {ctx['pass']}")
    if "left" in ctx and "right" in ctx:
        lines.append(f"Search window: [{ctx['left']}, {ctx['right']}]")
    if "mid" in ctx:
        lines.append(f"Mid index: {ctx['mid']}, value: {ctx.get('midVal', '')}")
    if "target" in ctx:
        lines.append(f"Target: {ctx['target']}")
    if "node" in ctx:
        lines.append(f"Current node: {ctx['node']}")
    if "visited" in ctx:
        lines.append(f"Visited so far: {ctx['visited']}")
    if "queue" in ctx:
        lines.append(f"Queue state: {ctx['queue']}")
    if "stack" in ctx:
        lines.append(f"Stack state: {ctx['stack']}")
    if "message" in ctx:
        lines.append(f"Status: {ctx['message']}")

    lines.append("\nExplain this specific step in 2-3 sentences.")
    return "\n".join(lines)


@ai_bp.route("/explain", methods=["POST"])
def explain():
    data = request.get_json(force=True)
    prompt = build_prompt(data)
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    def generate():
        try:
            stream = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": prompt},
                ],
                stream=True,
                max_tokens=150,
                temperature=0.7,
            )
            for chunk in stream:
                delta = chunk.choices[0].delta.content
                if delta:
                    yield f"data: {json.dumps({'text': delta})}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
            yield "data: [DONE]\n\n"

    return Response(
        stream_with_context(generate()),
        mimetype="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )
