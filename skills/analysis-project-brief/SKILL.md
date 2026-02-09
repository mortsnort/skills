---
name: analysis-project-brief
description: "Create professional Analysis Project Brief documents (.docx) for any analysis engagement -- market research, data analytics, financial analysis, strategy work, etc. Use this skill whenever someone asks to create a project brief, project intake form, analysis brief, project scoping document, or anything that looks like it's kicking off an analysis project. Also trigger when users say things like 'brief this project', 'scope this analysis', 'write up an intake for this project', 'create a project charter for this analysis', or 'help me define this analysis project'. If someone mentions needing to brief an analyst, scope a research question, or define what an analysis should cover, this skill is the right tool."
---

# Analysis Project Brief Skill

## What This Skill Does

This skill produces a polished .docx Analysis Project Brief -- the kind of document you'd hand an analyst before kicking off a project. It captures the decision being made, key dates, delivery milestones, hypotheses, knowledge gaps, prior work, definitions, success criteria, stakeholders, and subject matter experts to interview.

The document follows a specific professional format: navy-blue section headers, structured tables for dates/milestones/stakeholders, italic gray guidance notes under each section, and bullet-pointed content. It looks like something a consulting team would actually use.

## How It Works

There are two paths depending on how much context the user provides:

**Path A: The user gives you a lot of detail upfront.** Maybe they paste in an email, meeting notes, or a rough description of the project. In this case, extract everything you can from what they gave you, fill in the brief, and call out anything that's missing or that you had to infer. Don't ask 10 questions before starting -- produce a draft and let them iterate.

