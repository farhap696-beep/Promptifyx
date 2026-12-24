
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

roles = {
    "Education": "experienced teacher",
    "Coding": "senior software developer",
    "Business": "business consultant",
    "Marketing": "digital marketing expert",
    "General": "professional assistant"
}

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():

    data = request.get_json(silent=True) or {}

    idea = str(data.get("idea", "")).strip()
    category = data.get("category", "General")

    if not idea:
        return jsonify({
            "error": "Please enter your idea."
        }), 400

    role = roles.get(category, "professional assistant")

    prompt = f"""Act as an {role}.

Objective:
{idea}

Instructions:
1. Understand the user's requirements.
2. Provide a clear and detailed explanation.
3. Include relevant practical examples.
4. Explain the solution step by step.
5. Use simple and professional language.

Expected Output:
A well-structured response with headings,
examples and actionable recommendations.

Ask for clarification if important details
are missing."""

    return jsonify({"prompt": prompt})


if __name__ == "__main__":
    app.run(port=5000)
