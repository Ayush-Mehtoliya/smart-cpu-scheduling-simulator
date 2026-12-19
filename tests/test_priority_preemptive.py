
import unittest

from scheduler.priority_preemptive import priority_preemptive


class TestPriorityPreemptive(unittest.TestCase):
    def test_higher_priority_arrival_preempts_running_process(self):
        result = priority_preemptive([
            {"pid": "P1", "arrival_time": 0, "burst_time": 4, "priority": 3},
            {"pid": "P2", "arrival_time": 1, "burst_time": 3, "priority": 1},
            {"pid": "P3", "arrival_time": 2, "burst_time": 1, "priority": 2},
        ])

        self.assertEqual(
            [(g["pid"], g["start"], g["end"]) for g in result["gantt"]],
            [("P1", 0, 1), ("P2", 1, 4), ("P3", 4, 5), ("P1", 5, 8)],
        )

        rows = {p["pid"]: p for p in result["processes"]}
        self.assertEqual(rows["P1"]["completion_time"], 8)
        self.assertEqual(rows["P1"]["waiting_time"], 4)
        self.assertEqual(rows["P1"]["response_time"], 0)
        self.assertEqual(rows["P2"]["waiting_time"], 0)
        self.assertEqual(rows["P3"]["waiting_time"], 2)
        self.assertEqual(rows["P3"]["response_time"], 2)

    def test_equal_priority_does_not_preempt(self):
        result = priority_preemptive([
            {"pid": "P1", "arrival_time": 0, "burst_time": 3, "priority": 2},
            {"pid": "P2", "arrival_time": 1, "burst_time": 1, "priority": 2},
        ])

        self.assertEqual(
            [(g["pid"], g["start"], g["end"]) for g in result["gantt"]],
            [("P1", 0, 3), ("P2", 3, 4)],
        )

    def test_idle_cpu(self):
        result = priority_preemptive([
            {"pid": "P1", "arrival_time": 4, "burst_time": 2, "priority": 1},
        ])

        self.assertEqual(result["gantt"], [
            {"pid": "IDLE", "start": 0, "end": 4},
            {"pid": "P1", "start": 4, "end": 6},
        ])

    def test_matches_non_preemptive_when_nothing_to_preempt(self):
        from scheduler.priority import priority_scheduling

        processes = [
            {"pid": "P1", "arrival_time": 0, "burst_time": 2, "priority": 1},
            {"pid": "P2", "arrival_time": 0, "burst_time": 3, "priority": 2},
            {"pid": "P3", "arrival_time": 0, "burst_time": 1, "priority": 3},
        ]

        self.assertEqual(
            priority_preemptive(processes)["gantt"],
            priority_scheduling(processes)["gantt"],
        )

    def test_missing_priority_rejected(self):
        with self.assertRaises(ValueError):
            priority_preemptive([
                {"pid": "P1", "arrival_time": 0, "burst_time": 2},
            ])

    def test_duplicate_pid_rejected(self):
        with self.assertRaises(ValueError):
            priority_preemptive([
                {"pid": "P1", "arrival_time": 0, "burst_time": 2, "priority": 1},
                {"pid": "P1", "arrival_time": 1, "burst_time": 2, "priority": 2},
            ])


if __name__ == "__main__":
    unittest.main()
