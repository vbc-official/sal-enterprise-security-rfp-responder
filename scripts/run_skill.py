#!/usr/bin/env python3
"""Python runner and input validator for sal-enterprise-security-rfp-responder."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "362",
  "slug": "sal-enterprise-security-rfp-responder",
  "title": "Answering Enterprise Security Questionnaires and RFPs Efficiently",
  "description": "Streamlines enterprise security questionnaires (SIG, CAIQ, VSA) and RFPs using a verified answer library, triage scoring, and pre-built trust packages to cut turnaround times.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Questionnaire or RFP Document",
      "detail": "Full Excel/portal questions, submission deadline, and mandatory vs. scored items."
    },
    {
      "field": "Approved Answer Library",
      "detail": "Versioned Q&A repository covering infosec, privacy, architecture, SLA, and product capabilities."
    },
    {
      "field": "Compliance & Trust Artifacts",
      "detail": "Current SOC 2 Type II, ISO 27001, GDPR DPA, pen-test executive summary, and data flow diagrams."
    },
    {
      "field": "Deal Context & Relationship",
      "detail": "Whether the AE had pre-RFP discovery access and Champion sponsorship."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Run an RFP Go/No-Go Qualification Gate",
      "actions": [
        "Score the RFP on ICP fit, pre-RFP influence, access to evaluators, and alignment with core differentiators.",
        "Decline or submit a brief capability letter for blind RFPs where an incumbent clearly wrote the specs."
      ]
    },
    {
      "stepTitle": "Attempt Trust-Package Deflection First",
      "actions": [
        "Send the buyer's InfoSec team your completed CAIQ/SIG Lite, SOC 2 report, and architecture overview.",
        "Ask if the Trust Package satisfies baseline review or narrows the custom spreadsheet to delta questions only."
      ]
    },
    {
      "stepTitle": "Auto-Populate from Verified Answer Library",
      "actions": [
        "Map incoming questions to pre-approved answers, keeping terminology consistent with your DPA and MSA.",
        "Flag only net-new, custom, or roadmap-sensitive questions for Security/Engineering SME review."
      ]
    },
    {
      "stepTitle": "Conduct SME Review and Consistency Audit",
      "actions": [
        "Route flagged questions to Security, Legal, or Product owners with a 48-hour SLA.",
        "Verify that 'Yes/No/Partial' flags match explanatory notes and avoid promising unscheduled roadmap features."
      ]
    },
    {
      "stepTitle": "Submit, Debrief, and Update Knowledge Base",
      "actions": [
        "Deliver a clean, branded submission ahead of the deadline with an executive summary cover note.",
        "Add newly approved answers back into the master library with an owner and 6-month expiration date."
      ]
    }
  ],
  "rules": [
    "Zero Fabrication Rule: Never mark a control 'Implemented' if it is only 'Planned'; state 'In Progress' with target quarter if approved.",
    "RFP Go/No-Go Threshold: Commit full resources only when >= 3 of 5 criteria pass (ICP fit, pre-RFP access, Champion, differentiator fit, realistic timeline).",
    "Library Freshness SLA: Review and re-certify all security and compliance answers every 180 days."
  ],
  "pitfalls": [
    "Allowing sales reps to edit security answers for speed, creating legal liability or failed audits.",
    "Chasing blind, column-fodder RFPs that consume 30 hours of team time with <5% win probability.",
    "Leaving completed questionnaires in email attachments instead of indexing new answers into the central library."
  ],
  "checklist": [
    "RFP Go/No-Go scorecard completed before committing SME hours.",
    "Self-serve Enterprise Trust Package (SOC 2, CAIQ/SIG, DPA, data flow diagram).",
    "Completed, SME-verified questionnaire/RFP response with consistent Yes/No/Partial flags.",
    "Updated master Q&A library with newly approved responses and review dates."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
