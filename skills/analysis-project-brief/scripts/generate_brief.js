/**
 * generate_brief.js
 *
 * Generates an Analysis Project Brief .docx from a JSON input file.
 *
 * Usage: node generate_brief.js input.json output.docx
 */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, PageNumber,
  BorderStyle, WidthType, ShadingType, VerticalAlign
} = require("docx");

// ── Design tokens ──────────────────────────────────────────────────
const C = {
  navy:       "1B3A5C",
  lightBlue:  "E8F1F8",
  subtitleBl: "B0CCE0",
  body:       "333333",
  guidance:   "777777",
  placeholder:"999999",
  white:      "FFFFFF",
  border:     "CCCCCC",
};

const FONT = "Arial";
const CONTENT_WIDTH = 9360; // DXA  (8.5" - 2×1")

// ── Helpers ────────────────────────────────────────────────────────
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: C.border };
const borders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const noBorders = {
  top: { style: BorderStyle.NONE, size: 0 },
  bottom: { style: BorderStyle.NONE, size: 0 },
  left: { style: BorderStyle.NONE, size: 0 },
  right: { style: BorderStyle.NONE, size: 0 },
};
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

function navyCell(text, opts = {}) {
  const fontSize = opts.fontSize || 22;  // half-points
  return new TableCell({
    borders: noBorders,
    shading: { fill: C.navy, type: ShadingType.CLEAR },
    margins: { top: 120, bottom: 120, left: 160, right: 160 },
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    children: Array.isArray(text) ? text : [
      new Paragraph({
        children: [new TextRun({ text, bold: true, font: FONT, size: fontSize, color: C.white })],
      }),
    ],
  });
}

function sectionHeader(number, title) {
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [navyCell(`${number}.  ${title}`, { fontSize: 22 })],
      }),
    ],
  });
}

function guidanceNote(text) {
  return new Paragraph({
    spacing: { before: 50, after: 50 },
    children: [
      new TextRun({ text, italic: true, font: FONT, size: 18, color: C.guidance }),
    ],
  });
}

function bodyParagraph(text, opts = {}) {
  const color = opts.color || C.body;
  return new Paragraph({
    spacing: { before: 60, after: 100 },
    children: [
      new TextRun({ text, font: FONT, size: 20, color, bold: !!opts.bold }),
    ],
  });
}

function subHeader(text) {
  return new Paragraph({
    spacing: { before: 160, after: 60 },
    children: [
      new TextRun({ text, bold: true, font: FONT, size: 20, color: C.navy }),
    ],
  });
}

function spacer(height) {
  return new Paragraph({ spacing: { before: height || 80, after: 0 }, children: [] });
}

// ── Table builders ─────────────────────────────────────────────────
function buildDataTable(headers, rows, colWidths) {
  const headerCells = headers.map((h, i) =>
    new TableCell({
      borders,
      shading: { fill: C.navy, type: ShadingType.CLEAR },
      width: { size: colWidths[i], type: WidthType.DXA },
      margins: cellMargins,
      children: [
        new Paragraph({
          children: [new TextRun({ text: h, bold: true, font: FONT, size: 20, color: C.white })],
        }),
      ],
    })
  );

  const dataRows = rows.map((cells) =>
    new TableRow({
      children: cells.map((text, i) =>
        new TableCell({
          borders,
          width: { size: colWidths[i], type: WidthType.DXA },
          margins: cellMargins,
          children: [
            new Paragraph({
              children: [new TextRun({ text: text || "", font: FONT, size: 20, color: C.body })],
            }),
          ],
        })
      ),
    })
  );

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [new TableRow({ children: headerCells }), ...dataRows],
  });
}

