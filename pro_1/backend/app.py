from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "venue": "Stadium Elite",
        "crowd_density": "Medium",
        "avg_wait_time": "12 mins",
        "live_attendees": 45200
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
