from flask import Flask, request, jsonify
import google.generativeai as genai
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app) 

# 🔐 Put your Gemini API key here (or env variable)
genai.configure(api_key="YOUR_GEMINI_API_KEY")

model = genai.GenerativeModel("gemini-1.5-flash")

@app.route("/explain", methods=["POST"])
def explain():
    data = request.json

    prompt = f"""
You are an AI lab assistant for students.

Experiment: {data['experiment']}
Current Step: {data['step']}
Student Action: {data['action']}
Expected Action: {data['expected']}

Explain clearly:
- Why the student's action is correct or wrong
- What they should do next
Use simple student-friendly language.
"""

    response = model.generate_content(prompt)

    return jsonify({
        "explanation": response.text
    })

if __name__ == "__main__":
    app.run(debug=True)
