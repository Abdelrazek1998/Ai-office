#!/usr/bin/env python3
"""Strict zero-dependency validator for the FSSC laboratory matrix CSV."""
import csv
import re
import sys
from pathlib import Path

EXPECTED_HEADERS = [
    "Matrix_ID", "Domain", "Material_or_Product", "Test_or_Check", "Why_Test",
    "Sampling_Point", "Lot_or_Sampling_Unit", "Method_and_Version",
    "Sample_Quantity_and_Increments", "Frequency_and_Rationale",
    "Acceptance_or_Action_Criterion", "Criterion_Source", "Lab_or_Analyst",
    "Turnaround", "Product_Status_Pending_Result", "Escalation_Owner",
    "Applicability_Status", "Evidence_Required",
    "Reference_IDs_and_Exact_Clauses", "Review_Status",
]
STATUS_PATTERN = re.compile(
    r"^(?:HOLD|DRAFT|REVIEW|VERIFIED|APPROVED|REJECTED|NOT APPLICABLE)"
    r"(?:$|\s[—-])"
)
SOURCE_ID = re.compile(r"\bSRC-\d{2}\b")


def main(path: str) -> int:
    errors = []
    try:
        with Path(path).open("r", encoding="utf-8-sig", newline="") as handle:
            reader = csv.reader(handle, strict=True)
            try:
                headers = next(reader)
            except StopIteration:
                print("FAIL: empty CSV")
                return 1

            if len(headers) != len(set(headers)):
                errors.append("header row contains duplicate column names")
            if headers != EXPECTED_HEADERS:
                errors.append(
                    "header/schema mismatch: expected the exact 20-column "
                    "LAB-F-01 schema in the controlled order"
                )
                for error in errors:
                    print(f"FAIL: {error}")
                return 1

            seen_ids = set()
            row_count = 0
            for line, row in enumerate(reader, start=2):
                if not row or (len(row) == 1 and not row[0].strip()):
                    continue
                row_count += 1
                if len(row) != len(EXPECTED_HEADERS):
                    errors.append(
                        f"line {line}: expected {len(EXPECTED_HEADERS)} cells, got {len(row)}"
                    )
                    continue

                record = dict(zip(headers, row))
                matrix_id = record["Matrix_ID"].strip()
                if not matrix_id:
                    errors.append(f"line {line}: blank Matrix_ID")
                elif matrix_id in seen_ids:
                    errors.append(f"line {line}: duplicate Matrix_ID {matrix_id}")
                seen_ids.add(matrix_id)

                for column, value in record.items():
                    if not value.strip():
                        errors.append(f"line {line}: blank required field {column}")

                status = record["Review_Status"].strip()
                if not STATUS_PATTERN.match(status):
                    errors.append(f"line {line}: invalid Review_Status value {status!r}")

                refs = record["Reference_IDs_and_Exact_Clauses"]
                if not SOURCE_ID.search(refs):
                    errors.append(f"line {line}: missing source-register ID (e.g. SRC-01)")

    except (OSError, UnicodeError, csv.Error) as exc:
        print(f"FAIL: unable to read/parse CSV: {exc}")
        return 1

    if errors:
        print("FAIL")
        for error in errors:
            print(f"- {error}")
        return 1

    print(
        f"PASS: {row_count} data rows; exact {len(EXPECTED_HEADERS)}-column schema; "
        "unique IDs; populated fields; valid status prefixes; source IDs present."
    )
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: validate_lab_matrix.py path/to/LAB-F-01_MASTER_SAMPLING_TESTING_MATRIX.csv")
        raise SystemExit(2)
    raise SystemExit(main(sys.argv[1]))