// ── Main ───────────────────────────────────────────────────────────
async function main() {
  const [,, inputPath, outputPath] = process.argv;
  if (!inputPath || !outputPath) {
    console.error("Usage: node generate_brief.js input.json output.docx");
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(inputPath, "utf-8"));
  const meta = data.metadata || {};
  const teamName = meta.teamName || "Data & Analytics Consulting Team";

  // ── Numbering config for bullet lists ─────────────────────────
  const numberingConfig = [
    {
      reference: "bullets",
      levels: [
        {
          level: 0,
          format: LevelFormat.BULLET,
          text: "\u2022",
          alignment: AlignmentType.LEFT,
          style: {
            paragraph: { indent: { left: 720, hanging: 360 } },
          },
        },
      ],
    },
  ];

  function bulletItem(text) {
    return new Paragraph({
      numbering: { reference: "bullets", level: 0 },
      spacing: { before: 20, after: 20 },
      children: [new TextRun({ text, font: FONT, size: 20, color: C.body })],
    });
  }

  // ── Build children array ──────────────────────────────────────
  const children = [];

  // ─ Title banner ───────────────────────────────────────────────
  children.push(
    new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      columnWidths: [CONTENT_WIDTH],
      rows: [
        new TableRow({
          children: [
            navyCell([
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: "Analysis Project Brief", bold: true, font: FONT, size: 44, color: C.white }),
                ],
              }),
              new Paragraph({
                children: [
                  new TextRun({ text: teamName, font: FONT, size: 24, color: C.subtitleBl }),
                ],
              }),
            ]),
          ],
        }),
      ],
    })
  );
  children.push(spacer(120));

  // ─ Metadata table ─────────────────────────────────────────────
  const metaFields = [
    ["Project Name",      meta.projectName || "[Project name]"],
    ["Requestor",         meta.requestor || "[Requestor name & title]"],
    ["Date Submitted",    meta.dateSubmitted || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })],
    ["Analyst Assigned",  meta.analystAssigned || "[To be assigned]"],
    ["Priority",          meta.priority || "[Priority level]"],
    ["Target Completion", meta.targetCompletion || "[Target date]"],
  ];

  const labelW = 2800;
  const valueW = CONTENT_WIDTH - labelW;

  const metaRows = metaFields.map(([label, value]) => {
    const isPlaceholder = value.startsWith("[");
    return new TableRow({
      children: [
        new TableCell({
          borders,
          shading: { fill: C.lightBlue, type: ShadingType.CLEAR },
          width: { size: labelW, type: WidthType.DXA },
          margins: cellMargins,
          children: [
            new Paragraph({
              children: [new TextRun({ text: label, bold: true, font: FONT, size: 20, color: C.navy })],
            }),
          ],
        }),
        new TableCell({
          borders,
          width: { size: valueW, type: WidthType.DXA },
          margins: cellMargins,
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: value,
                  font: FONT,
                  size: 20,
                  color: isPlaceholder ? C.placeholder : C.body,
                }),
              ],
            }),
          ],
        }),
      ],
    });
  });

  children.push(
    new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      columnWidths: [labelW, valueW],
      rows: metaRows,
    })
  );
  children.push(spacer(200));

  // ─ Section 1: What's the Decision? ────────────────────────────
  children.push(sectionHeader("1", "What\u2019s the Decision?"));
  children.push(
    guidanceNote(
      "Cut to the chase\u2014what specific decision will this analysis feed into? The sharper this is, the less time we\u2019ll spend chasing tangents."
    )
  );
  children.push(bodyParagraph(data.decision || "[Describe the specific business decision this analysis supports.]"));
  children.push(spacer(200));

  // ─ Section 2: Key Business Dates ──────────────────────────────
  children.push(sectionHeader("2", "Key Business Dates & Moments"));
  children.push(
    guidanceNote(
      "These are the business milestones that matter to the stakeholder\u2014not our internal analysis timeline (that\u2019s in Section 3). Think: board meetings, planning cycles, external deadlines, market events."
    )
  );
  const bizDates = data.businessDates || [];
  if (bizDates.length > 0) {
    const colW2 = [1800, 3780, 3780];
    children.push(
      buildDataTable(
        ["Date", "Business Moment", "Why It Matters"],
        bizDates.map((d) => [d.date, d.moment, d.whyItMatters]),
        colW2
      )
    );
  } else {
    children.push(bodyParagraph("[Add key business dates and why they matter.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 3: Delivery Milestones ─────────────────────────────
  children.push(sectionHeader("3", "Project Delivery Milestones"));
  children.push(
    guidanceNote(
      "Our internal roadmap for getting this done. Be realistic\u2014build in buffer for the inevitable \u201Cone more question\u201D from stakeholders."
    )
  );
  const milestones = data.deliveryMilestones || [];
  if (milestones.length > 0) {
    const colW3 = [1800, 4280, 3280];
    children.push(
      buildDataTable(
        ["Target Date", "Milestone", "Owner / Notes"],
        milestones.map((m) => [m.targetDate, m.milestone, m.ownerNotes]),
        colW3
      )
    );
  } else {
    children.push(bodyParagraph("[Add delivery milestones with dates and owners.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 4: Hypotheses ──────────────────────────────────────
  children.push(sectionHeader("4", "Hypotheses to Prove or Disprove"));
  children.push(
    guidanceNote(
      "Give the analyst a head start. What do you think is true? What are you hoping the data confirms (or challenges)? No wrong answers here\u2014hunches count."
    )
  );
  const hypotheses = data.hypotheses || [];
  if (hypotheses.length > 0) {
    hypotheses.forEach((h) => children.push(bulletItem(h)));
  } else {
    children.push(bodyParagraph("[List your working hypotheses.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 5: Knowledge Gaps ──────────────────────────────────
  children.push(sectionHeader("5", "Biggest Knowledge Gaps"));
  children.push(
    guidanceNote(
      "What don\u2019t we know? Being upfront about this saves everyone a lot of pain later. If you\u2019re not sure whether something is knowable, list it anyway."
    )
  );
  const gaps = data.knowledgeGaps || [];
  if (gaps.length > 0) {
    gaps.forEach((g) => children.push(bulletItem(g)));
  } else {
    children.push(bodyParagraph("[List the biggest unknowns and uncertainties.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 6: What We Already Know ────────────────────────────
  children.push(sectionHeader("6", "What We Already Know"));
  children.push(
    guidanceNote(
      "Don\u2019t make the analyst reinvent the wheel. What prior work, reports, studies, or even hallway conversations are relevant? Drop links, file names, or contact names."
    )
  );
  const priorWork = data.priorWork || [];
  if (priorWork.length > 0) {
    priorWork.forEach((p) => children.push(bulletItem(p)));
  } else {
    children.push(bodyParagraph("[List relevant prior work, reports, and resources.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 7: Definitions & Scope ─────────────────────────────
  children.push(sectionHeader("7", "Definitions & Scope"));
  children.push(
    guidanceNote(
      "Nail this down now so we don\u2019t end up three weeks in arguing about what counts as in-scope. If you\u2019re not sure, flag it and we\u2019ll align during kickoff."
    )
  );

  const defs = data.definitions || {};
  if (defs.scope) {
    children.push(subHeader("Scope"));
    children.push(bodyParagraph(defs.scope));
  }

  const groupings = defs.groupings || [];
  if (groupings.length > 0) {
    children.push(subHeader("Groupings"));
    const gCols = [3120, 3120, 3120];
    children.push(
      buildDataTable(
        ["Name", "Range / Code", "Count"],
        groupings.map((g) => [g.name, g.range || g.code || "", g.count || ""]),
        gCols
      )
    );
  }

  const metrics = defs.metrics || [];
  if (metrics.length > 0) {
    children.push(subHeader("Metrics We\u2019ll Use"));
    metrics.forEach((m) => children.push(bulletItem(m)));
  }

  if (!defs.scope && groupings.length === 0 && metrics.length === 0) {
    children.push(bodyParagraph("[Define scope, groupings, and metrics.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 8: Success Criteria ────────────────────────────────
  children.push(sectionHeader("8", "Success Criteria"));
  children.push(
    guidanceNote(
      "How will we know this project actually helped? Set the bar now so we\u2019re not debating it after the fact."
    )
  );

  const success = data.successCriteria || {};
  const successIf = success.successIf || [];
  const fellShort = success.fellShortIf || [];

  if (successIf.length > 0) {
    children.push(subHeader("The analysis is successful if\u2026"));
    successIf.forEach((s) => children.push(bulletItem(s)));
  }
  if (fellShort.length > 0) {
    children.push(spacer(80));
    children.push(subHeader("We\u2019ll know it fell short if\u2026"));
    fellShort.forEach((f) => children.push(bulletItem(f)));
  }
  if (successIf.length === 0 && fellShort.length === 0) {
    children.push(bodyParagraph("[Define what success and failure look like.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 9: Who's Making the Call? ──────────────────────────
  children.push(sectionHeader("9", "Who\u2019s Making the Call?"));
  children.push(
    guidanceNote(
      "These are the people who will actually use this analysis to make a decision. Knowing the audience helps us frame the story the right way."
    )
  );
  const dm = data.decisionMakers || [];
  if (dm.length > 0) {
    const colW9 = [2340, 2340, 4680];
    children.push(
      buildDataTable(
        ["Name", "Role", "How They\u2019ll Use It"],
        dm.map((d) => [d.name, d.role, d.howTheyUseIt]),
        colW9
      )
    );
  } else {
    children.push(bodyParagraph("[List the key decision-makers.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Section 10: People to Talk To ──────────────────────────────
  children.push(sectionHeader("10", "People to Talk To"));
  children.push(
    guidanceNote(
      "The data won\u2019t tell us everything. These folks have context that lives in their heads, not in a database. Try to schedule these early\u2014calendars fill up fast."
    )
  );
  const smes = data.smes || [];
  if (smes.length > 0) {
    const colW10 = [1800, 2280, 5280];
    children.push(
      buildDataTable(
        ["Name", "Knows About", "Questions to Ask"],
        smes.map((s) => [s.name, s.knowsAbout, s.questionsToAsk]),
        colW10
      )
    );
  } else {
    children.push(bodyParagraph("[List subject matter experts to interview.]", { color: C.placeholder }));
  }
  children.push(spacer(200));

  // ─ Sign-off ───────────────────────────────────────────────────
  children.push(
    new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      columnWidths: [CONTENT_WIDTH],
      rows: [
        new TableRow({
          children: [
            new TableCell({
              borders,
              width: { size: CONTENT_WIDTH, type: WidthType.DXA },
              margins: { top: 160, bottom: 160, left: 160, right: 160 },
              children: [
                new Paragraph({
                  spacing: { after: 200 },
                  children: [new TextRun({ text: "Sign-off", bold: true, font: FONT, size: 20, color: C.navy })],
                }),
                new Paragraph({
                  spacing: { after: 100 },
                  children: [
                    new TextRun({
                      text: "Requestor: ________________________    Date: __________",
                      font: FONT, size: 20, color: C.body,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "Lead Analyst: ______________________    Date: __________",
                      font: FONT, size: 20, color: C.body,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );

  // ── Assemble document ─────────────────────────────────────────
  const doc = new Document({
    numbering: { config: numberingConfig },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: teamName.toUpperCase().replace(/\s+TEAM$/i, "").trim() + "  |  PROJECT BRIEF",
                    font: FONT, size: 16, color: C.guidance,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: "Page ", font: FONT, size: 16, color: C.guidance }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: C.guidance }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`Brief written to ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
