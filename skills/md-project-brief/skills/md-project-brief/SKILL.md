---
name: md-project-brief
description: "Create Analysis Project Brief documents in Markdown (.md) — no Word or third-party software required. Use this skill whenever someone asks to create a project brief, project intake form, analysis brief, project scoping document, or anything that looks like it's kicking off an analysis project AND they want Markdown output (or don't specify a format). Also trigger when users say things like 'brief this project', 'scope this analysis', 'write up an intake for this project', 'create a project charter for this analysis', or 'help me define this analysis project'. If someone mentions needing to brief an analyst, scope a research question, or define what an analysis should cover — and isn't specifically asking for a .docx — this skill is the right tool. Prefer this skill over the docx version when the user wants something lightweight, portable, or doesn't want to deal with Word."
---

# Markdown Analysis Project Brief

## What This Skill Does

This skill produces a professional Analysis Project Brief as a clean Markdown file. It captures the same information a consulting team would put in a formal Word brief — the decision being made, key dates, delivery milestones, hypotheses, knowledge gaps, prior work, definitions, success criteria, stakeholders, and subject matter experts — but outputs it as a `.md` file that's universally readable, version-control friendly, and needs zero special software.

The brief follows a 10-section structure that's been battle-tested in real analytics consulting engagements. The format is designed to force clarity: every section exists because skipping it leads to predictable project failures.

## How It Works

There are two paths depending on how much context the user provides:

**Path A — Rich context upfront.** The user pastes in an email, meeting notes, a Slack thread, or a rough project description. In this case, extract everything you can, draft the full brief, and flag anything you had to infer or couldn't fill in. Don't run a 20-question interview before producing a draft — get something on paper and iterate. People refine their thinking when they see a draft, not when answering abstract questions.

**Path B — Thin prompt.** The user says something like "I need a project brief for analyzing customer churn." Run a focused intake interview in batches — not all at once, that's overwhelming:

1. First batch: the core decision, who's requesting it, timeline, and priority.
2. Second batch: hypotheses, knowledge gaps, prior work.
3. Third batch: scope/definitions, success criteria, stakeholders, SMEs.

Keep it conversational. You're playing the role of a thoughtful project manager helping someone think through their analysis before it kicks off.

## The Brief Structure

The output Markdown file has a metadata header and 10 numbered sections. Every section matters — don't skip any. It's fine if some are thin (a small project might only have one SME to interview), but the sections should still be present with at least a placeholder note.

Read the reference template at `references/template.md` for the exact Markdown structure to follow. That file is the canonical format — replicate its heading hierarchy, table layouts, and section ordering exactly.

Here's a summary of what each section covers:

### Metadata Block

A simple key-value table at the top of the document:

- **Project Name** — descriptive, not a code name
- **Requestor** — name and title of whoever is asking for this
- **Date Submitted** — when the brief was created
- **Analyst Assigned** — use "TBD" if unknown
- **Priority** — include a short justification (e.g., "High — Board presentation dependent")
- **Target Completion** — realistic delivery date

### The 10 Sections

1. **What's the Decision?** — The specific business decision this analysis feeds into. One clear paragraph, not a vague objective. Push for specificity: "decide which SKUs to cut" beats "understand portfolio performance."

2. **Key Business Dates & Moments** — External milestones that constrain the project. Markdown table with Date | Business Moment | Why It Matters columns. These are the stakeholder's dates, not the analyst's timeline.

3. **Project Delivery Milestones** — The internal analysis roadmap. Markdown table with Target Date | Milestone | Owner / Notes columns. Typically 5–8 rows from kickoff to final delivery. Build in buffer — scope always creeps.

4. **Hypotheses to Prove or Disprove** — What the stakeholder thinks is true. Bullet list, written in natural human language. "I bet most churn comes from the holiday promo cohort" — not "H1: Holiday cohort exhibits statistically higher attrition." These give the analyst a starting point and help the stakeholder articulate what they actually believe.

5. **Biggest Knowledge Gaps** — What we don't know and can't easily find out. Bullet list. Being honest about this upfront prevents the painful "oh, we can't actually answer that" moment three weeks in. Encourage the user to list things even if they're not sure whether the data exists.

6. **What We Already Know** — Prior work, reports, studies, tribal knowledge. Bullet list with enough detail that an analyst can actually find and use the resources. Include file paths, contact names, and dates when possible.

7. **Definitions & Scope** — What's in and out of scope, how things are categorized, and which metrics we'll use. This section has sub-headers:
   - **Scope** — boundaries of what's included/excluded
   - **Groupings** (optional) — if there are meaningful product/category groupings, use a Markdown table
   - **Metrics** — specific metrics with their sources and definitions

