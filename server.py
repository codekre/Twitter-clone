from flask import Flask, request, jsonify, render_template

app = Flask(__name__)


tweets = []  # Temporary storage for tweets

@app.route('/')
def home():
    return render_template('index.html')  # Ensure 'index.html' exists in 'templates' folder

@app.route('/api/tweets', methods=['POST'])
def add_tweet():
    try:
        data = request.get_json(force=True)  # Ensure JSON format
    except:
        return jsonify({"error": "Invalid JSON format"}), 400

    if not data or "text" not in data:
        return jsonify({"error": "Invalid tweet data"}), 400

    tweet = {"user": data.get("user", "Guest"), "text": data["text"]}
    tweets.append(tweet)

    return jsonify(tweet), 201

@app.route('/api/tweets', methods=['GET'])
def get_tweets():
    return jsonify(tweets)

if __name__ == "__main__":
    app.run(debug=True)
