# Answering Enterprise Security Questionnaires and RFPs Efficiently (Xử lý bảng hỏi bảo mật doanh nghiệp và hồ sơ RFP nhanh chóng, chính xác)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-enterprise-security-rfp-responder` | **License:** MIT

- **EN:** Streamlines enterprise security questionnaires (SIG, CAIQ, VSA) and RFPs using a verified answer library, triage scoring, and pre-built trust packages to cut turnaround times.
- **VI:** **Xử lý bảng hỏi bảo mật doanh nghiệp và hồ sơ RFP nhanh chóng, chính xác** - Tăng tốc trả lời bảng câu hỏi bảo mật doanh nghiệp (SIG, CAIQ, VSA) và hồ sơ mời thầu RFP nhờ thư viện câu trả lời đã xác thực, chấm điểm ưu tiên và bộ tài liệu tin cậy dựng sẵn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Answering Enterprise Security Questionnaires and RFPs Efficiently** (**Xử lý bảng hỏi bảo mật doanh nghiệp và hồ sơ RFP nhanh chóng, chính xác**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Receiving a 200+ question security spreadsheet or formal RFP from an enterprise prospect.
- Building a centralized, pre-approved security and product knowledge base to stop pulling engineers into ad-hoc threads.
- Deciding whether to bid on an inbound RFP where the buyer's requirements may favor an incumbent.

**Sample Prompts (EN / VI):**
- *"Use `sal-enterprise-security-rfp-responder` to execute Answering Enterprise Security Questionnaires and RFPs Efficiently for my current project."*
- *"Áp dụng skill `sal-enterprise-security-rfp-responder` (Xử lý bảng hỏi bảo mật doanh nghiệp và hồ sơ RFP nhanh chóng, chính xác) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Answering Enterprise Security Questionnaires and RFPs Efficiently."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never guess or overstate security controls; every answer must match current production reality and audit evidence.
- Lead with a proactive Trust Center package (SOC 2, ISO 27001, pentest summary, architecture diagram) to deflect custom spreadsheets.
- Run a strict Go/No-Go qualification gate before committing 20+ hours to an uninfluenced RFP.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Questionnaire or RFP Document** | Full Excel/portal questions, submission deadline, and mandatory vs. scored items. |
| **Approved Answer Library** | Versioned Q&A repository covering infosec, privacy, architecture, SLA, and product capabilities. |
| **Compliance & Trust Artifacts** | Current SOC 2 Type II, ISO 27001, GDPR DPA, pen-test executive summary, and data flow diagrams. |
| **Deal Context & Relationship** | Whether the AE had pre-RFP discovery access and Champion sponsorship. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Questionnaire or RFP Document": "<Full Excel/portal questions, submission deadline>",
  "Approved Answer Library": "<Versioned Q&A repository covering infosec, priva>",
  "Compliance & Trust Artifacts": "<Current SOC 2 Type II, ISO 27001, GDPR DPA, pen->",
  "Deal Context & Relationship": "<Whether the AE had pre-RFP discovery access and >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Run an RFP Go/No-Go Qualification Gate
  - Score the RFP on ICP fit, pre-RFP influence, access to evaluators, and alignment with core differentiators.
  - Decline or submit a brief capability letter for blind RFPs where an incumbent clearly wrote the specs.

### Step 2: Attempt Trust-Package Deflection First
  - Send the buyer's InfoSec team your completed CAIQ/SIG Lite, SOC 2 report, and architecture overview.
  - Ask if the Trust Package satisfies baseline review or narrows the custom spreadsheet to delta questions only.

### Step 3: Auto-Populate from Verified Answer Library
  - Map incoming questions to pre-approved answers, keeping terminology consistent with your DPA and MSA.
  - Flag only net-new, custom, or roadmap-sensitive questions for Security/Engineering SME review.

### Step 4: Conduct SME Review and Consistency Audit
  - Route flagged questions to Security, Legal, or Product owners with a 48-hour SLA.
  - Verify that 'Yes/No/Partial' flags match explanatory notes and avoid promising unscheduled roadmap features.

### Step 5: Submit, Debrief, and Update Knowledge Base
  - Deliver a clean, branded submission ahead of the deadline with an executive summary cover note.
  - Add newly approved answers back into the master library with an owner and 6-month expiration date.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Zero Fabrication Rule: Never mark a control 'Implemented' if it is only 'Planned'; state 'In Progress' with target quarter if approved.
- RFP Go/No-Go Threshold: Commit full resources only when >= 3 of 5 criteria pass (ICP fit, pre-RFP access, Champion, differentiator fit, realistic timeline).
- Library Freshness SLA: Review and re-certify all security and compliance answers every 180 days.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Allowing sales reps to edit security answers for speed, creating legal liability or failed audits.
- [!] Chasing blind, column-fodder RFPs that consume 30 hours of team time with <5% win probability.
- [!] Leaving completed questionnaires in email attachments instead of indexing new answers into the central library.

### Verification Checklist
- [ ] RFP Go/No-Go scorecard completed before committing SME hours.
- [ ] Self-serve Enterprise Trust Package (SOC 2, CAIQ/SIG, DPA, data flow diagram).
- [ ] Completed, SME-verified questionnaire/RFP response with consistent Yes/No/Partial flags.
- [ ] Updated master Q&A library with newly approved responses and review dates.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-enterprise-security-rfp-responder.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-enterprise-security-rfp-responder` (Windows) or `~/.gemini/config/plugins/sal-enterprise-security-rfp-responder` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-enterprise-security-rfp-responder/` into `.agents/skills/sal-enterprise-security-rfp-responder` or `.claude/skills/sal-enterprise-security-rfp-responder`.

### Repository Layout / Cấu trúc tệp
```text
sal-enterprise-security-rfp-responder/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-enterprise-security-rfp-responder/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
