<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-enterprise-security-rfp-responder.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-enterprise-security-rfp-responder'
)

$ErrorActionPreference = 'Stop'
$SkillId = '362'
$SkillSlug = 'sal-enterprise-security-rfp-responder'
$RepoUrl = 'https://github.com/vbc-official/sal-enterprise-security-rfp-responder.git'

$RequiredInputs = @(
    @{ Field = 'Questionnaire or RFP Document'; Detail = 'Full Excel/portal questions, submission deadline, and mandatory vs. scored items.' },
    @{ Field = 'Approved Answer Library'; Detail = 'Versioned Q&A repository covering infosec, privacy, architecture, SLA, and product capabilities.' },
    @{ Field = 'Compliance & Trust Artifacts'; Detail = 'Current SOC 2 Type II, ISO 27001, GDPR DPA, pen-test executive summary, and data flow diagrams.' },
    @{ Field = 'Deal Context & Relationship'; Detail = 'Whether the AE had pre-RFP discovery access and Champion sponsorship.' }
)
$Checklist = @(
    'RFP Go/No-Go scorecard completed before committing SME hours.',
    'Self-serve Enterprise Trust Package (SOC 2, CAIQ/SIG, DPA, data flow diagram).',
    'Completed, SME-verified questionnaire/RFP response with consistent Yes/No/Partial flags.',
    'Updated master Q&A library with newly approved responses and review dates.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Answering Enterprise Security Questionnaires and RFPs Efficiently'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
