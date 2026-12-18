#!/usr/bin/env python3
"""Zero-dependency structural validator for the FSSC laboratory CSV matrix."""
import csv
import sys
from pathlib import Path

REQUIRED = {
    "Matrix_ID",
    "Test_or_Parameter",
    "Method_and_Version",
    "Acceptance_or_Action_Criterion",
    "Criterion_Source",
    "Reference_IDs_and_Exact_Clauses",
    "Review_Status",
}

def main(path: str) -> int:
    with Path(path).open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        headers = reader.fieldnames or []
        missing = REQUIRED - set(headers)
        if missing:
            print("FAIL: missing required columns:", ", ".join(sorted(missing)))
            return 1
        ids = set()
        count = 0
        errors = []
        for line, row in enumerate(reader, start=2):
            count += 1
            mid = (row.get("Matrix_ID") or "").strip()
            if not mid:
                errors.append(f"line {line}: blank Matrix_ID")
            elif mid in ids:
                errors.append(f"line {line}: duplicate Matrix_ID {mid}")
            ids.add(mid)
            for col in REQUIRED - {"Matrix_ID"}:
                if not (row.get(col) or "").strip():
                    errors.append(f"line {line}: blank required field {col}")
        if errors:
            print("FAIL")
            print("\n".join(errors))
            return 1
        print(f"PASS: {count} data rows; {len(headers)} columns; unique IDs; required fields populated.")
        return 0

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: validate_lab_matrix.py path/to/LAB-F-01_MASTER_SAMPLING_TESTING_MATRIX.csv")
        raise SystemExit(2)
    raise SystemExit(main(sys.argv[1]))