**Path B: The user gives you a thin prompt.** Something like "I need a project brief for analyzing customer churn." In this case, run a focused intake interview. Ask about the sections in batches (not all at once -- that's overwhelming). A good rhythm is:

1. First, ask about the core decision, who's requesting it, and the timeline.
2. Then ask about hypotheses, knowledge gaps, and any prior work.
3. Then ask about scope/definitions, success criteria, and stakeholders.

Keep it conversational. You're playing the role of a thoughtful project manager helping someone think through their analysis before it starts.

## The Brief Structure

The document has 10 numbered sections. Each one matters -- don't skip any, though it's fine if some are thin (e.g., "People to Talk To" might only have one or two names for a small project).

### Header & Metadata
- **Title banner**: "Analysis Project Brief" with a subtitle line (team or organization name)
- **Metadata table**: Project Name, Requestor, Date Submitted, Analyst Assigned (can be "[To be assigned]"), Priority, Target Completion

### Sections

1. **What's the Decision?** -- The specific business decision this analysis feeds into. One clear paragraph, not a vague objective.

2. **Key Business Dates & Moments** -- External milestones that constrain the project (board meetings, planning cycles, market events). Table with Date | Business Moment | Why It Matters columns.

3. **Project Delivery Milestones** -- Internal analysis timeline. Table with Target Date | Milestone | Owner / Notes columns. Typically 5-8 milestones from kickoff to final delivery.

4. **Hypotheses to Prove or Disprove** -- What the stakeholder thinks is true. Bullet points, written in natural language, not formal hypotheses. These give the analyst a starting point.

5. **Biggest Knowledge Gaps** -- What we don't know and can't easily find out. Being honest about this upfront saves pain later.

6. **What We Already Know** -- Prior work, reports, studies, tribal knowledge. Include enough detail that an analyst can actually find and use these resources.

7. **Definitions & Scope** -- Nail down what's in scope and what's not. Include subsections for scope boundaries, any relevant groupings/categories, and the specific metrics that will be used. This prevents arguments later about what counts.

8. **Success Criteria** -- Split into two parts: "The analysis is successful if..." and "We'll know it fell short if..." This forces clarity about what good looks like.

9. **Who's Making the Call?** -- Decision-makers table with Name | Role | How They'll Use It columns. Usually 2-4 people.

10. **People to Talk To** -- SMEs who have context the data won't show. Table with Name | Knows About | Questions to Ask columns.

### Sign-off
A simple signature block at the end for Requestor and Lead Analyst with date lines.

## Generating the Document

Use the `docx` npm package (the `docx-js` library). Read the docx skill for the detailed API reference on creating .docx files with JavaScript.

Run `node <skill-path>/scripts/generate_brief.js input.json output.docx` where input.json contains the brief data. See `references/input_schema.md` for the JSON structure.

If you prefer to generate inline (or need to customize beyond what the script handles), you can write the docx-js code directly -- just follow the design system below.

### Design System

The document uses a clean, professional color palette:

| Element | Color | Usage |
|---------|-------|-------|
| Primary navy | `1B3A5C` | Title banner background, section header backgrounds, sub-header text |
| Light blue | `E8F1F8` | Metadata label cells |
| Subtitle blue | `B0CCE0` | Subtitle text in title banner |
| Body text | `333333` | All regular content |
| Guidance text | `777777` | Italic coaching notes under section headers |
| Placeholder | `999999` | "[To be assigned]" or unfilled fields |
| White | `FFFFFF` | Text on navy backgrounds, table header row text |
| Table border | `CCCCCC` | Light gray borders on data tables |

**Typography (all Arial):**
- Title: 22pt bold, white on navy
- Subtitle: 12pt, light blue (#B0CCE0) on navy
- Section headers: 11pt bold, white on navy (inside full-width single-cell tables)
- Sub-headers within sections: 10pt bold, navy (#1B3A5C)
- Body text: 10pt, dark gray (#333333)
- Guidance notes: 9pt italic, medium gray (#777777)
- Table header cells: 10pt bold, white on navy
- Table body cells: 10pt, dark gray (#333333)
- Bullet list items: 10pt, dark gray (#333333)

**Layout:**
- US Letter (8.5" x 11"), portrait
- 1-inch margins all sides (1440 DXA each)
- Content width: 9360 DXA (= 12240 - 1440 - 1440)

**Header**: "DATA & ANALYTICS | PROJECT BRIEF" (or appropriate team name)
**Footer**: Page number

### Key Formatting Patterns

**Title banner and section headers** are single-cell full-width tables with navy (#1B3A5C) background -- this is what creates the full-bleed colored bar effect. They are NOT heading paragraphs.

**Guidance notes** appear right after each section header. Italic, 9pt, gray (#777777). They coach the reader on what to put in each section. Write them in a direct, slightly informal tone -- like a helpful colleague, not a form instruction. Examples:
- "Cut to the chase -- what specific decision will this analysis feed into? The sharper this is, the less time we'll spend chasing tangents."
- "What don't we know? Being upfront about this saves everyone a lot of pain later."
- "Don't make the analyst reinvent the wheel."

**Bullet lists** use proper Word numbering with `LevelFormat.BULLET` (never unicode bullet characters).

**Data tables** have navy header rows with white bold text, regular rows with #333333 text, light borders (#CCCCCC), and comfortable cell padding (top/bottom: 80, left/right: 120 DXA).

**Sub-headers** within a section (like "Portfolio Scope" or "The analysis is successful if...") are bold, 10pt, navy colored, with extra spacing before (101600 EMU) and minimal spacing after (38100 EMU).

### Writing the Content

The tone throughout should be direct and practical -- like a senior project manager who doesn't waste words. Avoid corporate jargon and filler.

When the user gives vague input, push it toward specificity. For example, if they say "we need to understand customer churn," the brief should say something like "The retention team needs to decide which customer segments to target with the Q3 win-back campaign and how much budget to allocate per segment."

Hypotheses should read like things a real person would say: "I bet most of the churn is coming from users who signed up during the holiday promo -- they were never really committed." Not: "H1: Holiday promotion cohort exhibits higher churn rates than organic acquisition cohorts."

Success criteria should be concrete and testable. "The analysis is successful if the VP can walk into the board meeting with a clear recommendation" is better than "Stakeholders are satisfied with the output."
