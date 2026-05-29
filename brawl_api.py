from flask import Flask, jsonify, abort, send_from_directory
import requests
import urllib.parse
import os

API_KEY = None
try:
    from BrawlStarsStats import API_KEY as _API_KEY
    API_KEY = _API_KEY
except Exception:
    API_KEY = os.environ.get('BRAWL_API_KEY')

if not API_KEY:
    raise SystemExit('Brawl API key not found. Set API_KEY in BrawlStarsStats.py or BRAWL_API_KEY env var')

BASE_URL = 'https://api.brawlstars.com/v1'
HEADERS = {'Authorization': f'Bearer {API_KEY}'}

app = Flask(__name__, static_folder='games', static_url_path='')


@app.after_request
def add_cors(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET,OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    return response


@app.route('/')
def serve_ui():
    return send_from_directory('games', 'brawl-stats.html')


def _norm_tag(tag):
    tag = urllib.parse.unquote(tag)
    if not tag.startswith('#'):
        tag = '#' + tag
    return tag


@app.route('/api/player/<path:tag>')
def player(tag):
    encoded = _norm_tag(tag).replace('#', '%23')
    r = requests.get(f"{BASE_URL}/players/{encoded}", headers=HEADERS)
    if r.status_code == 200:
        return jsonify(r.json())
    return abort(r.status_code)


@app.route('/api/battlelog/<path:tag>')
def battlelog(tag):
    encoded = _norm_tag(tag).replace('#', '%23')
    r = requests.get(f"{BASE_URL}/players/{encoded}/battlelog", headers=HEADERS)
    if r.status_code == 200:
        return jsonify(r.json())
    return abort(r.status_code)


@app.route('/api/club/<path:tag>')
def club(tag):
    encoded = _norm_tag(tag).replace('#', '%23')
    r = requests.get(f"{BASE_URL}/clubs/{encoded}", headers=HEADERS)
    if r.status_code == 200:
        return jsonify(r.json())
    return abort(r.status_code)


@app.route('/api/leaderboard/<region>')
def leaderboard(region):
    r = requests.get(f"{BASE_URL}/rankings/{region}/players", headers=HEADERS)
    if r.status_code == 200:
        return jsonify(r.json())
    return abort(r.status_code)


if __name__ == '__main__':
    port = int(os.environ.get('PORT', '5000'))
    print(f"Starting Brawl Stars proxy on http://localhost:{port}")
    print(f"Open http://localhost:{port} to use the stats viewer")
    app.run(host='0.0.0.0', port=port, debug=True)
