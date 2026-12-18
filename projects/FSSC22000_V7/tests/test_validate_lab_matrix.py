#!/usr/bin/env python3
"""Adversarial tests for validate_lab_matrix.py; standard library only."""
import csv
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VALIDATOR = ROOT / "tools" / "validate_lab_matrix.py"
MATRIX = ROOT / "LAB-F-01_MASTER_SAMPLING_TESTING_MATRIX.csv"

with MATRIX.open("r", encoding="utf-8-sig", newline="") as handle:
    rows = list(csv.reader(handle, strict=True))

headers, data = rows[0], rows[1:]
assert len(headers) == 20, f"Expected 20 headers, found {len(headers)}"
assert data, "Matrix contains no data rows"


def run_case(name, case_rows, expected):
    with tempfile.TemporaryDirectory() as temp:
        path = Path(temp) / "fixture.csv"
        with path.open("w", encoding="utf-8", newline="") as handle:
            csv.writer(handle, lineterminator="\n").writerows(case_rows)
        result = subprocess.run(
            [sys.executable, str(VALIDATOR), str(path)],
            text=True, capture_output=True, check=False,
        )
        passed = (result.returncode == 0) == expected
        print(f"{'PASS' if passed else 'FAIL'}: {name} (exit={result.returncode})")
        if not passed:
            print(result.stdout)
            print(result.stderr)
            raise SystemExit(1)


run_case("actual repository matrix", rows, True)

case = [r[:] for r in rows]
case[1].append("unexpected")
run_case("extra cell rejected", case, False)

case = [r[:] for r in rows]
case[1] = case[1][:-1]
run_case("missing cell rejected", case, False)

case = [r[:] for r in rows]
case[0][1] = case[0][0]
run_case("duplicate header rejected", case, False)

case = [r[:] for r in rows]
case[0][0] = "Wrong_Header"
run_case("missing required header rejected cleanly", case, False)

case = [r[:] for r in rows]
case[2][0] = case[1][0]
run_case("duplicate Matrix_ID rejected", case, False)

case = [r[:] for r in rows]
case[1][4] = ""
run_case("blank required cell rejected", case, False)

case = [r[:] for r in rows]
case[1][-1] = "HOLDING this is not a controlled status"
run_case("invalid status rejected", case, False)

case = [r[:] for r in rows]
case[1][-2] = "No source traceability"
run_case("missing source ID rejected", case, False)

print(f"ALL TESTS PASSED: 1 real matrix + 8 negative fixtures; {len(data)} data rows.")
