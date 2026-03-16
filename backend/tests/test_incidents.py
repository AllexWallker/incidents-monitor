from tests.conftest import SEED_DATA


class TestGetIncidents:
    def test_returns_all_incidents(self, seeded_client):
        response = seeded_client.get("/incidents")
        assert response.status_code == 200
        data = response.json()
        assert data["total"] == len(SEED_DATA)
        assert len(data["incidents"]) == len(SEED_DATA)

    def test_response_shape(self, seeded_client):
        response = seeded_client.get("/incidents")
        data = response.json()
        assert "total" in data
        assert "limit" in data
        assert "offset" in data
        assert "incidents" in data
        incident = data["incidents"][0]
        for field in ("id", "timestamp", "type", "severity", "response_time_seconds", "call_answer_time_seconds", "ai_summary"):
            assert field in incident

    def test_ordered_newest_first(self, seeded_client):
        response = seeded_client.get("/incidents")
        incidents = response.json()["incidents"]
        timestamps = [i["timestamp"] for i in incidents]
        assert timestamps == sorted(timestamps, reverse=True)

    def test_pagination_limit(self, seeded_client):
        response = seeded_client.get("/incidents?limit=2")
        data = response.json()
        assert data["total"] == len(SEED_DATA)  # total unaffected by limit
        assert len(data["incidents"]) == 2
        assert data["limit"] == 2

    def test_pagination_offset(self, seeded_client):
        all_ids = [i["id"] for i in seeded_client.get("/incidents?limit=100").json()["incidents"]]

        response = seeded_client.get("/incidents?limit=2&offset=2")
        data = response.json()
        assert [i["id"] for i in data["incidents"]] == all_ids[2:4]
        assert data["offset"] == 2

    def test_type_filter_fire(self, seeded_client):
        response = seeded_client.get("/incidents?type=Fire")
        data = response.json()
        fire_count = sum(1 for row in SEED_DATA if row["type"] == "Fire")
        assert data["total"] == fire_count
        assert all(i["type"] == "Fire" for i in data["incidents"])

    def test_type_filter_excludes_others(self, seeded_client):
        incidents = seeded_client.get("/incidents?type=Medical").json()["incidents"]
        assert all(i["type"] == "Medical" for i in incidents)
        assert not any(i["type"] == "Fire" for i in incidents)

    def test_type_filter_unknown_returns_empty(self, seeded_client):
        response = seeded_client.get("/incidents?type=Unknown")
        data = response.json()
        assert response.status_code == 200
        assert data["total"] == 0
        assert data["incidents"] == []

    def test_empty_database(self, client):
        response = client.get("/incidents")
        data = response.json()
        assert response.status_code == 200
        assert data["total"] == 0
        assert data["incidents"] == []

    def test_limit_too_low_returns_422(self, client):
        assert client.get("/incidents?limit=0").status_code == 422

    def test_limit_too_high_returns_422(self, client):
        assert client.get("/incidents?limit=101").status_code == 422

    def test_negative_offset_returns_422(self, client):
        assert client.get("/incidents?offset=-1").status_code == 422
