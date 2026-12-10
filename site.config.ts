import type { SiteConfig } from "#shared/seo";

// Project #9 · PDF & Documents · local: http://localhost:4201
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Printables",
  tagline: "Free Printables tools that run in your browser",
  description: "Printables for families, teachers, schools and tuition centres: Dual calendar printable, Weekly planner printable, Grocery list printable, School timetable printable, Exam result card template, Fee voucher template, Tuition attendance sheet, Graph and lined paper generator, Name tracing worksheets, Weekly meal plan printable, Doctor visit question list, Elderly care schedule, Multiplication table printer, Math worksheet generator, Chore chart maker. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-printkit.netlify.app",
  theme: { accent: "#e9ea7b" },
  tools: [
    { slug: "", name: "Dual calendar printable", description: "Dual calendar printable — Islamic + Gregorian. Free, private and works in your browser; nothing is uploaded." },
    { slug: "weekly-planner-printable", name: "Weekly planner printable", description: "Weekly planner printable — Custom layouts. Free, private and works in your browser; nothing is uploaded." },
    { slug: "grocery-list-printable", name: "Grocery list printable", description: "Grocery list printable — Categories. Free, private and works in your browser; nothing is uploaded." },
    { slug: "school-timetable-printable", name: "School timetable printable", description: "School timetable printable — Periods and days. Free, private and works in your browser; nothing is uploaded." },
    { slug: "exam-result-card-template", name: "Exam result card template", description: "Exam result card template — For schools. Free, private and works in your browser; nothing is uploaded." },
    { slug: "fee-voucher-template", name: "Fee voucher template", description: "Fee voucher template — For schools and academies. Free, private and works in your browser; nothing is uploaded." },
    { slug: "tuition-attendance-sheet", name: "Tuition attendance sheet", description: "Tuition attendance sheet — Monthly. Free, private and works in your browser; nothing is uploaded." },
    { slug: "graph-and-lined-paper-generator", name: "Graph and lined paper generator", description: "Graph and lined paper generator — Printable paper. Free, private and works in your browser; nothing is uploaded." },
    { slug: "name-tracing-worksheets", name: "Name tracing worksheets", description: "Name tracing worksheets — For kids. Free, private and works in your browser; nothing is uploaded." },
    { slug: "weekly-meal-plan-printable", name: "Weekly meal plan printable", description: "Weekly meal plan printable — Family menus. Free, private and works in your browser; nothing is uploaded." },
    { slug: "doctor-visit-question-list", name: "Doctor visit question list", description: "Doctor visit question list — Printable checklist. Free, private and works in your browser; nothing is uploaded." },
    { slug: "elderly-care-schedule", name: "Elderly care schedule", description: "Elderly care schedule — Care tasks and times. Free, private and works in your browser; nothing is uploaded." },
    { slug: "multiplication-table-printer", name: "Multiplication table printer", description: "Multiplication table printer — Printable tables. Free, private and works in your browser; nothing is uploaded." },
    { slug: "math-worksheet-generator", name: "Math worksheet generator", description: "Math worksheet generator — Printable for kids. Free, private and works in your browser; nothing is uploaded." },
    { slug: "chore-chart-maker", name: "Chore chart maker", description: "Chore chart maker — Family chores. Free, private and works in your browser; nothing is uploaded." },
  ],
};
