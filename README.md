# Printables (toolvanta-printkit.netlify.app)

Printables makes paper things that families, teachers and tuition centres print every week: an Islamic and Gregorian calendar, school timetables, fee vouchers, result cards, attendance sheets, math worksheets, tracing sheets and home planners. It is for a parent in Rawalpindi who wants a chore chart tonight, a tuition teacher in Hyderabad who needs a monthly attendance register, and a small school office in Multan that still prints fee vouchers in three parts. This README is the build prompt: an agent given only this file should be able to finish the site to the standard below.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-printkit.netlify.app |
| Category | B. PDF & Documents |
| Sister projects | PDF Studio (pdfweave), Docs Kit (fileconvertlab, folder `fileconvertly`), Business Document Maker (dockit), Office Letter Generator (letterkit) |
| Local dev port | 4201 (`npm run dev`, then http://localhost:4201) |
| Tools ready | 0 of 15 (all coming soon; the live site shows the shared coming-soon page) |
| Audience 1: parents | Mothers and fathers who print a weekly planner, a meal plan, a grocery list or a chore chart and stick it on the fridge; they want it to look tidy and fit on one A4 sheet |
| Audience 2: teachers and tuition centres | Primary teachers and home tutors who need worksheets with answer keys, tracing sheets, graph paper and monthly attendance registers, printed in batches |
| Audience 3: small school offices | Private schools and academies of 100 to 800 students that print timetables, result cards and three-part fee vouchers without a school management system |
| Audience 4: carers | Family members looking after an elderly parent or preparing for a doctor's appointment, who need a clear medicine schedule or a list of questions |
| One-line promise | Pick a printable, change a few settings, and print a clean, exact-size page in under a minute, without signing up or uploading anything |

## 2. Prompt for the AI agent

You are building Printables, a static website of 15 printable generators at toolvanta-printkit.netlify.app. Each tool produces one or more print-ready pages: a dual Islamic and Gregorian calendar, a weekly planner, a grocery list, a school timetable, an exam result card, a three-part fee voucher, a tuition attendance sheet, graph and lined paper, name tracing worksheets, a weekly meal plan, a doctor visit question list, an elderly care schedule, multiplication tables, math worksheets and a chore chart.

Your users are parents, primary teachers, home tutors, small school offices and family carers, mostly in Pakistan and other South Asian and Gulf households, and anyone who searches for a free printable. They print on ordinary home or office printers, usually A4, sometimes Letter. They want the page to look neat, use little ink, and come out at the right size: graph paper squares must be exactly 5 mm, and a fee voucher must cut cleanly into three parts.

The standard to beat is the printable sites that sell PDF packs behind email sign-ups, and the design apps that make you drag boxes around for twenty minutes. Beat them with forms that need three or four choices, a live preview of the real page, exact measurements, ink-saving options, batch printing for classes, answer keys, and Urdu and English labels.

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no sign-up. Pages are drawn as SVG in the browser and exported to PDF and PNG on the device.
- Next.js static export (`output: "export"`). Page shells, intros, steps and FAQs render at build time; generators are client components.
- English plus 10 languages (es, pt, fr, de, ru, ar, ur, hi, id, zh) as in section 6, including printable labels in Urdu and Arabic.
- The identity in section 5: Fredoka and Nunito, brand colour #F97316 used as a fill and never as text, the magazine layout, and the dotted cut line detail.
- Technical SEO from section 7 and on-page SEO from section 8.
- The quality bar in section 9: no AI-sounding copy, no em or en dashes, typed code, tests for every generator.

Order of work: build the shared page engine in `lib/print/` first (millimetre-based SVG pages, paper sizes, margins, ink-saving mode, PDF and PNG export, print stylesheet, batch rendering in a Web Worker) with tests. Then build the dual calendar on `/` and set `ready: true`. Then graph and lined paper, multiplication tables, math worksheets and the school timetable, then the rest in the build order in section 3. Add locales once the first five tools are finished. Finish with the logo files, OG images and Lighthouse checks.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Dual calendar printable | `/` | Coming soon | P1 |
| Graph and lined paper generator | `/graph-and-lined-paper-generator/` | Coming soon | P1 |
| Multiplication table printer | `/multiplication-table-printer/` | Coming soon | P1 |
| Math worksheet generator | `/math-worksheet-generator/` | Coming soon | P1 |
| School timetable printable | `/school-timetable-printable/` | Coming soon | P1 |
| Name tracing worksheets | `/name-tracing-worksheets/` | Coming soon | P2 |
| Weekly planner printable | `/weekly-planner-printable/` | Coming soon | P2 |
| Chore chart maker | `/chore-chart-maker/` | Coming soon | P2 |
| Fee voucher template | `/fee-voucher-template/` | Coming soon | P2 |
| Exam result card template | `/exam-result-card-template/` | Coming soon | P2 |
| Tuition attendance sheet | `/tuition-attendance-sheet/` | Coming soon | P2 |
| Grocery list printable | `/grocery-list-printable/` | Coming soon | P3 |
| Weekly meal plan printable | `/weekly-meal-plan-printable/` | Coming soon | P3 |
| Doctor visit question list | `/doctor-visit-question-list/` | Coming soon | P3 |
| Elderly care schedule | `/elderly-care-schedule/` | Coming soon | P3 |

No tool is finished yet. Each route is a placeholder that renders the shared `ToolPage` with a "Coming soon" line, so every tool below needs a full build.

### Shared page engine (used by every tool)

- **Units.** Every page is an SVG with a `viewBox` in millimetres. A4 is 210 x 297 mm, Letter 215.9 x 279.4 mm, A5 148 x 210 mm, A3 297 x 420 mm. Orientation portrait or landscape.
- **Margins.** 5 to 25 mm, default 10 mm, with a "Printer safe area" note: most home printers cannot print the outer 3 to 5 mm.
- **Ink saver.** Every tool has Colour, Light (tints at 15%, thin lines) and Black and white modes. Light is the default for full-page grids.
- **Header and footer.** Optional title, name line, date line and small footer text, all editable; a tiny "toolvanta-printkit.netlify.app" footer that can be switched off.
- **Output.** Print through a print stylesheet that sets `@page` size and zero browser margins with a reminder to choose "Actual size" or "100%"; Download PDF with `pdf-lib` loaded on demand, drawing SVG paths and embedded Nunito subsets for Latin text; Download PNG at 150 or 300 dpi via an offscreen canvas; Urdu and Arabic pages use the browser's print to PDF because pdf-lib does not shape those scripts.
- **Batch.** Tools that print per student or per day render pages in a Web Worker with a progress bar ("Page 14 of 40") and a Cancel button, and produce one multi-page PDF.
- **Seeded randomness.** Worksheets use a seeded random generator (mulberry32) so a seed in the share link reproduces the same sheet.
- **Privacy.** Everything is drawn in the browser. Settings are saved to `localStorage` as `printkit:<tool>:settings`. Student names, fee data and health details are saved only if the user ticks "Remember on this device".

### Dual calendar printable

Route `/`. A Gregorian calendar with the Islamic (Hijri) date in every day cell.

- **Default flow:** the current Gregorian month on A4 landscape, each cell showing the day number large and the Hijri day small, with Hijri month names in the header (for example "March 2026 · Ramadan to Shawwal 1447").
- **Inputs and controls:**
  - Range: one month (default), three months on a page, a full year on one page, or 12 monthly pages.
  - Start month and year; week starts on Monday (default for Pakistan), Sunday or Saturday.
  - Hijri calculation: Umm al-Qura via `Intl.DateTimeFormat` with `islamic-umalqura` (default), or civil tabular. Adjustment of -2 to +2 days, because the Pakistani calendar follows moon sighting by the Ruet-e-Hilal Committee and can differ by a day or two.
  - Labels: English, Urdu or Arabic month names; numerals Latin, Urdu (۱۲۳) or Arabic-Indic (١٢٣).
  - Show: Islamic dates of note (from a data file), Pakistani public holidays (data file), moon phase dot, week numbers, notes lines under each week.
  - Weekend shading on chosen days (Saturday and Sunday, Sunday only, Friday and Saturday).
  - Personal dates: up to 30 events (birthdays, exams) with a short label.
- **Outputs:** A4 or Letter, portrait or landscape; PDF of one page or 12 pages; PNG; print.
- **Advanced options:** a wall calendar layout with a photo area left blank for a child's drawing; a "Ramadan timetable" variant listing each day of Ramadan with blank Sehri and Iftar columns to fill in by hand (the site does not compute prayer or fasting times).
- **Validation and edge cases:** months that need six week rows (fit by shrinking rows, never by cutting); a Hijri month change in mid-month shown in the header and with a thin divider in the cells; adjustment that moves a holiday across a month boundary; years outside 1900 to 2100 refused; browsers without the `islamic-umalqura` calendar fall back to the tabular calculation with a visible note.
- **Presets and examples:** Ramadan 1447 month (dates computed, marked as subject to moon sighting), school year calendar August to June, a year-on-a-page for a Karachi office wall.
- **Formula or method:** Hijri dates from the browser's `Intl` Umm al-Qura calendar, plus the user's adjustment; tabular fallback uses the standard 30-year arithmetical cycle. Holiday and Islamic date lists live in `lib/print/data/calendar-events.ts` with a `lastChecked` date shown on the page and must be checked against the Government of Pakistan holiday notification before launch.
- **Privacy note:** personal events stay in `localStorage` only if remembered.

**Upgrades for best in class:** a "print just this week" strip for a desk, and an `.ics` export of personal events so the paper and the phone match.

### Graph and lined paper generator

Route `/graph-and-lined-paper-generator/`. Exact-size paper for maths, handwriting, drawing and engineering.

- **Default flow:** 5 mm squared graph paper on A4 portrait in light grey, ready to print.
- **Inputs and controls:**
  - Type: square grid, dot grid, isometric (triangle) grid, hexagon grid, polar, lined, four-line handwriting, Urdu writing lines (wider spacing for Nastaliq), music staff, Cornell notes, engineering grid with axes.
  - Spacing in mm: 1 to 25 for grids (default 5), lined presets wide rule 8.7 mm, college rule 7.1 mm, narrow rule 6.35 mm, or custom.
  - Major line every N lines (default 5 for 1 mm and 2 mm grids, 10 for 1 mm graph), major and minor weights (0.1 to 0.6 mm).
  - Line colour (grey, blue, green, red, black) and ink saver mode; dot size 0.2 to 1 mm.
  - Margin line (red, left or right), header area, page numbers.
  - Axes: origin position, tick labels every N squares.
- **Outputs:** vector PDF (lines stay sharp at any zoom), PNG, print; multi-page PDF of up to 50 identical pages.
- **Advanced options:** mixed page (top half lined, bottom half blank for drawing), handwriting lines with a dotted midline and coloured baseline for young children.
- **Validation and edge cases:** spacing smaller than 1 mm refused (prints as grey mush); spacing that does not divide the area evenly is centred with equal leftover margins; dot size larger than half the spacing; a ruler check box: a 100 mm bar printed in the corner so the user can measure that the printer did not scale the page.
- **Presets and examples:** 5 mm maths copy, 1 cm graph for Class 5 bar charts, 2 mm engineering, four-line English copy for nursery, Urdu Khushkhati practice lines.
- **Formula or method:** line positions are `margin + i x spacing` in mm, drawn as SVG paths. No raster.
- **Privacy note:** only settings are saved.

**Upgrades for best in class:** a printer calibration helper that compares the printed 100 mm bar with a ruler and stores a scale correction, and a booklet mode that imposes A5 pages on A4.

### Multiplication table printer

Route `/multiplication-table-printer/`. Tables for learning, display and practice.

- **Default flow:** tables 2 to 10, up to x10, four tables per A4 page, colour headings.
- **Inputs and controls:**
  - Tables from 1 to 30 (range or pick individual), up to x10, x12 or x20.
  - Layout: individual tables (1, 2, 4, 6 or 9 per page), a full grid chart (10 x 10, 12 x 12 or 20 x 20), or a bookmark strip (6 per page).
  - Practice mode: hide a share of answers (25%, 50%, all) at random, or hide the same position each time; include an answer key page.
  - Order: in sequence or shuffled for practice.
  - Numerals: Latin, Urdu or Arabic-Indic; labels "2 x 3 = 6" or Urdu style "۲ ضرب ۳ = ۶".
  - Font size: small, medium, large (for young children).
- **Outputs:** PDF, PNG, print; answer key on a separate page.
- **Advanced options:** times-table test sheet with a timer box and score box; highlight square numbers on the grid chart.
- **Validation and edge cases:** a range like 15 to 5 (swapped automatically); up to x20 with 9 per page (too small; suggests 4); hiding 100% with no answer key ticked (warns).
- **Presets and examples:** Class 2 tables 2 to 5, Class 3 tables 2 to 12, 13 to 20 for older pupils, Urdu medium school table chart.
- **Formula or method:** products computed as integers; tests confirm every cell of the 20 x 20 grid.
- **Privacy note:** only settings are saved.

**Upgrades for best in class:** a weekly practice pack (5 sheets, one per day, gradually hiding more answers) generated from one seed.

### Math worksheet generator

Route `/math-worksheet-generator/`. Arithmetic practice sheets with answer keys.

- **Default flow:** 20 two-digit addition problems without carrying, vertical layout, answer key on page 2.
- **Inputs and controls:**
  - Operation: addition, subtraction, multiplication, division, or a mix with chosen weights.
  - Digits for each operand (1 to 5 digits), or explicit min and max values.
  - Addition: carrying allowed, never, or always. Subtraction: borrowing allowed, never, or always; results never negative (default on).
  - Division: exact only (default) or with remainders; divisor range.
  - Number of problems: 10 to 100; columns 2 to 5; layout vertical (stacked) or horizontal (inline).
  - Missing number mode (`7 + _ = 12`).
  - Header: name, date, class, score box, time taken box.
  - Seed: shown and editable; "New sheet" draws a new seed.
- **Outputs:** worksheet PDF with answer key, PNG, print; multiple versions (A, B, C) with different seeds for a class so neighbours do not copy.
- **Advanced options:** word problems from a hand-written template bank with Pakistani names and items (for example "Hira buys 3 kg of apples at Rs 240 per kg"), clearly marked as practice values, not real prices; decimal and money problems in rupees and paisa.
- **Validation and edge cases:** settings that cannot produce enough unique problems (for example 1-digit addition without carrying, 100 problems) show the maximum possible and allow repeats only with consent; division with a zero divisor never generated; operand ranges with min above max swapped; very wide numbers shrink the font rather than overflow.
- **Presets and examples:** KG counting sums to 10, Class 1 addition to 20, Class 3 borrowing practice, Class 4 long division, Class 5 mixed review.
- **Formula or method:** problem generation from the seeded generator, with constraint filters for carry and borrow checked digit by digit; answers computed with integer arithmetic. Tests check that "no carrying" sheets truly never carry.
- **Privacy note:** only settings and seeds are saved.

**Upgrades for best in class:** a teacher mode that prints a class set with names from a pasted list, each with its own seed and a combined answer key.

### School timetable printable

Route `/school-timetable-printable/`. Class and teacher timetables.

- **Default flow:** a Monday to Saturday timetable with 8 periods, a break after period 4, short Friday, example subjects for Class 6.
- **Inputs and controls:**
  - School days (any of Monday to Sunday), periods per day (1 to 12), start time, period length in minutes (25 to 90), break after period N with its length, and a different schedule for Friday (shorter day for Jumu'ah).
  - Subjects list with short codes and colours (English, Urdu, Mathematics, General Science, Islamiat, Social Studies, Computer, Art), teachers per subject, rooms.
  - Grid editing: click a cell and pick a subject; copy a day to another day; drag across cells to fill.
  - View: class timetable, teacher timetable (computed from all class timetables entered on this device), or a personal student timetable.
  - Labels in English or Urdu; times in 12-hour or 24-hour format.
- **Outputs:** A4 landscape PDF, PNG, print; batch PDF of all classes; teacher clash list.
- **Advanced options:** a school-wide master grid on A3; assembly row; "zero period" before school.
- **Validation and edge cases:** a teacher in two classes in the same period (clash highlighted in both); a subject with no teacher; end time past 17:00 (notice); period lengths that do not fit the school day; Ramadan timings as an alternate schedule.
- **Presets and examples:** primary school in Multan (Monday to Saturday), O Level school in Lahore (Monday to Friday), madrasa evening timetable, tuition academy two-shift schedule.
- **Formula or method:** period times computed from start time, period lengths and breaks; tests check that the Friday schedule ends at the right time.
- **Privacy note:** teacher names and timetables stay in `localStorage` only if remembered.

**Upgrades for best in class:** import from a pasted spreadsheet grid, and export of the teacher view as a separate PDF per teacher.

### Name tracing worksheets

Route `/name-tracing-worksheets/`. Handwriting practice with a child's name or any words.

- **Default flow:** the name "Ali" in dotted print letters on four-line guides, repeated on 6 rows, with a start dot and arrow on the first row.
- **Inputs and controls:**
  - Text: one name or a list of words (up to 12), uppercase, lowercase, or title case.
  - Style: dotted outline, dashed centre line, faded grey, or "first letter solid then fade".
  - Letter size: 15, 20, 25 or 30 mm line height for different ages.
  - Rows per page and repetitions; blank rows for free writing at the end.
  - Guides: four-line (sky line, midline dotted, baseline, descender line), with colours for children who learn by colour lines.
  - Stroke order hints: start dots and numbered arrows on the first instance of each letter.
- **Outputs:** PDF, PNG, print; batch mode makes one page per child name from a pasted class list.
- **Advanced options:** Urdu letter practice for individual huroof (alif to yay) in isolated forms with dotted guides, added after review by an Urdu teacher; numbers 0 to 9.
- **Validation and edge cases:** characters outside the supported set (accented Latin letters are mapped, other scripts are refused with a message); names longer than the line (reduce size or wrap per word); empty text.
- **Presets and examples:** a nursery class list in Islamabad, days of the week, colours, the child's full name.
- **Formula or method:** letters are drawn from hand-built single-stroke SVG paths for a to z, A to Z and 0 to 9 stored in `lib/print/glyphs.ts`, so tracing follows real pen strokes and no third font family is needed; each glyph has a start point and stroke order for the arrows.
- **Privacy note:** class lists are not saved unless remembered.

**Upgrades for best in class:** a cursive (joined) style once its stroke paths are drawn and checked by a teacher, and a "trace then copy" layout.

### Weekly planner printable

Route `/weekly-planner-printable/`. A one-page week to plan by hand.

- **Default flow:** A4 landscape, Monday to Sunday columns, a priorities box and a notes box.
- **Inputs and controls:**
  - Layout: columns (7 days side by side), rows (days stacked), time-blocked (hourly from a start to end hour, 30 or 60 minute rows), or a two-page spread for A5 binders.
  - Week starts on Monday, Sunday or Saturday; dated (pick the week) or undated.
  - Boxes: priorities, to-do with checkboxes, habit tracker (up to 6 habits x 7 days), water intake, notes, "next week" box.
  - Optional five daily prayer tick boxes per day (labels only; no times computed).
  - Labels in English or Urdu; colour accent from four ink-friendly choices.
- **Outputs:** PDF (one week or 4, 13 or 52 dated weeks), PNG, print.
- **Advanced options:** student variant with subjects and homework columns; work variant with meetings column.
- **Validation and edge cases:** time-blocked range too long for the page (row height below 5 mm is refused); 52-week batch runs in the worker.
- **Presets and examples:** exam-month study planner, Ramadan week with Sehri and Iftar boxes, a working mother's planner.
- **Formula or method:** dates from the chosen start date; week numbering in ISO 8601 when shown.
- **Privacy note:** only settings are saved.

**Upgrades for best in class:** a monthly overview page that can be added in front of a batch of weeks.

### Chore chart maker

Route `/chore-chart-maker/`. Weekly chore charts for children with tick or star boxes.

- **Default flow:** one child, six chores, Monday to Sunday, star boxes and a reward line.
- **Inputs and controls:**
  - Children: up to 6 names, one chart each or a shared family chart.
  - Chores: pick from age groups (3 to 5, 6 to 8, 9 to 12, teens), such as "make your bed", "put shoes on the rack", "water the plants", "set the dastarkhwan", or write your own; each chore gets a line icon from the site's icon set.
  - Days and frequency per chore (daily, chosen days).
  - Mark style: empty box, star outline, circle to colour in.
  - Reward: text (for example "Park trip on Sunday") and points needed.
- **Outputs:** PDF, PNG, print; one page per child in batch.
- **Advanced options:** monthly chart; a "chore cards" page to cut out (dotted cut lines).
- **Validation and edge cases:** more than 12 chores on one chart (suggests a second page); empty names; very long chore text (wraps to two lines, then refuses).
- **Presets and examples:** a 5-year-old's morning routine, siblings sharing kitchen jobs, Ramadan helper chart.
- **Formula or method:** none beyond layout.
- **Privacy note:** names saved only if remembered.

**Upgrades for best in class:** a sticker sheet of matching icons on the same PDF.

### Fee voucher template

Route `/fee-voucher-template/`. Three-part fee vouchers for schools and academies.

- **Default flow:** one A4 landscape sheet with three copies (Bank, School, Student) side by side, cut lines between them, filled with an example monthly fee.
- **Inputs and controls:**
  - School or academy name, logo (picked from disk, kept in memory), address, phone.
  - Bank name, branch, account title, account number or IBAN (validated with the mod 97 check).
  - Voucher number pattern, issue date, due date, and a late fee after the due date (fixed amount or per day).
  - Student fields: name, father's name, class, section, roll or GR number, month or term.
  - Fee heads: tuition, admission, exam, annual charges, transport, computer lab, arrears, discount (sibling or merit, as a negative line). Amounts in PKR by default; currency selectable.
  - Totals: payable by due date and payable after due date, both in figures and words.
  - Copies: 2 or 3 per page; labels editable.
- **Outputs:** PDF and print; batch PDF of a whole class from a pasted list (name, father's name, roll number, optional per-student arrears and discount).
- **Advanced options:** Urdu labels; a payment instructions box; a QR code for the voucher number generated locally (no payment link).
- **Validation and edge cases:** discount larger than total; due date before issue date; empty bank details; amounts with commas; per-day late fee over a long period (shows the computed amount for the date chosen); voucher numbers that repeat in a batch.
- **Presets and examples:** monthly fee for a Class 4 student in Gujranwala, quarterly academy fee in Peshawar, admission fee voucher.
- **Formula or method:** total = sum of heads minus discounts; late total = total + late fee; amount in words in the South Asian system for PKR. The page states that this is a school's own voucher and not a bank-issued challan or a government PSID.
- **Privacy note:** class lists and amounts stay in the browser and are not saved by default.

**Upgrades for best in class:** a fee register page summarising the whole batch (students, totals, received column to fill by hand).

### Exam result card template

Route `/exam-result-card-template/`. Result cards for schools and academies.

- **Default flow:** one A4 portrait card for an example Class 7 student with 8 subjects, totals, percentage and grade.
- **Inputs and controls:**
  - School details, logo, exam name (for example "First Term Examination 2026"), session.
  - Student: name, father's name, class, section, roll number, attendance (days present of total).
  - Subjects: name, total marks, passing marks, obtained marks; theory and practical split optional.
  - Grading scheme: editable table of percentage ranges and grades, with remarks per grade; a common A+ to F preset that the school must confirm matches its own policy.
  - Position in class: computed in batch mode, or entered.
  - Remarks: class teacher remark and principal remark, with a short list of plain suggestions.
  - Signature lines: class teacher, principal, parent.
- **Outputs:** PDF, print; batch from a pasted marks sheet (one row per student, one column per subject); class summary page with averages per subject.
- **Advanced options:** two cards per A4 (A5 size); Urdu labels; graph of subject percentages (simple bars, printed in grey).
- **Validation and edge cases:** obtained marks above total; absent students (marked "Abs" and excluded from position); ties in position (shared rank, next rank skipped); a grading table with gaps or overlaps; passing marks above total.
- **Presets and examples:** primary school term result, Class 9 send-up result for a Lahore school, tuition centre monthly test card.
- **Formula or method:** percentage = obtained total / maximum total x 100, rounded to 2 decimals; grade from the school's own table; rank by percentage with standard competition ranking (1, 2, 2, 4). Tests use a 10-student sample with ties and an absentee.
- **Privacy note:** marks and names are not saved by default.

**Upgrades for best in class:** progress cards comparing two terms side by side.

### Tuition attendance sheet

Route `/tuition-attendance-sheet/`. Monthly attendance registers for tuition centres and classes.

- **Default flow:** one month, 25 student rows, day columns with Sundays shaded, P, A and L legend.
- **Inputs and controls:**
  - Month and year; days off (weekday pattern and specific dates).
  - Students: paste a list or leave blank rows (10 to 40 rows).
  - Columns: day numbers with weekday initials, total present, total absent, fee paid tick and date, remarks.
  - Session label: morning or evening batch, subject, teacher.
- **Outputs:** A4 landscape PDF, print; 12-month batch.
- **Advanced options:** fee register only (no daily columns); weekly sheet for small groups.
- **Validation and edge cases:** more than 40 names (splits into two pages with continued numbering); a month with 31 days on A4 portrait (forces landscape).
- **Presets and examples:** evening Matric maths batch in Karachi, Quran class register, home tuition for 3 siblings.
- **Formula or method:** day columns from the calendar; totals are blank boxes to fill by hand.
- **Privacy note:** student lists saved only if remembered.

**Upgrades for best in class:** printing a blank sheet with the next month already dated so a tutor can stock up.

### Grocery list printable

Route `/grocery-list-printable/`. A categorised shopping list to print or fill in.

- **Default flow:** a two-column A4 list with categories and ticked common items blank for quantities.
- **Inputs and controls:**
  - Categories: vegetables (sabzi), fruit, dairy, meat and chicken, bread and bakery, dry goods (atta, chawal, daal, sugar), spices (masala), oil and ghee, snacks, cleaning, personal care, baby items. Rename, reorder, hide.
  - Items: preset items per category that can be ticked to print, plus custom items with quantity and unit (kg, g, pao, litre, dozen, packet).
  - Layout: full page, half page (two lists on one A4), or a narrow fridge strip.
  - Labels in English, Urdu, or both (for example "Tomatoes / ٹماٹر").
- **Outputs:** PDF, PNG, print; copy as text for WhatsApp.
- **Advanced options:** "monthly ration" template with larger quantities; price column to fill by hand.
- **Validation and edge cases:** too many items for the layout (moves to the next page or suggests half size); empty categories hidden.
- **Presets and examples:** weekly sabzi list, monthly ration for a family of five, Ramadan shopping.
- **Formula or method:** none.
- **Privacy note:** custom lists saved in `localStorage`.

**Upgrades for best in class:** pull items straight from the weekly meal plan.

### Weekly meal plan printable

Route `/weekly-meal-plan-printable/`. A family menu for the week.

- **Default flow:** 7 days x breakfast, lunch, dinner, with a notes column and a shopping box.
- **Inputs and controls:**
  - Meals: breakfast (nashta), lunch, dinner, snacks; Ramadan mode replaces them with Sehri, Iftar and dinner.
  - Fill: blank to write by hand, or type dishes; suggestions from a dish list (daal chawal, aloo gosht, chicken karahi, sabzi with roti) that the user can edit.
  - Week start day and dates.
  - Add a shopping list section generated from ingredients typed per dish.
- **Outputs:** PDF, PNG, print.
- **Advanced options:** lunchbox planner for school children; two-week rotation.
- **Validation and edge cases:** long dish names wrap; empty days left blank.
- **Presets and examples:** a busy weekday plan, a Ramadan week, a guests-on-Sunday plan.
- **Formula or method:** none; no nutrition claims.
- **Privacy note:** saved menus stay in `localStorage`.

**Upgrades for best in class:** send ingredients to the grocery list with one button.

### Doctor visit question list

Route `/doctor-visit-question-list/`. A one-page sheet to take to an appointment.

- **Default flow:** a general first-visit sheet with patient details, symptoms table, current medicines, allergies and 8 suggested questions with answer lines.
- **Inputs and controls:**
  - Visit type: first visit, follow-up, child's visit, elderly parent's visit, lab results review, pregnancy check-up.
  - Patient: name, age, weight (optional), known conditions.
  - Symptoms: up to 8 rows with when it started, how often, severity 0 to 10, what makes it better or worse.
  - Medicines: name, dose, times per day, since when.
  - Allergies and past operations.
  - Questions: pick from a list per visit type (for example "What is the likely cause?", "What tests do I need and why?", "What side effects should I watch for?", "When should I come back or go to emergency?") and add your own.
- **Outputs:** PDF, print; bilingual English and Urdu option.
- **Advanced options:** a symptom diary for 7 days to bring to the next visit.
- **Validation and edge cases:** severity outside 0 to 10; a medicine list longer than one page.
- **Presets and examples:** a child with recurring fever, an elderly father's diabetes follow-up, first antenatal visit.
- **Formula or method:** none. The question lists are written from published patient communication guidance by public health bodies; the source links sit in a dated data file and are checked before launch. The page states that it does not give medical advice.
- **Privacy note:** health details are never saved unless the user ticks remember, and the page says so in plain words.

**Upgrades for best in class:** a wallet-size medicine card on the same PDF.

### Elderly care schedule

Route `/elderly-care-schedule/`. A daily care plan for a parent or grandparent at home.

- **Default flow:** an A4 daily schedule with medicine times, meals, a blood pressure and sugar log and emergency contacts.
- **Inputs and controls:**
  - Person: name, age, conditions, doctor's name and phone.
  - Medicines: name, dose, times (morning, afternoon, evening, night or exact times), with or without food, purpose in plain words.
  - Daily routine: wake, meals, walk, rest, bath, prayer times as tick boxes without computed times.
  - Logs: blood pressure (morning and evening), blood sugar (fasting and after meals), water, bowel movement, with empty boxes to fill by hand.
  - Caregiver shifts: names and hours.
  - Emergency numbers: user-entered, with suggested national numbers from a dated data file (for example rescue and ambulance services in Pakistan, verified per province before launch).
- **Outputs:** PDF (one day, one week of log pages), print; a fridge summary card.
- **Advanced options:** Urdu version with large text; medicine chart by week with tick boxes per dose.
- **Validation and edge cases:** two doses of the same medicine too close (only a neutral prompt to confirm with the doctor, no dosing advice); more than 12 medicines (second page).
- **Presets and examples:** a father with diabetes and blood pressure in Lahore; a grandmother recovering from hip surgery.
- **Formula or method:** none; no medical calculations.
- **Privacy note:** nothing saved unless remembered; a one-click "Delete saved care data".

**Upgrades for best in class:** a handover sheet for a new caregiver generated from the same data.

### Build order

1. Shared page engine with tests.
2. Dual calendar (`/`): strong year-round and Ramadan demand in Pakistan.
3. Graph and lined paper, multiplication tables, math worksheets: high search demand, simple data.
4. School timetable: steady demand every school term.
5. Name tracing, weekly planner, chore chart.
6. Fee voucher, result card, attendance sheet: batch features, school office audience.
7. Grocery list, meal plan, doctor visit list, elderly care schedule.

## 4. UI and UX

**Home page.** The home page opens with the dual calendar tool and its H1. Below, a magazine-style contents spread with the other 14 tools in four named groups, each card showing a small SVG thumbnail of the printed page:

- School and tuition: School timetable, Exam result card, Fee voucher, Tuition attendance sheet.
- Kids' practice: Math worksheets, Multiplication tables, Name tracing, Graph and lined paper.
- Home and family: Weekly planner, Meal plan, Grocery list, Chore chart.
- Health and care: Doctor visit question list, Elderly care schedule.

Then a short "Print tips" strip (actual size, ink saver, paper weight), the latest blog posts and the FAQ.

**Tool page anatomy (magazine).** Desktop:

- A wide masthead row with the H1, a one-line intro and the paper size and orientation switch.
- Below it a two-column spread: settings on the left (about 360 px) in short titled groups, the page preview on the right at fixed paper proportions, with page thumbnails underneath for multi-page outputs.
- Export bar under the preview: Print, PDF, PNG, Share settings.
- Then explainer, How to use, FAQ, related printables in a 3-card row, and the sponsor list as a slim panel in the right column below the export bar.

**States.**

- Empty state: every tool opens with a sensible filled example; batch tools show an example class of 5 names.
- Loading: PDF export and batch rendering show "Drawing page 7 of 30" with a progress bar and Cancel, in a Web Worker.
- Errors for humans, for example "30 rows do not fit on A4 at 20 mm letters. Use 15 mm letters or 2 pages." with a button for each fix.
- Success: after download, "Printing tip: choose Actual size" and a link to a related printable (after a timetable, "Make the attendance sheet").

**Mobile at 360 px.** Settings first, then a sticky "Preview" chip that scrolls to the page preview; the preview fits width; export buttons sit in a sticky bottom bar. Batch paste uses a full-screen text area.

**Accessibility (WCAG 2.2 AA).** Labels on every control, `fieldset` and `legend` for grouped options, the preview described in text ("A4 landscape, 1 page, 5 mm grid"), keyboard editing of timetable cells (arrow keys move, Enter opens the subject list), visible focus rings in ink blue, 44 px targets.

**Autosave and reset.** Settings save to `localStorage` 400 ms after a change; "Reset this printable" restores defaults; "Clear all saved data" on the privacy page and in the footer.

**Undo.** A 30-step undo stack for timetable cells, lists and batch edits, with Ctrl+Z and an Undo button.

**Share links.** Settings (not names, marks or health data) encoded in the URL query, so a teacher can share "Class 3 borrowing, 30 problems, seed 4821" with colleagues and get the same sheet.

**Print styles.** `@page` with exact size, zero margins (the page engine draws its own margins), `print-color-adjust: exact` for shaded cells, one SVG page per printed page, no site chrome.

**Performance budget.** Under 150 KB gzip JS per tool route (pdf-lib and the worker are dynamic), LCP under 2.5 s on 4G, CLS under 0.1 (fixed-ratio preview), INP under 200 ms (preview re-render debounced at 100 ms; batches never render on the main thread).

## 5. Visual identity

**Theme name: Craft Table.** From the registry tone "Craft-paper orange with ink blue": a kitchen table covered with brown craft paper, an orange marker and a blue ballpoint. Friendly, practical and a little playful, like a good school noticeboard, never childish.

**Fonts.** Exactly two families.

- **Fredoka** (headings): H1 to H3, tool names, big numbers on calendar cells. Weights 500 and 600.
- **Nunito** (body): interface text and printed labels. Weights 400 and 700.

```ts
// app/layout.tsx
import { Fredoka, Nunito } from "next/font/google";

const heading = Fredoka({ subsets: ["latin", "latin-ext"], weight: ["500", "600"], variable: "--font-display", display: "swap", preload: true });
const body = Nunito({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "700"], variable: "--font-body", display: "swap", preload: false });
```

Fredoka has no Cyrillic, so in `ru` headings fall back to Nunito 700.

**Colour tokens.**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | #F97316 | #F97316 | Marker orange: primary buttons, tabs, highlights (fill only) |
| `--tk-brand-ink` | #1F1300 | #1F1300 | Text on orange fills |
| `--tk-accent-2` | #1D4E89 | #8DB8F2 | Ink blue: links, focus rings, active text |
| `--tk-bg` | #FFF8EF | #15171F | Page (light craft paper; dark navy board) |
| `--tk-surface` | #FFFFFF | #1E2130 | Panels and cards |
| `--tk-ink` | #1F2433 | #F3EFE8 | Body text |
| `--tk-muted` | #5E6473 | #A9AEBD | Hints |
| `--tk-border` | #EAD9C3 | #2E3346 | Lines, card edges |
| `--tk-success` | #2F6B3A | #7FC48A | Done states |
| `--tk-warning` | #8A5A00 | #E3B341 | Fit warnings |
| `--tk-danger` | #B42318 | #F49A92 | Errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 14.67:1 | 15.60:1 |
| muted on bg | 5.62:1 | 8.07:1 |
| accent-2 on bg | 7.96:1 | 8.75:1 |
| accent-2 on surface | 8.39:1 | 7.81:1 |
| brand-ink on brand | 6.51:1 | 6.51:1 |
| success, warning, danger on surface | 6.39, 5.93, 6.57:1 | 7.73, 8.20, 7.51:1 |

Orange #F97316 is never used as text on white or cream; it is a fill with #1F2433 or #1F1300 on top, a thick underline under the active tab, and the cut-line colour. The printed page preview always renders on white.

**Layout: magazine.**

- Header: the logo on the left, a horizontal menu of the four group names that open mega-menus listing their printables with thumbnails, and the language switcher as a globe button with the native language name on the right.
- Home: a cover-style hero with the calendar tool, then a contents spread where each group is a "section" with a Fredoka title and a coloured rule; cards are arranged in a 4-column grid that drops to 2 and then 1.
- Tool page grid: 12 columns, settings 4, preview 8; the masthead spans all 12.
- Cards: 12 px radius, 1 px `--tk-border` line, no shadow at rest, a 2 px lift with a soft shadow on hover. Each card's top right corner is folded (a small triangle in `--tk-border`), echoing a folded sheet.
- Icons: 2 px rounded stroke line icons, drawn on a 24 px grid, in ink blue; chore icons follow the same set.
- **Signature detail: the dotted cut line.** Every page preview sits inside a dashed orange cut line 6 mm outside the sheet, with a small scissors glyph at the top left corner. On the fee voucher and chore cards, the same line marks where to cut on the printed page. It appears nowhere else on the network.
- Motion: when settings change, the preview sheet does a 180 ms fade; on Print or Download, the scissors glyph travels along the top edge of the cut line in 600 ms. With `prefers-reduced-motion: reduce`, there is no travel and the fade is removed.

**How this differs from its sisters.** PDF Studio (pdfweave) works on existing files in a paper-red sidebar layout with Fraunces; Docs Kit (fileconvertlab) is an office-blue conversion wizard set in Outfit; Business Document Maker (dockit) is navy and gold with Playfair Display in a split layout for invoices; Office Letter Generator (letterkit) is sepia and wax red with Lustria in a studio desk layout. Printables is the only bright, rounded, family-facing site in the category, the only one with a magazine contents page, and the only one that draws exact-size pages from scratch.

**Logo prompt.**

> A flat vector logo mark: a single sheet of paper with its top right corner folded down, surrounded by a dashed cut line that follows the sheet's outline at a small distance, with a tiny pair of scissors resting on the dashed line at the bottom left. Sheet fill white #FFFFFF with a 2 px ink blue #1D4E89 outline, folded corner in craft orange #F97316, dashed line and scissors in orange #F97316. Three short ink blue lines on the sheet suggest printed content. Geometric, rounded corners, 2 px stroke at 64 px, no gradients, no shadows, no text. Square canvas, centred, generous padding. Readable at 16 px, where only the sheet, the orange fold and the dashed outline remain.

Negative prompt: text, letters, numbers, gradient, 3D, photo, glossy, clip art, children's cartoon characters, crayons, rainbow, drop shadow, busy texture.

Variants:

- Favicon: the folded sheet with the orange corner on transparent; the dashed line is dropped below 32 px.
- Horizontal lockup: mark, then "Printables" in Fredoka 600 in #1F2433.
- Dark mode: sheet outline #8DB8F2, sheet fill #1E2130, orange parts unchanged.

Deliverables in `public/brand/`: `logo.svg`, `logo-dark.svg`, `lockup.svg`, `favicon.ico`, `apple-touch-icon.png` (180 x 180), `og-default.png` (1200 x 630, craft paper background, three fanned printables: calendar, worksheet, timetable).

## 6. Languages

English lives at the root. Ten more locales use prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Interface language and print language.** The interface follows the URL. Printed labels follow a separate "Labels on the page" setting with English, the page locale, or both (for example English and Urdu side by side on a timetable).

**Routing.** `app/[locale]/...` with `generateStaticParams`; English slugs kept in every locale (`/ur/fee-voucher-template/`). No automatic redirects by IP or browser language; a dismissible banner suggests the matching locale and remembers the choice.

**Messages.** Typed JSON per locale in `messages/<locale>.json` using `MessageDict` from `shared/core/i18n.ts`; printable label sets (weekday names, subject names, fee heads, chores) are separate typed files per locale in `lib/print/labels/`. Missing keys fall back to English at runtime and fail CI.

**Formatting.** `Intl.NumberFormat` and `Intl.DateTimeFormat` for every number, date and currency, with the page locale for the interface and the label language for printed pages.

- `ar`: printed numerals as Arabic-Indic or Latin, a user setting on every tool.
- `ur`: Urdu digits (۱۲۳) optional on printed pages; PKR amounts on fee vouchers can use lakh and crore grouping (1,25,000).
- `hi`: lakh grouping in `en-IN` style; Devanagari digits optional.
- Weekday and month names come from `Intl`, except Hijri month names in Urdu, which use a reviewed list.

**RTL for `ar` and `ur`.** `dir="rtl"`, CSS logical properties, mirrored arrows and the scissors glyph, settings column on the right. Printed grids follow the label language: an Urdu timetable runs right to left with Monday on the right. Number inputs, time inputs and the math worksheets stay LTR, since arithmetic layout is LTR in Pakistani schools.

**Fonts per script.**

- Arabic: Noto Naskh Arabic.
- Urdu: Noto Nastaliq Urdu with line height 2.2; printed Urdu labels get taller rows automatically.
- Hindi: Noto Sans Devanagari.
- Chinese: system font stack, no web font.
- Russian: Nunito has Cyrillic; headings fall back to Nunito 700 because Fredoka lacks it.

**Localised content beyond words.**

| Tool | What changes per locale |
|---|---|
| Dual calendar | Hijri month names, holiday data per country, week start, weekend shading |
| School timetable | School days (Monday to Saturday in Pakistan), Friday schedule, subject names (Islamiat, Pakistan Studies) |
| Fee voucher | Currency, bank account formats, amount in words system |
| Exam result card | Grading terms, "position" versus "rank" |
| Name tracing | Supported letters per script (Latin first, Urdu huroof after review) |
| Grocery list, meal plan | Item and dish lists per region, units (pao, seer, pound) |
| Elderly care, doctor visit | Emergency numbers per country from a dated file, question wording reviewed by a native speaker |
| Math worksheets | Word-problem names, currency and items per locale |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Pakistani schools, tuition centres and parents; Urdu labels on printables are a strong differentiator |
| 2 | `hi` | Large audience for worksheets and tables in Hindi |
| 3 | `ar` | Hijri calendar demand and Gulf families |
| 4 | `es` | Big market for printable worksheets and planners |
| 5 | `pt` | Same reason, Brazil in particular |
| 6 | `id` | Islamic calendar and school printables |
| 7 | `fr` | Worksheets and planners in France and North Africa |
| 8 | `de` | Planners and graph paper |
| 9 | `ru` | Graph paper and worksheets |
| 10 | `zh` | Lowest fit for the current tool set |

**SEO per locale.** Native titles, descriptions, H1s, intros and FAQs for each locale (for example the Urdu calendar page targets "اسلامی کیلنڈر 2026" as people actually type it), hreflang for all 11 plus `x-default`, and a sitemap per locale.

## 7. Technical SEO

- **Rendering:** static export; H1, intro, How to use, FAQ, explainer and JSON-LD rendered at build time in the page shell; the generator is a client island. The explainer for each printable includes a static example image of the output so the page is useful without JavaScript.
- **URLs:** trailing slashes, lowercase, English slugs in every locale, one self-referencing canonical per page.
- **Robots and sitemap:** `robots.txt` allows all and lists the sitemap; `sitemap.xml` with hreflang alternates lists ready tools only; coming-soon tools are `noindex` and stay out of the sitemap.
- **Metadata:** Open Graph and Twitter large cards; an OG image per tool generated at build time showing that printable's page on craft paper with the dotted cut line.
- **JSON-LD:**
  - `WebSite` and `Organization` on home.
  - `WebApplication` per tool (`applicationCategory: "EducationalApplication"` for worksheets, tables, tracing and paper; `"LifestyleApplication"` for home and health printables; `"BusinessApplication"` for school office tools), free `offers`, `inLanguage`.
  - `BreadcrumbList` everywhere.
  - `FAQPage` only where the FAQ is shown.
  - `HowTo` where steps are shown.
- **Error pages:** a custom 404 with search over printable names and synonyms ("graph paper", "table chart", "fee challan", "attendance register").
- **Performance:** font `display: "swap"`, only Fredoka preloaded; explainer images in AVIF and WebP with width and height; pdf-lib, the worker and the glyph paths for tracing load on demand.
- **Headers:** `netlify.toml` with immutable caching for `/_next/static/*`, revalidated HTML, and a CSP for a static site with GA4 (`default-src 'self'`; `script-src 'self' https://www.googletagmanager.com`; `connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com`; `img-src 'self' data: blob:`; `worker-src 'self' blob:`; `frame-ancestors 'none'`), plus `Referrer-Policy`, `X-Content-Type-Options` and `Permissions-Policy`.
- **Internal links:** related printables on every page, the group hub on home, and sister sites from the catalog: Student Tools for school learners, Office Letter Generator for leave applications, Everyday Calculators for household maths.
- **Monitoring:** Search Console and Bing verification files, Lighthouse CI at 95 or more in every category, and a link checker in CI.

## 8. On-page SEO

Lengths count characters including spaces.

### Dual calendar printable (`/`)

- Intent: print a calendar showing Islamic and Gregorian dates together.
- Keywords: islamic calendar 2026, hijri calendar printable, islamic and english calendar, urdu calendar 2026, ramadan calendar printable.
- Title (46): Islamic and Gregorian Calendar Printable, Free
- Description (151): Print a monthly or yearly calendar with Hijri dates under every day. Adjust for moon sighting, add holidays and choose Urdu or Arabic labels. Free PDF.
- H1: Dual Calendar Printable: Islamic and Gregorian
- Intro: Pick a month or a year and print a calendar that shows the Hijri date in every day box. You can shift the Hijri dates by a day or two to match local moon sighting.
- How to use: 1. Pick month or year. 2. Choose labels and week start. 3. Adjust the Hijri offset if needed. 4. Print or download PDF.
- FAQ: Why does the Hijri date differ by a day from my local calendar? Which Islamic calendar does this use? Can I print a full year on one page? Can the labels be in Urdu? Are public holidays included?
- Related: Weekly planner, School timetable, Attendance sheet.

### Graph and lined paper generator (`/graph-and-lined-paper-generator/`)

- Intent: print graph, dot, isometric or lined paper at an exact size.
- Keywords: graph paper printable, 5mm graph paper pdf, dot grid paper, isometric paper, lined paper printable, four line paper.
- Title (53): Graph Paper and Lined Paper Generator, Exact Size PDF
- Description (147): Make printable graph, dot, isometric, hex or lined paper in exact millimetre sizes. Pick line colour and spacing, then download a sharp vector PDF.
- H1: Graph and Lined Paper Generator
- Intro: Choose the paper type and spacing and print sheets that measure correctly: 5 mm squares really are 5 mm. Lines are vector, so they print sharp on any printer.
- How to use: 1. Choose the type. 2. Set spacing and colour. 3. Add margins or axes. 4. Print at Actual size.
- FAQ: How do I print graph paper at the correct size? What is college ruled spacing? What is four-line paper for? Can I print dot grid for bullet journals? Why are my squares slightly smaller?
- Related: Math worksheets, Name tracing, Multiplication tables.

### Multiplication table printer (`/multiplication-table-printer/`)

- Intent: print times tables for children.
- Keywords: multiplication table printable, times table chart, tables 2 to 20, multiplication chart pdf, blank multiplication table.
- Title (49): Multiplication Table Printer: 1 to 30 Tables, PDF
- Description (149): Print multiplication tables from 1 to 30 or a full times-table chart. Hide answers for practice, add an answer key and use Urdu numerals if you like.
- H1: Multiplication Table Printer
- Intro: Choose the tables and the layout, and print clean times tables for study or practice. Hide some answers to make a quick test with its own answer key.
- How to use: 1. Pick tables and range. 2. Choose layout. 3. Turn on practice mode if needed. 4. Print.
- FAQ: Which tables should Class 2 learn? How do I make a blank multiplication chart? Can I print tables up to 20? Can I use Urdu numbers? Is there an answer key?
- Related: Math worksheets, Graph paper, Name tracing.

### Math worksheet generator (`/math-worksheet-generator/`)

- Intent: print arithmetic worksheets with answers.
- Keywords: math worksheet generator, addition worksheets, subtraction with borrowing worksheet, long division worksheet, math worksheets for class 3.
- Title (51): Math Worksheet Generator with Answer Keys, Free PDF
- Description (152): Make addition, subtraction, multiplication and division worksheets with or without carrying. Every sheet comes with an answer key. Print or save as PDF.
- H1: Math Worksheet Generator
- Intro: Set the operation, number size and carrying rules, and get a fresh worksheet with an answer key. Share the settings link and other teachers get the exact same sheet.
- How to use: 1. Choose the operation. 2. Set digits and rules. 3. Pick the number of problems. 4. Print sheet and key.
- FAQ: How do I make worksheets without carrying? Can I make different versions for a class? Do the sheets include answers? Can I make missing number problems? Which settings suit Class 1?
- Related: Multiplication tables, Graph paper, Name tracing.

### School timetable printable (`/school-timetable-printable/`)

- Intent: make and print a class or teacher timetable.
- Keywords: school timetable maker, class timetable template, school time table printable, teacher timetable, timetable in urdu.
- Title (52): School Timetable Maker: Class and Teacher, Printable
- Description (156): Build a class timetable with periods, breaks and a short Friday, see teacher clashes and print class and teacher timetables in English or Urdu. Free to use.
- H1: School Timetable Printable
- Intro: Set the school day, periods and subjects, fill the grid, and print a neat timetable for each class. Teacher timetables and clashes are worked out for you.
- How to use: 1. Set days, periods and break. 2. Add subjects and teachers. 3. Fill the grid. 4. Print class or teacher view.
- FAQ: How do I make a school timetable? How do I show a short Friday? How are teacher clashes found? Can I print in Urdu? Can I print all classes at once?
- Related: Attendance sheet, Result card, Fee voucher.

### Name tracing worksheets (`/name-tracing-worksheets/`)

- Intent: print tracing sheets with a child's name.
- Keywords: name tracing worksheet, tracing letters printable, handwriting practice sheets, name writing practice, preschool tracing.
- Title (52): Name Tracing Worksheets with Stroke Arrows, Free PDF
- Description (151): Type your child's name and print tracing sheets with dotted letters, four-line guides and start dots. Make a page for every child in the class at once.
- H1: Name Tracing Worksheets
- Intro: Type a name or a few words and print dotted tracing rows on four-line guides. Start dots and arrows show where each letter begins.
- How to use: 1. Type the name. 2. Choose letter style and size. 3. Set rows. 4. Print.
- FAQ: What age is name tracing for? Which letter size should I choose? Can I make sheets for a whole class? Is there Urdu tracing? Why do the letters use single strokes?
- Related: Graph and lined paper, Math worksheets, Chore chart.

### Weekly planner printable (`/weekly-planner-printable/`)

- Intent: print a weekly planner page.
- Keywords: weekly planner printable, weekly schedule template, time blocking planner, undated weekly planner, study planner printable.
- Title (52): Weekly Planner Printable: Dated or Undated, Free PDF
- Description (149): Print a weekly planner with days, priorities, a to-do list and a habit tracker. Choose columns, rows or hourly blocks and print up to 52 dated weeks.
- H1: Weekly Planner Printable
- Intro: Choose a layout and the boxes you want, then print one week or a whole year. Dated or undated, A4 or A5.
- How to use: 1. Pick a layout. 2. Choose the week and start day. 3. Add boxes. 4. Print or download.
- FAQ: Which planner layout is best for students? Can I print a whole year of weeks? Can I print on A5 for a binder? Is there a Ramadan layout?
- Related: Meal plan, Chore chart, Dual calendar.

### Chore chart maker (`/chore-chart-maker/`)

- Intent: make a chore chart for children.
- Keywords: chore chart printable, chore chart for kids, weekly chore chart, responsibility chart, chores for 5 year olds.
- Title (46): Chore Chart Maker for Kids, Free Printable PDF
- Description (144): Make a weekly chore chart for one child or the whole family. Pick age-right chores, add a reward and print star boxes to colour in. Free to use.
- H1: Chore Chart Maker
- Intro: Add your children's names and choose chores that suit their age, then print a weekly chart with star boxes and a reward at the bottom.
- How to use: 1. Add names. 2. Pick chores and days. 3. Set the reward. 4. Print.
- FAQ: Which chores suit a 5 year old? Should chores be rewarded? Can I make one chart for siblings? Can I print chore cards to cut out?
- Related: Weekly planner, Meal plan, Name tracing.

### Fee voucher template (`/fee-voucher-template/`)

- Intent: a school or academy prints fee vouchers.
- Keywords: fee voucher template, school fee challan format, fee voucher format excel, academy fee slip, fee challan 3 copies.
- Title (49): School Fee Voucher Template, 3 Copies on One Page
- Description (155): Make school fee vouchers with bank, school and student copies on one A4 page. Add fee heads, late fee and discounts, and print a voucher for every student.
- H1: Fee Voucher Template
- Intro: Enter your school and bank details and the fee heads, and print three-part fee vouchers with totals in figures and words, for one student or the whole class.
- How to use: 1. Add school and bank details. 2. Set fee heads and dates. 3. Paste the class list. 4. Print and cut.
- FAQ: What should a fee voucher include? How is the late fee shown? Can I print vouchers for a whole class? Is this a bank challan? Can the voucher be in Urdu?
- Related: Result card, Attendance sheet, School timetable.

### Exam result card template (`/exam-result-card-template/`)

- Intent: a school prints result cards.
- Keywords: result card template, report card format, student result card, marks sheet template, progress report printable.
- Title (50): Exam Result Card Template with Grades and Position
- Description (149): Make result cards with marks, percentage, grade and class position. Paste a marks sheet to print a card for every student, with a class summary page.
- H1: Exam Result Card Template
- Intro: Enter subjects and marks and get a result card with totals, percentage and grade. Paste a whole class and positions are worked out, ties included.
- How to use: 1. Add school and exam details. 2. Set subjects and grading. 3. Enter or paste marks. 4. Print.
- FAQ: How is percentage calculated? How are ties in position handled? Can I change the grading scale? How are absent students shown? Can I print two cards per page?
- Related: Fee voucher, Attendance sheet, School timetable.

### Tuition attendance sheet (`/tuition-attendance-sheet/`)

- Intent: print a monthly attendance register.
- Keywords: attendance sheet printable, monthly attendance register, student attendance sheet, tuition attendance register.
- Title (48): Monthly Attendance Sheet for Tuition and Classes
- Description (148): Print a monthly attendance register with student names, dated columns, weekends shaded and a fee paid column. Free for tuition centres and teachers.
- H1: Tuition Attendance Sheet
- Intro: Pick the month, paste names, and print a dated attendance register with totals and a fee column, ready to fill in by hand.
- How to use: 1. Pick the month. 2. Paste names. 3. Mark days off. 4. Print.
- FAQ: Can I print a full year of sheets? How many students fit on a page? Can I add a fee column? Can I shade Fridays instead of Sundays?
- Related: Fee voucher, Result card, School timetable.

### Grocery list printable (`/grocery-list-printable/`)

- Intent: print a categorised shopping list.
- Keywords: grocery list printable, monthly grocery list, shopping list template, ration list, grocery checklist.
- Title (48): Grocery List Printable with Categories, Free PDF
- Description (150): Print a grocery list sorted by category, from sabzi to cleaning items. Tick common items, add quantities in kg or pao, and print or copy for WhatsApp.
- H1: Grocery List Printable
- Intro: Tick the items you buy, add quantities and print a tidy list sorted by aisle. English, Urdu or both.
- How to use: 1. Pick categories. 2. Tick and add items. 3. Choose a layout. 4. Print or copy.
- FAQ: How do I make a monthly ration list? Can I print two lists on one page? Can I use Urdu names? Can I send it on WhatsApp?
- Related: Meal plan, Weekly planner, Chore chart.

### Weekly meal plan printable (`/weekly-meal-plan-printable/`)

- Intent: plan and print a family menu.
- Keywords: weekly meal planner printable, meal plan template, family menu planner, ramadan meal plan, weekly menu.
- Title (49): Weekly Meal Plan Printable for Families, Free PDF
- Description (150): Plan breakfast, lunch and dinner for the week and print it for the kitchen. Ramadan mode switches to Sehri and Iftar. Add a shopping list on the page.
- H1: Weekly Meal Plan Printable
- Intro: Fill in the week's meals or leave them blank to write by hand, then print a family menu with a shopping box.
- How to use: 1. Choose meals. 2. Fill dishes or leave blank. 3. Add shopping items. 4. Print.
- FAQ: How do I plan a week of meals? Is there a Ramadan layout? Can I plan school lunchboxes? Can it make a grocery list?
- Related: Grocery list, Weekly planner, Chore chart.

### Doctor visit question list (`/doctor-visit-question-list/`)

- Intent: prepare for a doctor's appointment.
- Keywords: questions to ask your doctor, doctor appointment checklist, symptom list for doctor, medical visit preparation.
- Title (47): Doctor Visit Question List, Printable Checklist
- Description (147): Prepare for a doctor's visit with a one-page sheet of symptoms, current medicines, allergies and the questions to ask. Free, private and printable.
- H1: Doctor Visit Question List
- Intro: Note your symptoms, medicines and questions on one page so nothing is forgotten in a short appointment. Nothing you type is uploaded.
- How to use: 1. Pick the visit type. 2. Add symptoms and medicines. 3. Choose questions. 4. Print and take it with you.
- FAQ: What should I ask at a first visit? How do I describe symptoms clearly? Should I list all my medicines? Is this medical advice?
- Related: Elderly care schedule, Weekly planner, Dual calendar.

### Elderly care schedule (`/elderly-care-schedule/`)

- Intent: organise daily care for an older relative.
- Keywords: elderly care schedule template, medicine schedule printable, caregiver daily log, blood pressure log sheet.
- Title (51): Elderly Care Schedule and Medicine Chart, Printable
- Description (150): Print a daily care plan for an older parent with medicine times, meals, a blood pressure and sugar log, caregiver shifts and emergency contacts. Free.
- H1: Elderly Care Schedule
- Intro: List medicines, routines and contacts once, and print a clear daily schedule and log sheets that everyone at home can follow.
- How to use: 1. Add the person's details. 2. List medicines and times. 3. Pick logs and routines. 4. Print.
- FAQ: What should a care schedule include? How do I keep a blood pressure log? Can I print a weekly medicine chart? Is my data saved?
- Related: Doctor visit question list, Weekly planner, Meal plan.

### Site pages

| Page | Title | Description |
|---|---|---|
| Home | Printables: Calendars, Worksheets, School Forms (47) | Free printables for home and school: Islamic calendar, worksheets, timetables, fee vouchers, planners and charts. Exact size, no sign-up, print as PDF. (151) |
| About | About Printables (16) | Who makes Printables, how each page is drawn to exact size in your browser, and why there are no sign-ups, no watermarks and no uploads on this site. (149) |
| Contact | Contact Printables (18) | Email the maker of Printables to suggest a new printable, report a layout that does not fit your paper, or fix a label. No contact forms, just email. (149) |
| Privacy | Privacy Policy, Printables (26) | How Printables handles data: pages are drawn on your device, settings stay in your browser, and analytics load only after you agree to cookies here. (148) |
| Cookies | Cookie Policy, Printables (25) | The cookies and local storage that Printables uses, what each one is for, how long it lasts, and how to change consent or clear your saved settings. (148) |
| Sponsors | Sponsors of Printables (22) | The sponsors who keep Printables free for families, teachers and schools, and how a business can join the sponsor list shown beside every printable. (148) |

### Blog post outlines

1. **Slug:** `/blog/islamic-calendar-date-difference/`
   - Angle: why the Hijri date on a printed calendar can differ by a day from Pakistan's official date, and how to set the adjustment.
   - Sections: how Umm al-Qura and moon sighting calendars work; why Pakistan and Saudi Arabia sometimes differ; using the adjustment setting; printing a Ramadan month; common mistakes (printing a full year before moon sighting, forgetting the offset).
   - Links to: Dual calendar, Weekly planner, and the sister site Travel and Umrah (tripkit).
   - Verify first: the Umm al-Qura calendar basis from an official Saudi source and the role of the Ruet-e-Hilal Committee from an official Pakistani source, with dates checked.
2. **Slug:** `/blog/printable-math-practice-plan-class-1-to-5/`
   - Angle: a four-week practice plan for parents using worksheets and tables, by class level.
   - Sections: how much practice per day; Class 1 and 2 plan; Class 3 plan with borrowing; Class 4 and 5 plan with division; using answer keys well; common mistakes (too many sums, no review).
   - Links to: Math worksheet generator, Multiplication table printer, Graph paper, and the sister site Student Tools (studentkit).
   - Verify first: any reference to the national curriculum topics per class, checked against the published Single National Curriculum documents.

## 9. Quality bar: not vibe coded

**Writing.**

- No em dashes or en dashes anywhere, including printed labels.
- None of the banned phrases from `docs/PROJECT_RULES.md` such as "unlock", "seamless", "elevate", "delve", "robust" or "in today's fast-paced world".
- No invented statistics ("used by 5,000 schools"), no fake reviews.
- Real, local examples: Class 3 in Multan, a tuition batch in Karachi, sabzi and pao on a grocery list, Islamiat on a timetable. Word problems use clearly made-up practice prices, never "current market rates".

**Design.**

- No gradient hero, no emoji icons (chores use the line icon set), no clip-art cartoons, no lorem ipsum in previews.
- No default component-library look; inputs and switches are drawn in the craft theme.
- 4 px spacing scale (4, 8, 12, 16, 24, 32, 48); printed pages use a 1 mm grid.
- Real empty states: every tool opens with a useful example.
- Every printable is test-printed on A4 and Letter on at least one inkjet and one laser printer, and the 100 mm check bar is measured.

**Code.**

- TypeScript strict.
- Pure functions in `lib/print/`: `calendarMonth`, `hijriFor`, `gridLines`, `generateProblems`, `hasCarry`, `hasBorrow`, `periodTimes`, `findClashes`, `rankStudents`, `voucherTotals`, `amountInWords`. Tests use worked examples: 1 Ramadan 1447 falls on the date the Umm al-Qura calendar gives in the browser, checked against the published table; a "no carrying" addition sheet of 100 problems has no column sum above 9; rank for percentages 91, 88, 88, 80 is 1, 2, 2, 4; an 8-period day starting 07:45 with 40-minute periods and a 20-minute break after period 4 ends at 13:25; 125,000 PKR is "One lakh twenty-five thousand rupees only".
- Snapshot tests of the SVG output for each tool's default settings.
- No dead code, no commented-out blocks; the bundle check passes.

**Accuracy.**

- Every formula has a test and its source in a comment.
- Holidays, Islamic dates of note, emergency numbers and health question sources live in dated files in `lib/print/data/` with a "last checked" date shown on the page.

## 10. Definition of done

- [ ] Shared page engine in `lib/print/` with unit and snapshot tests
- [ ] All 15 printables built with examples, validation, preview, Print, PDF and PNG, and `ready: true` in `site.config.ts`
- [ ] Batch modes (fee vouchers, result cards, tracing, attendance) run in a Web Worker with progress and Cancel
- [ ] Test prints on A4 and Letter measured with the 100 mm bar
- [ ] Interface in all 11 locales with key-parity CI, printed label sets for `ur` and `ar`, RTL checked
- [ ] hreflang on every page, locale sitemaps, `x-default`
- [ ] Section 8 titles and descriptions in place within length limits
- [ ] JSON-LD validated (`WebSite`, `Organization`, `WebApplication`, `BreadcrumbList`, `FAQPage`, `HowTo`)
- [ ] OG image per tool
- [ ] Fredoka and Nunito loaded via `next/font/google`, tokens applied, orange never used as text, dotted cut line detail in place with reduced motion respected
- [ ] Logo files in `public/brand/` (svg, dark svg, lockup, favicon.ico, apple-touch-icon 180, og 1200 x 630)
- [ ] Keyboard and screen reader checks (NVDA, VoiceOver), axe with no serious issues, 44 px targets
- [ ] Tests pass and the bundle check passes (under 150 KB gzip JS per route)
- [ ] Lighthouse 95 or more in every category on home and three tool pages
- [ ] Legal pages, contact details from `shared/core/owner.ts`, sponsor list on every tool page, consent banner and GA4 as in `docs/PROJECT_RULES.md`
- [ ] Two blog posts published with facts verified
- [ ] Deployed to https://toolvanta-printkit.netlify.app with Search Console and Bing verified
