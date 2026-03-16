from tests.conftest import SEED_DATA


class TestGetStats:
    def test_response_shape(self, seeded_client):
        response = seeded_client.get("/stats")
        assert response.status_code == 200
        data = response.json()
        for key in ("total_incidents", "avg_response_time", "avg_call_answer_time", "avg_response_time_by_type"):
            assert key in data

    def test_total_incidents(self, seeded_client):
        assert seeded_client.get("/stats").json()["total_incidents"] == len(SEED_DATA)

    def test_avg_call_answer_time(self, seeded_client):
        expected = round(
            sum(row["call_answer_time_seconds"] for row in SEED_DATA) / len(SEED_DATA), 2
        )
        assert seeded_client.get("/stats").json()["avg_call_answer_time"] == expected

    def test_avg_response_time_by_type_keys(self, seeded_client):
        expected_types = {row["type"] for row in SEED_DATA}
        returned_types = set(seeded_client.get("/stats").json()["avg_response_time_by_type"].keys())
        assert returned_types == expected_types

    def test_avg_response_time_by_type_fire(self, seeded_client):
        fire_rows = [row for row in SEED_DATA if row["type"] == "Fire"]
        expected = round(
            sum(row["response_time_seconds"] for row in fire_rows) / len(fire_rows), 2
        )
        assert seeded_client.get("/stats").json()["avg_response_time_by_type"]["Fire"] == expected

    def test_empty_database_returns_zeros(self, client):
        response = client.get("/stats")
        assert response.status_code == 200
        data = response.json()
        assert data["total_incidents"] == 0
        assert data["avg_call_answer_time"] == 0.0
        assert data["avg_response_time"] == 0.0
        assert data["avg_response_time_by_type"] == {}
