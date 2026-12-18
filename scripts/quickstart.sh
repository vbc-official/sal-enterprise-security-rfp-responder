#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="362"
SKILL_SLUG="sal-enterprise-security-rfp-responder"
REPO_URL="https://github.com/vbc-official/sal-enterprise-security-rfp-responder.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Questionnaire or RFP Document" "Full Excel/portal questions, submission deadline, and mandatory vs. scored items."
  printf '  - %s: %s\n' "Approved Answer Library" "Versioned Q&A repository covering infosec, privacy, architecture, SLA, and product capabilities."
  printf '  - %s: %s\n' "Compliance & Trust Artifacts" "Current SOC 2 Type II, ISO 27001, GDPR DPA, pen-test executive summary, and data flow diagrams."
  printf '  - %s: %s\n' "Deal Context & Relationship" "Whether the AE had pre-RFP discovery access and Champion sponsorship."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] RFP Go/No-Go scorecard completed before committing SME hours."
  printf '%s\n' "2. [ ] Self-serve Enterprise Trust Package (SOC 2, CAIQ/SIG, DPA, data flow diagram)."
  printf '%s\n' "3. [ ] Completed, SME-verified questionnaire/RFP response with consistent Yes/No/Partial flags."
  printf '%s\n' "4. [ ] Updated master Q&A library with newly approved responses and review dates."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
