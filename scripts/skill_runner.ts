import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