8. **Success Criteria** — Split into two clearly labeled sub-sections:
   - **"The analysis is successful if…"** — concrete, testable outcomes
   - **"We'll know it fell short if…"** — failure modes to watch for
   This forces honest clarity about what "done" looks like.

9. **Who's Making the Call?** — Decision-makers table with Name | Role | How They'll Use It columns. Usually 2–4 people. Knowing the audience shapes how the analysis gets framed.

10. **People to Talk To** — Subject matter experts who have context the data won't show. Table with Name | Knows About | Questions to Ask columns. The "Questions to Ask" column is valuable — it saves the analyst from going in cold.

### Sign-off Block

A simple signature section at the end with lines for Requestor and Lead Analyst, each with a date.

## Writing the Content

### Tone

Direct and practical — like a senior PM who doesn't waste words. The guidance notes (the italicized lines under each section header) should sound like a helpful colleague coaching someone through the form, not bureaucratic instructions.

Good: *"Cut to the chase — what specific decision will this analysis feed into? The sharper this is, the less time we'll spend chasing tangents."*

Bad: *"Please describe the primary business decision that this analytical engagement is intended to inform."*

### Specificity Over Vagueness

When the user gives vague input, push it toward specificity. If they say "we need to understand customer churn," the brief should reframe that as something like: "The retention team needs to decide which customer segments to target with the Q3 win-back campaign and how much budget to allocate per segment."

Hypotheses should read like things a real person would say, not formal academic hypotheses.

Success criteria should be concrete and testable. "The VP can walk into the board meeting with a clear recommendation for each SKU" is far more useful than "Stakeholders are satisfied with the output."

### Guidance Notes

Each section includes an italicized guidance note right below the heading. These serve two purposes: they coach the person filling out the brief on what to write, and they give the analyst context on why the section exists. Keep them to 1–2 sentences, direct, and slightly informal. They should feel like margin notes from someone who's seen too many briefs go wrong.

Here are the canonical guidance notes — use these exact wordings (or very close paraphrases if you need to adapt to context):

| Section | Guidance Note |
|---------|---------------|
| 1. Decision | *Cut to the chase — what specific decision will this analysis feed into? The sharper this is, the less time we'll spend chasing tangents.* |
| 2. Business Dates | *These are the business milestones that matter to the stakeholder — not our internal analysis timeline (that's in Section 3). Think: board meetings, planning cycles, external deadlines, market events.* |
| 3. Delivery Milestones | *Our internal roadmap for getting this done. Be realistic — build in buffer for the inevitable "one more question" from stakeholders.* |
| 4. Hypotheses | *Give the analyst a head start. What do you think is true? What are you hoping the data confirms (or challenges)? No wrong answers here — hunches count.* |
| 5. Knowledge Gaps | *What don't we know? Being upfront about this saves everyone a lot of pain later. If you're not sure whether something is knowable, list it anyway.* |
| 6. Prior Work | *Don't make the analyst reinvent the wheel. What prior work, reports, studies, or even hallway conversations are relevant? Drop links, file names, or contact names.* |
| 7. Definitions & Scope | *Nail this down now so we don't end up three weeks in arguing about what counts as in-scope. If you're not sure, flag it and we'll align during kickoff.* |
| 8. Success Criteria | *How will we know this project actually helped? Set the bar now so we're not debating it after the fact.* |
| 9. Decision-Makers | *These are the people who will actually use this analysis to make a decision. Knowing the audience helps us frame the story the right way.* |
| 10. People to Talk To | *The data won't tell us everything. These folks have context that lives in their heads, not in a database. Try to schedule these early — calendars fill up fast.* |

## Output Format

Write the brief directly as a `.md` file — no generation scripts, no JSON intermediary, no dependencies. The Markdown should be clean and readable in any text editor, GitHub, Notion, or whatever the user throws it at.

Follow the exact template structure in `references/template.md`. The key formatting rules:

- **Heading hierarchy**: `#` for the document title, `##` for section headers (numbered), `###` for sub-headers within sections
- **Metadata**: rendered as a Markdown table, not YAML frontmatter (tables are more universally readable)
- **Data tables**: standard Markdown pipe tables with header rows and alignment
- **Bullet lists**: standard Markdown `-` bullets
- **Guidance notes**: italicized with `*...*`, placed directly under each section heading
- **Sign-off**: simple text with underscores for signature lines
- **Horizontal rules**: use `---` between major sections for visual separation

Save the file as `<project-name>-brief.md` in the user's workspace folder. Use a kebab-case version of the project name (e.g., "Q3 Premium Snacks Rationalization" becomes `q3-premium-snacks-rationalization-brief.md`).
