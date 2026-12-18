# External AI Delegation Command Center

**Status:** Draft operating pack — ready for Principal review.  
**Purpose:** Let the Principal manually delegate controlled work to Claude and other AI assistants while this repository supplies consistent management instructions, role briefs, skill onboarding rules, and handoff formats.

## How this works
1. The Principal chooses a task and copies the relevant command from this folder into the chosen AI assistant.
2. The external assistant works only within the access and tools actually available to it.
3. It returns the required evidence-backed handoff.
4. The Principal pastes that handoff into the AI Office coordination conversation.
5. The Office reviews the result, assigns the next specialist/reviewer, and writes the next command.
6. No external AI is assumed to be connected, running in the background, or able to read this repository unless the Principal gives it the link/content or connects a supported tool.

## Start here
- `00_MASTER_EXECUTIVE_DIRECTIVE.md` — paste first to establish the working rules.
- `01_HR_SKILL_ONBOARDING.md` — instructs HR to recruit capabilities and select skills before execution.
- `02_ROLE_CARDS.md` — role-specific instructions for design, frontend, D3/data visualization, food safety, research, testing, and security.
- `03_TASK_ORDER_TEMPLATE.md` — reusable task-specific command.
- `04_HANDOFF_AND_REVIEW_TEMPLATE.md` — required result format and review checklist.
- `05_COORDINATION_PROTOCOL.md` — how work moves between Claude, other models, and the Office.

## Important limits
- This is a human-mediated delegation system, not an autonomous multi-agent runtime.
- A GitHub prompt file does not automatically install a skill in Claude, ChatGPT, or another model.
- The receiving model must be given the relevant skill files or links and must confirm whether it can actually read/use them.
- Zero-cost rule: no paid API, subscription, trial requiring a card, metered service, or possible overage.
- Never place credentials, private personal data, confidential factory records, or private account data in this public repository.
- Do not merge, deploy, publish, change permissions, or perform destructive actions without the Principal's explicit approval.

## Project-specific starting context
For the food-safety consulting app, preserve the existing vanilla HTML/CSS/JavaScript, RTL, mobile-first, offline-first architecture unless a measured requirement justifies a change. Do not invent ISO/FSSC clause text, applicability, evidence, or certification conclusions. Cite authoritative sources and distinguish complete verified coverage from partial or unverified coverage.
