# Input Schema for generate_brief.js

The generation script expects a JSON file with this structure. All fields are optional -- the script will gracefully handle missing data by inserting placeholder text.

```json
{
  "metadata": {
    "projectName": "Q3 Premium Snacks Portfolio Rationalization",
    "requestor": "Sarah Chen, VP of Brand Strategy",
    "dateSubmitted": "February 5, 2026",
    "analystAssigned": "[To be assigned]",
    "priority": "High - Board presentation dependent",
    "targetCompletion": "March 6, 2026",
    "teamName": "Data & Analytics Consulting Team"
  },

  "decision": "Leadership needs to decide which SKUs in the Premium Snacks portfolio to keep, reposition, or kill before the FY27 planning cycle kicks off.",

  "businessDates": [
    {
      "date": "Mar 15, 2026",
      "moment": "Brand portfolio review - board meeting",
      "whyItMatters": "Board votes on the SKU plan"
    }
  ],

  "deliveryMilestones": [
    {
      "targetDate": "Feb 10, 2026",
      "milestone": "Kickoff call with Sarah & team",
      "ownerNotes": "Analyst + requestor"
    }
  ],

  "hypotheses": [
    "A small chunk of SKUs (maybe 10-15) probably drives 80%+ of gross margin.",
    "Some of the heritage SKUs are likely underperforming on margin but may be protecting shelf space."
  ],

  "knowledgeGaps": [
    "We have no good data on what happens to shelf space if we cut SKUs.",
    "DTC and retail data haven't been connected yet."
  ],

  "priorWork": [
    "McKinsey did an Annual Portfolio Review in 2024 recommending a 30% SKU reduction.",
    "Finance did a fully-loaded cost allocation by SKU in November 2025."
  ],

  "definitions": {
    "scope": "Premium Snacks only - everything under brand codes PS-100 through PS-499.",
    "groupings": [
      { "name": "Classic Crunch", "range": "PS-100 to PS-149", "count": "12" }
    ],
    "metrics": [
      "Gross Margin - Fully-loaded allocation from Finance.",
      "Revenue - Net revenue after trade spend."
    ]
  },

  "successCriteria": {
    "successIf": [
      "Leadership can walk into the board meeting with a clear, defensible recommendation.",
      "The recommendation preserves at least 90% of current portfolio revenue."
    ],
    "fellShortIf": [
      "The output just confirms what everyone already believed.",
      "Stakeholders need a follow-up analysis to fill gaps."
    ]
  },

  "decisionMakers": [
    {
      "name": "Sarah Chen",
      "role": "VP, Brand Strategy",
      "howTheyUseIt": "Owns the SKU recommendation to the board"
    }
  ],

  "smes": [
    {
      "name": "Tom Reeves",
      "knowsAbout": "Trade Marketing",
      "questionsToAsk": "Do any retailers have contractual SKU minimums?"
    }
  ]
}
```

## Field Notes

- **metadata.teamName**: Appears in the title banner subtitle and the page header. Defaults to "Data & Analytics Consulting Team".
- **metadata.analystAssigned**: Use "[To be assigned]" if unknown -- this will render in gray placeholder color.
- **decision**: Should be a single, specific paragraph. Not a list of objectives.
- **definitions.groupings**: Optional. Only include if the project has meaningful product/category groupings.
- **definitions.metrics**: List the specific metrics and their sources. Be precise about what "revenue" or "margin" means in this context.
- All array fields accept any number of items. The script handles 0 items gracefully.
