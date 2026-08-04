from flask import Flask, jsonify, render_template, request, redirect, url_for
from pathlib import Path
import json

app = Flask(__name__)
BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "requests.json"
DATA_FILE.parent.mkdir(exist_ok=True)

if not DATA_FILE.exists():
    DATA_FILE.write_text(json.dumps({"requests": []}), encoding="utf-8")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/market")
def market():
    return render_template("market.html")


@app.route("/weather")
def weather():
    return render_template("weather.html")


@app.route("/logistics")
def logistics():
    return render_template("logistics.html")


@app.route("/extension")
def extension():
    return render_template("extension.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/dashboard")
def dashboard():
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    return render_template("dashboard.html", requests=data.get("requests", []))


@app.route("/api/requests", methods=["GET", "POST"])
def requests_api():
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    if request.method == "GET":
        return jsonify(data)

    payload = request.form.to_dict()
    payload["id"] = len(data.get("requests", [])) + 1
    payload["status"] = "New"
    payload.setdefault("message", "")
    data.setdefault("requests", []).append(payload)
    DATA_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return redirect(url_for("dashboard"))


@app.route("/api/requests/<int:request_id>", methods=["PATCH"])
def update_request(request_id):
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    requests = data.get("requests", [])
    for item in requests:
        if int(item.get("id", 0)) == request_id:
            item["status"] = request.json.get("status", item.get("status", "New"))
            DATA_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")
            return jsonify(item)
    return jsonify({"error": "Request not found"}), 404


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
