# CLEAR — AI Learning Lab: Complete Project Documentation

> **CLEAR** = **C**ritical **L**iteracy, **E**valuation, **A**nd **R**esponsible AI  
> A closed, web-based learning application for teaching responsible AI use to students and staff.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Directory Structure](#2-directory-structure)
3. [Architecture & Script Load Order](#3-architecture--script-load-order)
4. [Dual-View System (Student / Teacher)](#4-dual-view-system-student--teacher)
5. [Module Data Model](#5-module-data-model)
6. [Student Modules — Full List & Flow](#6-student-modules--full-list--flow)
7. [Teacher Modules — Full List & Flow](#7-teacher-modules--full-list--flow)
8. [Activity Types (How Modules Work)](#8-activity-types-how-modules-work)
9. [AI-Ready Graduate Strands](#9-ai-ready-graduate-strands)
10. [Progress & Checkpoint System](#10-progress--checkpoint-system)
11. [Resource System (Student & Teacher Tools)](#11-resource-system-student--teacher-tools)
12. [Teacher Suggestions ("Ideas" Buttons)](#12-teacher-suggestions-ideas-buttons)
13. [AI Boundary Badge Feature](#13-ai-boundary-badge-feature)
14. [Creative Ethics Bonus (Easter Egg)](#14-creative-ethics-bonus-easter-egg)
15. [Path Controls, Search & View Modes](#15-path-controls-search--view-modes)
16. [Lab Modals (About, Glossary, Resources, AI Use Guide)](#16-lab-modals-about-glossary-resources-ai-use-guide)
17. [Certificate System](#17-certificate-system)
18. [How to Add a New Student Module](#18-how-to-add-a-new-student-module)
19. [How to Add a New Teacher Module](#19-how-to-add-a-new-teacher-module)
20. [How to Add a New Student Resource](#20-how-to-add-a-new-student-resource)
21. [How to Add a New Teacher Resource](#21-how-to-add-a-new-teacher-resource)
22. [How to Add Teacher Suggestions (Ideas)](#22-how-to-add-teacher-suggestions-ideas)
23. [How to Add a New Activity Type](#23-how-to-add-a-new-activity-type)
24. [Styling & CSS Architecture](#24-styling--css-architecture)
25. [Key Global Functions Reference](#25-key-global-functions-reference)

---

## 1. Project Overview

CLEAR is a **single-page, static HTML/CSS/JS application** — no backend, no build tools, no framework. It teaches AI literacy through interactive modules, practice activities, quizzes, and resources aligned with the **SAU 48 AI Usage Framework**.

### Key Characteristics

| Property | Detail |
|---|---|
| **Technology** | Vanilla HTML + CSS + JavaScript (no framework) |
| **Backend** | None — fully client-side |
| **Data Storage** | `sessionStorage` only (cleared on browser close) |
| **External Dependencies** | None — no CDN, no npm packages |
| **AI Connection** | None — does not call any AI API |
| **Privacy** | No data leaves the browser; no accounts |

---

## 2. Directory Structure

```
ai-learning-lab/
├── index.html                     # Single-page app entry point (574 lines)
├── styles.css                     # All styling (~368KB, single file)
├── img/                           # Favicons, PWA icons, hero images (1-7.webp)
│   ├── favicon.svg / .ico / .png
│   ├── apple-touch-icon.png
│   ├── site.webmanifest
│   └── 1.webp ... 7.webp
├── pdf/
│   └── SAU_48_AI_Usage_Framework.pdf
└── js/
    ├── 00-core-helpers.js         # Utility functions (escapeHtml, jsArg, termDef, netIcon)
    ├── ai-boundary.js             # AI Boundary Badge prompts, HTML, & sort logic
    ├── student-modules-data.js    # Student module definitions (18 modules, ~104KB)
    ├── strands-foundations.js     # AI-Ready strands, foundation facts, legends
    ├── progress-checkpoints.js    # Student progress, checkpoint codes, restore
    ├── student-tools.js           # Student resource HTML & tool functions
    ├── student-practice-core.js   # Core student practice rendering (prompt builder, etc.)
    ├── student-practice-eco.js    # Eco-awareness badge practice logic
    ├── student-ai-assess.js       # Student AI assessment tool logic
    ├── teacher-modules-data.js    # Teacher module definitions (15+ modules, ~35KB)
    ├── teacher-tools.js           # Teacher resource HTML & tool functions (~189KB)
    ├── teacher-progress.js        # Teacher progress, checkpoints, dashboard rendering
    ├── path-controls.js           # Search, view modes (all/focus/three/next)
    ├── teacher-suggestions.js     # "Ideas" popover data & rendering
    ├── creative-ethics-bonus.js   # Creative Ethics easter egg quiz
    ├── ai-use-guide.js            # In-app AI Use Guide modal logic
    └── lab-modal-bootstrap.js     # About/Glossary/Resources modals, app view switching, init
```

---

## 3. Architecture & Script Load Order

The application uses classic `<script>` tags (no ES modules). **Load order matters** because later scripts reference globals defined in earlier ones. The order in `index.html` is:

```
1.  00-core-helpers.js         ← Utility functions (must be FIRST)
2.  ai-boundary.js             ← BOUNDARY_* HTML constants used by module data
3.  student-modules-data.js    ← `modules` array (uses termDef, netIcon, BOUNDARY_*)
4.  strands-foundations.js     ← `aiReadyStrands`, `moduleStrands`, foundation facts
5.  progress-checkpoints.js    ← `progress` object, checkpoint definitions
6.  student-tools.js           ← Student resource HTML constants & tool functions
7.  student-practice-core.js   ← Student practice rendering functions
8.  student-practice-eco.js    ← Eco badge practice logic
9.  student-ai-assess.js       ← Student AI assessment tool
10. teacher-modules-data.js    ← `teacherModules` array + prerequisite injection
11. teacher-tools.js           ← Teacher resource HTML & tool functions
12. teacher-progress.js        ← Teacher progress, dashboard rendering
13. path-controls.js           ← Search & view mode logic
14. teacher-suggestions.js     ← Ideas popover system
15. creative-ethics-bonus.js   ← Creative Ethics bonus
16. ai-use-guide.js            ← AI Use Guide modal
17. lab-modal-bootstrap.js     ← Modal content, view switching, init (renderDashboard())
```

### Initialization Flow

1. Scripts load top-to-bottom, defining globals (`modules`, `teacherModules`, `progress`, etc.)
2. `lab-modal-bootstrap.js` (last loaded) calls `renderDashboard()` at the end
3. `renderDashboard()` renders student module cards into `#moduleCards`
4. Teacher dashboard renders lazily when user switches to Teacher View

---

## 4. Dual-View System (Student / Teacher)

The app has two top-level views controlled by the header buttons:

```html
<button id="studentViewBtn" onclick="showAppView('student')">Student View</button>
<button id="teacherViewBtn" onclick="showAppView('teacher')">Teacher View</button>
```

### How View Switching Works

**Function**: `showAppView(view)` in `lab-modal-bootstrap.js`

```
showAppView('student')  →  Shows #studentView,  hides #teacherView
showAppView('teacher')  →  Hides #studentView,  shows #teacherView
                           Calls renderTeacherDashboard()
                           Adds body class `app-teacher-view`
```

- The `app-teacher-view` class on `<body>` controls visibility of teacher-only UI (e.g., Ideas buttons)
- Student and teacher progress are completely independent (different `sessionStorage` keys)

---

## 5. Module Data Model

Every module (student or teacher) is a JavaScript object in an array. Here is the schema:

```javascript
{
  id: "unique-slug-id",              // String: unique identifier
  prerequisite: true,                // Boolean (optional): marks prerequisite modules
  prerequisiteNumber: "P1",          // String (optional): prerequisite label
  title: "Module Title",            // String: display title
  shortDescription: "...",          // String: card subtitle
  lesson: "...",                     // String/HTML: lesson content shown at top of module
  extraHtml: "...",                  // String/HTML (optional): additional interactive content
  activityType: "sort",             // String: determines which rendering engine handles activities
  selfCheckDiagram: "wifi",         // String (optional): ties to foundation diagram tracking
  items: [                          // Array: practice activity items
    {
      text: "Question or scenario",
      options: ["A", "B", "C"],     // For multiple-choice activities
      answer: "B",                   // Correct answer (string or index)
      feedback: "Explanation"        // Shown after answering
    }
  ],
  quiz: [                           // Array: end-of-module quiz questions
    {
      question: "Quiz question",
      options: ["A", "B", "C", "D"],
      answer: 1                      // Index of correct answer (0-based)
    }
  ]
}
```

### Activity Types

The `activityType` field tells the rendering engine which interaction pattern to use:

| Activity Type | Description | Used By |
|---|---|---|
| `wifiConnection` | Interactive Wi-Fi diagram + multi-choice | Prerequisite P1 |
| `internetInfrastructure` | Packet journey diagram + multi-choice | Prerequisite P2 |
| `llmProcess` | LLM pipeline diagram + multi-choice | Prerequisite P3 |
| `guidelinePractice` | Scenario → best guideline matching | Student AI Guidelines, Follow-Up |
| `sau48Policy` | Policy scenario matching | SAU 48 Statement |
| `sort` | Drag/sort items into categories (AI/Not AI/Unsure) | What Counts as AI |
| `vocabularyContext` | Match vocabulary to real scenarios | AI Vocabulary |
| `pattern` | Classify as Pattern vs Human Judgment | Patterns Not Magic |
| `claimCheck` | Check It vs Probably OK classification | Can You Trust It |
| `teacherScenario` | Teacher-facing scenario matching | Most teacher modules |
| `promptChoice` | Compare prompts A vs B | Prompt Like a Learner |
| `ecoTeacher` | Eco-awareness teacher scenarios | Eco Badge (teacher) |
| `custom` | Custom rendering (no standard activity) | Equity, Practice Tools, Follow-Up |

---

## 6. Student Modules — Full List & Flow

There are **18 student modules** defined in `student-modules-data.js`. They must be completed **in order** (linear path). The first 3 are prerequisites:

| # | Module ID | Title | Activity Type |
|---|---|---|---|
| P1 | `what-wifi-actually-does` | What Wi-Fi Actually Does | `wifiConnection` |
| P2 | `how-data-travels-online` | How Data Travels Online | `internetInfrastructure` |
| P3 | `how-ai-generates-responses` | How AI Generates Responses | `llmProcess` |
| 1 | `student-ai-guidelines` | Student AI Guidelines | `guidelinePractice` |
| 2 | `sau48-ai-statement-integrity` | SAU 48 AI Statement & Academic Integrity | `sau48Policy` |
| 3 | `what-counts-as-ai` | What Counts as AI? | `sort` |
| 4 | `ai-vocabulary-in-context` | AI Vocabulary in Context | `vocabularyContext` |
| 5 | `patterns-not-magic` | Patterns, Not Magic | `pattern` |
| 6 | `can-you-trust-it` | Can You Trust It? | `claimCheck` |
| 7 | `media-literacy` | Is This Media Reliable? | (media analysis) |
| 8 | `prompt-like-a-learner` | Prompt Like a Learner | `promptChoice` |
| 9 | `responsible-school-use` | Responsible School Use | (scenario) |
| 10 | `when-is-ai-allowed` | When Is AI Allowed? | (level matching) |
| 11 | `ai-disclosure-statements` | AI Disclosure Statements | (disclosure builder) |
| 12 | `eco-aware-ai-use` | AI Eco-Awareness Badge | (eco scenarios) |
| 13 | `required-ai-vocabulary-review` | AI Vocabulary Review | (cumulative review) |
| 14 | `required-ai-practice-tools` | AI Practice Tools | `promptChoice` |
| 15 | `required-student-follow-up-routine` | Student Follow-Up Prompt Routine | `guidelinePractice` |

### Student Module Flow

```
┌─────────────────────┐
│  Dashboard (cards)   │  ← Module cards rendered by renderDashboard()
│  Progress bar        │
│  Checkpoint tools    │
└──────────┬──────────┘
           │ Click unlocked card
           ▼
┌─────────────────────┐
│  Module Panel        │
│  ┌─ Lesson text     │  ← module.lesson
│  ├─ Extra HTML      │  ← module.extraHtml (diagrams, interactive content)
│  ├─ Practice Box    │  ← AI-Ready strand badges being practiced
│  ├─ Activities      │  ← module.items[] rendered by activityType handler
│  │   (one at a time)│
│  ├─ Quiz            │  ← module.quiz[] (must score ≥ 85%)
│  └─ Completion      │
└──────────┬──────────┘
           │ Pass quiz
           ▼
┌─────────────────────┐
│  Module marked done  │  ← progress.completedModules.push(id)
│  Next module unlocks │  ← saveProgress() to sessionStorage
│  Dashboard re-render │
└─────────────────────┘
```

### Module Unlocking Logic

```javascript
// From progress-checkpoints.js
function isModuleUnlocked(index) {
  if (previewMode) return true;                           // Preview bypasses locks
  return index === 0 || isModuleCompleted(modules[index - 1].id);  // Sequential
}
```

---

## 7. Teacher Modules — Full List & Flow

Teacher modules are defined in `teacher-modules-data.js`. The system **injects the 3 student prerequisites** at the front, creating a combined list of **18 teacher modules**:

### Prerequisite Injection

```javascript
// teacher-modules-data.js, line 526-544
const teacherPrerequisiteModules = modules
  .filter(module => module.prerequisite)
  .map(module => ({
    ...module,
    id: `teacher-${module.id}`,                // Prefix with "teacher-"
    title: `Prerequisite: ${module.title}`,     // Prefix title
  }));

teacherModules.unshift(...teacherPrerequisiteModules);  // Prepend to array
```

| # | Module ID | Title | Activity Type |
|---|---|---|---|
| P1 | `teacher-what-wifi-actually-does` | Prerequisite: What Wi-Fi Actually Does | `wifiConnection` |
| P2 | `teacher-how-data-travels-online` | Prerequisite: How Data Travels Online | `internetInfrastructure` |
| P3 | `teacher-how-ai-generates-responses` | Prerequisite: How AI Generates Responses | `llmProcess` |
| 1 | `teacher-faculty-ai-guidelines` | Faculty AI Guidelines | `teacherScenario` |
| 2 | `teacher-sau48-ai-stance` | SAU 48 AI Stance | `teacherScenario` |
| 3 | `teacher-what-counts-as-ai` | What Counts as AI? | `sort` |
| 4 | `teacher-privacy-pii-context` | Privacy, PII, and Context | `teacherScenario` |
| 5 | `teacher-equity-access` | Equity, Access, and Developmental Fit | `custom` |
| 6 | `teacher-ai-use-levels` | When Is AI Allowed? | `teacherScenario` |
| 7 | `teacher-patterns-not-magic` | Patterns, Not Magic | `pattern` |
| 8 | `teacher-assignment-design` | AI Directions Generator | `teacherScenario` |
| 9 | `teacher-disclosure-citation` | Disclosure, Citation, and Process Evidence | `teacherScenario` |
| 10 | `teacher-verification-feedback` | Verification and Feedback | `teacherScenario` |
| 11 | `teacher-implementation-plan` | Classroom Integration | `teacherScenario` |
| 12 | `teacher-eco-awareness-badge` | AI Eco-Awareness Badge | `ecoTeacher` |
| 13 | `teacher-prompting-for-learning` | Teacher Prompt Builder | `teacherScenario` |
| 14 | `teacher-required-ai-practice-tools` | AI Practice Tools | `custom` |
| 15 | `teacher-follow-up-routine` | Teacher Follow-Up Prompt Routine | `custom` |

### Teacher Progress Storage

```javascript
// Separate from student progress
const TEACHER_STORAGE_KEY = "aiLearningLabTeacherProgress_v5_6checkpoints";
let teacherProgress = {
  completedModules: [],
  scores: {},
  teacherName: ""
};
```

---

## 8. Activity Types (How Modules Work)

Each `activityType` maps to rendering logic in the student/teacher practice files:

### Standard Activity Flow

1. **Render activities** one at a time from `module.items[]`
2. **User selects answer** → immediate feedback shown
3. **After all items** → quiz rendered from `module.quiz[]`
4. **Quiz scored** → must achieve ≥ 85% (`PASSING_SCORE = 85`)
5. **On pass** → module marked complete

### Custom Activity Types

Some modules use `activityType: "custom"` with specialized rendering:
- **AI Practice Tools** (`required-ai-practice-tools`): Multi-tool accordion (Assess, Prompt Builder, Follow-Up, Disclosure Builder)
- **Equity, Access** (`teacher-equity-access`): Self-guided reflection with embedded HTML content
- **AI Directions Generator** (`teacher-assignment-design`): Interactive form that generates student-facing/teacher-facing directions

### Modules with Empty items/quiz

Several teacher modules have `items: []` and `quiz: []`. These are **tool-based** modules completed by interacting with an embedded tool rather than answering questions:
- `teacher-assignment-design` → Complete by generating directions
- `teacher-disclosure-citation` → Complete by building a disclosure
- `teacher-privacy-pii-context` → Complete by reviewing privacy content
- `teacher-equity-access` → Complete by reading/reflecting

---

## 9. AI-Ready Graduate Strands

Defined in `strands-foundations.js`, these 5 strands categorize the skills practiced in each module:

| Key | Code | Full Name | Description |
|---|---|---|---|
| `learner` | CSL | Curious and Self-Directed Learner | Use AI to deepen understanding while building independence and persistence. |
| `citizen` | RDC | Responsible Digital Citizen | Use AI ethically, safely, transparently, and with integrity. |
| `thinker` | CTEC | Critical Thinker and Effective Communicator | Question AI results, verify information, and communicate clearly. |
| `creator` | CPSI | Creative Problem Solver and Innovator | Use AI to explore ideas, refine solutions, and support creative problem solving. |
| `strategic` | SIAU | Strategic and Independent AI User | Know when AI helps, when it gets in the way, and how to keep ownership. |

### Strand Mapping

Each module has strand associations defined in two maps:

```javascript
// Student strands (strands-foundations.js)
const moduleStrands = {
  "what-wifi-actually-does": ["learner", "thinker", "strategic"],
  "student-ai-guidelines": ["learner", "citizen", "thinker", "strategic"],
  // ... etc
};

// Teacher strands (teacher-modules-data.js)
const teacherModuleStrands = {
  "teacher-faculty-ai-guidelines": ["learner", "citizen", "thinker", "creator", "strategic"],
  // ... etc
};
```

### Visual Legend

The dashboard displays an **AI-Ready Graduate Codes** legend (`renderAiReadyLegend()`) showing:
- Badge codes for each strand
- Which strands have been practiced (based on completed modules)
- Eco practice indicators (water, electricity, leaf pills)

---

## 10. Progress & Checkpoint System

### Student Progress

**File**: `progress-checkpoints.js`

```javascript
const STORAGE_KEY = "aiLearningLabSessionProgress_v5_sau48_statement";

let progress = {
  completedModules: [],     // Array of completed module IDs
  scores: {},               // { moduleId: score_number_or_"RESTORED" }
  certificateCode: null,
  reflection: "",
  ecoReflection: "",
  studentName: ""
};
```

### Teacher Progress

**File**: `teacher-progress.js`

```javascript
const TEACHER_STORAGE_KEY = "aiLearningLabTeacherProgress_v5_6checkpoints";

let teacherProgress = {
  completedModules: [],
  scores: {},
  teacherName: ""
};
```

### Checkpoint Certificates

Checkpoints are defined at fixed module counts:

**Student Checkpoints** (7 total):
| ID | Label | Modules Needed |
|---|---|---|
| P1 | Prerequisites | 3 |
| P2 | Student Modules 1–3 | 6 |
| P3 | Student Modules 4–6 | 9 |
| P4 | Student Modules 7–9 | 12 |
| P5 | Student Modules 10–12 | 15 |
| P6 | Student Modules 13–15 | 18 |
| FINAL | Full Lab | All |

**Teacher Checkpoints** (6 total):
| ID | Label | Modules Needed |
|---|---|---|
| T1 | Prerequisites | 3 |
| T2 | Teacher Modules 1–3 | 6 |
| T3 | Teacher Modules 4–6 | 9 |
| T4 | Teacher Modules 7–9 | 12 |
| T5 | Teacher Modules 10–12 | 15 |
| T6 | Teacher Modules 13–15 | 18 |

### Recovery Code System

Codes are **name-bound** and **deterministic** (not random):

```javascript
function makeCheckpointCode(checkpoint, name) {
  const token = makeNameCheckpointToken(name, checkpoint);
  return `AI-LAB-${checkpoint.id}-${checkpoint.codePart}-${token}`;
}
// Example: "AI-LAB-P1-7KQ4-ABCD"
```

The 4-char token is derived from a hash of `NAME|checkpointId|codePart`, so the same name + checkpoint always produces the same code.

---

## 11. Resource System (Student & Teacher Tools)

Resources are **always-available tools** displayed alongside modules. They are defined as HTML constants in their respective files.

### Student Resources

**File**: `student-tools.js`

| Variable Name | Tool Name | Purpose |
|---|---|---|
| `studentClaimCheckerResourceHtml` | AI Claim Checker | Check AI claims before trusting them |
| `studentBigDataResourceHtml` | Big Data & Data Tracks | Explore data privacy and digital footprints |
| `studentSubmitChecklistResourceHtml` | Before You Submit Checklist | Pre-submission verification checklist |
| `studentAiReflectionResourceHtml` | AI Use Reflection | Post-assignment reflection on AI use |
| `studentFollowUpRoutineResourceHtml` | Student Follow-Up Prompt Routine | Keep/Change/Check/Stop routine |

### Teacher Resources

**File**: `teacher-tools.js`

| Variable Name | Tool Name | Purpose |
|---|---|---|
| `teacherToolResourceHtml` | AI Directions Generator | Generate student-facing AI directions |
| `teacherPromptBuilderResourceHtml` | Teacher Prompt Builder | Create teacher-facing AI prompts |
| `teacherDisclosureResourceHtml` | Disclosure & Citation Tool | Build disclosure templates |
| `teacherVerificationResourceHtml` | Verification & Feedback | Conference question generators |
| `teacherImplementationResourceHtml` | Classroom Integration Planner | Integration planning tool |
| `teacherFollowUpRoutineResourceHtml` | Teacher Follow-Up Prompt Routine | Refine AI output systematically |

### How Resources Render

Resources are rendered as cards in the module grid by the dashboard rendering functions. They appear as expandable cards alongside module cards. Each resource card has:
- Title and short description
- Expand/collapse toggle
- Full interactive tool content when expanded

---

## 12. Teacher Suggestions ("Ideas" Buttons)

**File**: `teacher-suggestions.js`

When the app is in **Teacher View** (`body.app-teacher-view`), modules and resources show an **"Ideas"** button that opens a compact popover with three prompts:

```javascript
const TEACHER_SUGGESTIONS = {
  "what-wifi-actually-does": {
    use: "Use before online tools, cloud documents, or AI prompts.",
    ask: "What is the difference between Wi-Fi and the internet?",
    try: "Sketch what happens between a device, Wi-Fi, and an online service."
  },
  // ...
};
```

### Resolution Order

For any item ID, the system checks:
1. `item.teacherSuggestion` (inline property on the object — future use)
2. `TEACHER_SUGGESTIONS[id]` (the global map)

Items with no matching suggestion get no button.

### Popover Behavior

- One shared popover element is reused (moved and refilled on each open)
- Closes on outside click or Escape key
- Shows automatically in Teacher View — no toggle needed

---

## 13. AI Boundary Badge Feature

**File**: `ai-boundary.js`

A shared feature injected into both **Student AI Guidelines** and **Faculty AI Guidelines** modules. It teaches students/teachers to set clear boundaries before using AI.

### Components

1. **`BOUNDARY_INTRO_HTML`** — Explanation of anthropomorphism, sycophancy, and simulated empathy
2. **`BOUNDARY_START_CHAT_HTML`** — Accordion with prompt picker for "Start Every Chat with a Boundary"
3. **`BOUNDARY_SORT_REFLECTION_HTML`** — Sort activity and reflection builder
4. **`boundaryPrompts`** — Pre-written system prompts:
   - `balanced` — Honest strict tutor
   - `reviewer` — Tough academic editor
   - `source` — Source-grounded tutor
   - `quote` — Academic fact-checker
   - `socratic` — Interactive study assistant
   - `stem` — STEM coach

---

## 14. Creative Ethics Bonus (Easter Egg)

**File**: `creative-ethics-bonus.js`

An optional bonus unlocked after completing the **Eco-Awareness Badge**. It presents a personality quiz to determine the user's "Creative Type" (10 possible types):

| Type | Creates Through |
|---|---|
| Observer | Noticing, comparing, reflecting |
| Director | Purpose, limits, instructions |
| Shaper | Revising, cutting, arranging |
| Remixer | Combining influences and media |
| Storyteller | Meaning, message, emotion |
| Experimenter | Testing, play, discovery |
| Curator | Selecting, arranging, explaining |
| Collaborator | Feedback, back-and-forth thinking |
| Critic | Questioning standards, gaps |
| Steward | Protecting rights, credit, consent |

Completion is tracked separately per view (`progress.creativeEthics` / `teacherProgress.creativeEthics`).

---

## 15. Path Controls, Search & View Modes

**File**: `path-controls.js`

### Search

Both student and teacher views have a keyword search that filters module cards:

```javascript
function handleStudentSearch(value)   // Filters #moduleCards
function handleTeacherSearch(value)   // Filters #teacherModuleCards
```

Search indexes module title, ID slug, description, lesson text, and strand names. Extra keyword mappings are defined in `SEARCH_KEYWORD_MAP` for conceptual matching (e.g., "ethics" matches disclosure modules).

### Student View Modes

Student view has 4 modes persisted in `sessionStorage`:

| Mode | Behavior |
|---|---|
| `all` | Show all modules and resources (default) |
| `focus` | Current + next module only |
| `three` | Current + next two modules |
| `next` | All completed + next incomplete module |

---

## 16. Lab Modals (About, Glossary, Resources, AI Use Guide)

**File**: `lab-modal-bootstrap.js`

### Header Info Buttons

```html
<button onclick="openLabModal('about')">About This Lab</button>
<button onclick="openLabModal('glossary')">Glossary</button>
<button onclick="openLabModal('resources')">Resources</button>
<button onclick="openAiUseGuide()">AI Use Guide</button>
<button onclick="openPrivacyModal()">Privacy</button>
```

### Content Object

```javascript
const labModalContent = {
  about: { title: "About CLEAR", body: `...` },
  glossary: { title: "AI Glossary", body: `...` },    // 100+ terms in 5 categories
  resources: { title: "Resources", body: `...` }
};
```

### AI Use Guide

A separate modal (`#aiUseGuideModal`) containing an in-app version of the SAU 48 AI framework with collapsible sections for:
- Statement on AI
- Academic Integrity and Ethical Use
- Expectations for AI Use
- Student, Family, Faculty Guidelines
- AI Levels of Use (0–4)
- Disclosure Statements
- AI Literacy Competencies
- Printable Skills Checklist

---

## 17. Certificate System

### Types

1. **Checkpoint Certificates** — Earned at fixed module-count milestones
2. **Final Certificate** — Earned by completing all modules

### Features

- Name-bound recovery codes (deterministic hash)
- Print via `window.print()` (CSS `@media print` styles)
- Download as standalone HTML file
- Shield badge SVG icon

---

## 18. How to Add a New Student Module

### Step 1: Add Module Object

Open `js/student-modules-data.js` and add a new object to the `modules` array **at the desired position** (order determines sequence):

```javascript
{
  id: "your-new-module-id",           // Unique, kebab-case
  title: "Your Module Title",
  shortDescription: "One-line description for the card.",
  lesson: "Lesson content. Can use ${termDef('term', 'definition')} for inline terms.",
  extraHtml: `<div>...</div>`,        // Optional interactive content
  activityType: "guidelinePractice",  // Pick from existing types
  items: [
    {
      text: "Practice question or scenario",
      options: ["Option A", "Option B", "Option C", "Option D"],
      answer: "Option B",
      feedback: "Explanation of correct answer."
    }
    // Add 3-8 items
  ],
  quiz: [
    {
      question: "Quiz question",
      options: ["A", "B", "C", "D"],
      answer: 1                        // 0-based index
    }
    // Add 2-5 quiz questions
  ]
}
```

### Step 2: Add Strand Mapping

Open `js/strands-foundations.js` and add an entry to `moduleStrands`:

```javascript
const moduleStrands = {
  // ... existing entries
  "your-new-module-id": ["learner", "thinker", "strategic"]
};
```

### Step 3: Update Checkpoint Counts (if needed)

If adding modules changes the total count, update `checkpointDefinitions` in `progress-checkpoints.js` to adjust `moduleCount` thresholds.

### Step 4: Add Teacher Suggestions (optional)

Open `js/teacher-suggestions.js` and add:

```javascript
"your-new-module-id": {
  use: "When to use this module.",
  ask: "A discussion question.",
  try: "A classroom activity."
}
```

### Step 5: Update Progress Bar Text

Update the `#progressText` default in `index.html` (line 397) if the total module count changes.

---

## 19. How to Add a New Teacher Module

### Step 1: Add Module Object

Open `js/teacher-modules-data.js` and add a new object to the `teacherModules` array:

```javascript
{
  id: "teacher-your-module-id",        // Must start with "teacher-"
  title: "Your Teacher Module",
  shortDescription: "Description.",
  lesson: "Lesson text.",
  activityType: "teacherScenario",
  items: [
    {
      text: "Scenario",
      options: ["Aligned", "Needs Revision", "Not Aligned"],
      answer: "Aligned",
      feedback: "Explanation."
    }
  ],
  quiz: [
    {
      question: "Quiz question",
      options: ["A", "B", "C", "D"],
      answer: 0
    }
  ]
}
```

### Step 2: Add Strand Mapping

Add entries to **both** `teacherModuleStrands` and the `teacherStrandMap` inside `getTeacherModuleStrands()` in `teacher-modules-data.js`:

```javascript
const teacherModuleStrands = {
  // ...
  "teacher-your-module-id": ["citizen", "strategic"]
};

// And inside getTeacherModuleStrands():
const teacherStrandMap = {
  // ...
  "teacher-your-module-id": ["citizen", "strategic"]
};
```

### Step 3: Update Teacher Checkpoint Counts

Update `teacherCheckpointDefinitions` in `teacher-progress.js` if needed.

### Step 4: Add Teacher Suggestions

Add entry to `TEACHER_SUGGESTIONS` in `teacher-suggestions.js`.

---

## 20. How to Add a New Student Resource

### Step 1: Create HTML Constant

Open `js/student-tools.js` and add a new HTML constant:

```javascript
const yourNewResourceHtml = `
  <div class="your-tool-class">
    <div class="teacher-note">
      <strong>Tool Name</strong>
      <p class="small-note">Description.</p>
    </div>
    <div class="teacher-planner-card">
      <h4>Section Title</h4>
      <!-- Your tool content -->
    </div>
  </div>
`;
```

### Step 2: Register in Dashboard Rendering

Resources are rendered in the dashboard function. Add your resource card to the rendering loop in the student dashboard rendering function (in `lab-modal-bootstrap.js` or the relevant rendering file). Look for where existing resource cards like `studentClaimCheckerResourceHtml` are added and follow the same pattern.

### Step 3: Add Tool Functions

Add any JavaScript functions your tool needs (generate, copy, clear) in `student-tools.js`.

---

## 21. How to Add a New Teacher Resource

### Step 1: Create HTML Constant

Open `js/teacher-tools.js` and add your HTML constant.

### Step 2: Register in Teacher Dashboard

Add the resource card rendering in `teacher-progress.js` where teacher resources are rendered.

### Step 3: Add Tool Functions

Add functions in `teacher-tools.js`.

---

## 22. How to Add Teacher Suggestions (Ideas)

Open `js/teacher-suggestions.js` and add an entry to the `TEACHER_SUGGESTIONS` object:

```javascript
const TEACHER_SUGGESTIONS = {
  // ...
  "your-module-or-resource-id": {
    use: "When to use this.",
    ask: "A thought-provoking question.",
    try: "A practical classroom activity."
  }
};
```

The system automatically shows the "Ideas" button for any module or resource that has a matching entry.

---

## 23. How to Add a New Activity Type

### Step 1: Choose a Unique Name

Pick a descriptive `activityType` string (e.g., `"matchPairs"`).

### Step 2: Add Rendering Logic

In `student-practice-core.js` (or `teacher-progress.js` for teacher-only types), find the activity rendering switch/conditional and add your new type:

```javascript
// In the function that renders activities based on activityType
if (activityType === "matchPairs") {
  // Render your custom activity HTML
  // Handle user interaction
  // Track correct/incorrect
}
```

### Step 3: Use in Module Data

Set `activityType: "matchPairs"` on any module that should use this new type.

---

## 24. Styling & CSS Architecture

**File**: `styles.css` (~368KB, single file)

The CSS is organized by component with sections for:
- Base/reset styles
- Layout grid systems
- Module cards (`.module-card`, `.module-grid`)
- Module panels (`.panel`, `.module-panel`)
- Activities and quizzes
- Resource tools (`.teacher-planner-card`, `.student-tool-grid`)
- AI-Ready badges (`.strand-badge`, `.ai-ready-legend`)
- Certificates (`.certificate`, `.checkpoint-certificate`)
- Modals (`.lab-modal`, `.aug-*` for AI Use Guide)
- Print styles (`@media print`)
- Responsive breakpoints

### Key CSS Classes

| Class | Purpose |
|---|---|
| `.module-card` | Module card on dashboard |
| `.module-card.completed` | Green checkmark state |
| `.module-card.locked` | Greyed/disabled state |
| `.panel` | Module content panel |
| `.hidden` | Display none |
| `.no-print` | Hidden during printing |
| `.term-def` | Dotted underline vocabulary term |
| `.strand-badge` | AI-Ready strand code pill |
| `.strand-badge.practiced` | Active/earned state |

---

## 25. Key Global Functions Reference

### View Management
| Function | File | Purpose |
|---|---|---|
| `showAppView(view)` | lab-modal-bootstrap.js | Switch between student/teacher |
| `renderDashboard()` | lab-modal-bootstrap.js | Render student module cards |
| `renderTeacherDashboard()` | teacher-progress.js | Render teacher module cards |

### Module Interaction
| Function | File | Purpose |
|---|---|---|
| `openModule(index)` | lab-modal-bootstrap.js | Open a module panel |
| `closeModule()` | lab-modal-bootstrap.js | Close current module |
| `openTeacherModule(index)` | teacher-progress.js | Open teacher module |
| `closeTeacherModule()` | teacher-progress.js | Close teacher module |

### Progress
| Function | File | Purpose |
|---|---|---|
| `loadProgress()` | progress-checkpoints.js | Load from sessionStorage |
| `saveProgress()` | progress-checkpoints.js | Save to sessionStorage |
| `isModuleCompleted(id)` | progress-checkpoints.js | Check completion |
| `isModuleUnlocked(index)` | progress-checkpoints.js | Check if accessible |
| `resetProgress()` | lab-modal-bootstrap.js | Clear all progress |

### Helpers
| Function | File | Purpose |
|---|---|---|
| `escapeHtml(value)` | 00-core-helpers.js | HTML entity encoding |
| `termDef(label, def)` | 00-core-helpers.js | Inline vocabulary tooltip |
| `netIcon(type)` | 00-core-helpers.js | SVG network icon |
| `jsArg(value)` | 00-core-helpers.js | Safe inline onclick arg |

### Strands
| Function | File | Purpose |
|---|---|---|
| `getModuleStrands(id)` | strands-foundations.js | Get student strand IDs |
| `getTeacherModuleStrands(id)` | teacher-modules-data.js | Get teacher strand IDs |
| `getPracticedStrands()` | strands-foundations.js | Set of earned strands |
| `renderAiReadyLegend()` | strands-foundations.js | Dashboard legend HTML |
| `renderStrandBadges(ids)` | strands-foundations.js | Badge pill HTML |

---

## Version & Cache Busting

All script and CSS references use a `?v=31` query parameter for cache busting:

```html
<link rel="stylesheet" href="styles.css?v=31" />
<script src="js/00-core-helpers.js?v=31"></script>
```

**When making changes**, increment the version number across all references in `index.html` to ensure browsers load the latest files.

---

## Constants & Configuration

| Constant | Value | File | Purpose |
|---|---|---|---|
| `PASSING_SCORE` | 85 | progress-checkpoints.js | Minimum quiz % to pass |
| `MIN_REFLECTION_WORDS` | 40 | progress-checkpoints.js | Minimum reflection length |
| `NEXT_CARD_DELAY_SECONDS` | 2 | progress-checkpoints.js | Delay between activity cards |
| `FOUNDATION_CLICK_DELAY_MS` | 1400 | progress-checkpoints.js | Cooldown between diagram clicks |
| `STORAGE_KEY` | `aiLearningLabSessionProgress_v5_sau48_statement` | progress-checkpoints.js | Student sessionStorage key |
| `TEACHER_STORAGE_KEY` | `aiLearningLabTeacherProgress_v5_6checkpoints` | teacher-progress.js | Teacher sessionStorage key |

---

> **Created for CLEAR — AI Learning Lab**  
> Created by Geneva M. Sambor, M.Ed., K–8 Digital Learning Specialist  
> Application structure and co-development by Md. Al Sayeed
