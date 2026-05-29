import requests

API_KEY = ("eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6ImIxZDZlMGQ4LTk3NmItNGMzOC1hNjJlLTc5YTQ4ZGU3OTYxNiIsImlhdCI6MTc2NTQ3NzI0Miwic3ViIjoiZGV2ZWxvcGVyLzI4OTIyYWQyLWYzMjItMzM2MS1lYzY4LTU0NWU0OGQwZGQ2OCIsInNjb3BlcyI6WyJicmF3bHN0YXJzIl0sImxpbWl0cyI6W3sidGllciI6ImRldmVsb3Blci9zaWx2ZXIiLCJ0eXBlIjoidGhyb3R0bGluZyJ9LHsiY2lkcnMiOlsiNjMuMTUyLjE1LjIxMCJdLCJ0eXBlIjoiY2xpZW50In1dfQ.bK8DJ9Usy7GsqTudf40K11m4fRcCgBtFp8xmDirDeJR3MlaCWSDC3D6dknv5_O_HD5mwqdhgfOjzbS0LbrilGQ")

BASE_URL = "https://api.brawlstars.com/v1"
HEADERS = {"Authorization": f"Bearer {API_KEY}"}


def get_player_data(player_tag):
    encoded = player_tag.replace("#", "%23")
    url = f"{BASE_URL}/players/{encoded}"
    r = requests.get(url, headers=HEADERS)
    if r.status_code == 200:
        return r.json()
    return None


def get_brawlers_data(player_tag):
    return get_player_data(player_tag)


def get_club_info(club_tag):
    encoded = club_tag.replace("#", "%23")
    url = f"{BASE_URL}/clubs/{encoded}"
    r = requests.get(url, headers=HEADERS)
    if r.status_code == 200:
        return r.json()
    return None


def get_player_leaderboard(country_code="global"):
    url = f"{BASE_URL}/rankings/{country_code}/players"
    r = requests.get(url, headers=HEADERS)
    if r.status_code == 200:
        return r.json()
    return None
