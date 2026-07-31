const teacherModules = [
  {
    id: "teacher-faculty-ai-guidelines",
    title: "Faculty AI Guidelines",
    shortDescription: "Apply the faculty guidance: AI supports learning, but does not replace thinking.",
    lesson: "Faculty help embed the philosophy that AI supports learning, but does not replace thinking. Teachers model and teach responsible AI use, set clear expectations, protect student data, reinforce academic integrity, and decide when AI use fits the instructional goal, developmental level, assignment type, and individual student needs.",
    extraHtml: BOUNDARY_INTRO_HTML + BOUNDARY_SORT_REFLECTION_HTML,
    activityType: "teacherScenario",
    items: [
      {
        text: "A teacher tells students: AI may help you organize your ideas, but the thinking, choices, and final explanation must still be yours.",
        options: ["Needs Revision", "Aligned", "Not Aligned"],
        answer: "Aligned",
        feedback: "Correct. This reflects the faculty guideline that AI supports learning, but does not replace thinking."
      },
      {
        text: "A teacher designs an assignment where students use AI to get unstuck, then explain what they changed, verified, and decided themselves.",
        options: ["Curious/Self-Directed", "No AI Use", "Not Aligned"],
        answer: "Curious/Self-Directed",
        feedback: "Correct. This supports curiosity, persistence, independence, and productive struggle."
      },
      {
        text: "A teacher reminds students not to enter private information into AI tools and reinforces that AI is not a friend or trusted adult.",
        options: ["Responsible Digital Citizen", "Creative Problem Solver", "Not Aligned"],
        answer: "Responsible Digital Citizen",
        feedback: "Correct. This models safe, ethical, and responsible AI use."
      },
      {
        text: "A teacher requires students to check AI-generated claims with reliable sources before using them in a project.",
        options: ["Critical Thinker", "No Documentation", "Not Aligned"],
        answer: "Critical Thinker",
        feedback: "Correct. Students should question AI results, analyze sources, and verify accuracy."
      },
      {
        text: "A teacher asks students to use AI to explore several possible solutions to a real-world problem, then choose and justify their own design.",
        options: ["Creative Problem Solver", "Academic Dishonesty", "Not Aligned"],
        answer: "Creative Problem Solver",
        feedback: "Correct. AI can help students generate ideas, explore possibilities, and refine solutions while keeping ownership of decisions."
      },
      {
        text: "A teacher allows AI on every assignment without considering grade level, learning goals, assessment type, or individual student needs.",
        options: ["Strategic Use", "Needs Revision", "Aligned"],
        answer: "Needs Revision",
        feedback: "Correct. Teacher discretion means AI expectations should be based on instructional goals, developmental appropriateness, assignment type, and student needs."
      },
      {
        text: "A teacher clearly states when AI is allowed, what documentation is required, and how students will demonstrate understanding.",
        options: ["Strategic and Independent AI Use", "Unclear Practice", "Not Aligned"],
        answer: "Strategic and Independent AI Use",
        feedback: "Correct. This helps students understand when AI enhances learning and when it may interfere with learning."
      }
    ],
    quiz: [
      {
        question: "Which statement best summarizes the faculty AI guideline?",
        options: [
          "AI should replace difficult student thinking.",
          "AI supports learning, but does not replace thinking.",
          "AI should be allowed the same way on every assignment.",
          "AI output does not need to be checked if it sounds correct."
        ],
        answer: 1
      },
      {
        question: "What does teacher discretion mean in AI use?",
        options: [
          "Teachers may decide when, how, or if AI fits the instructional goal and assignment.",
          "Students decide all AI rules independently.",
          "AI should be banned from every task.",
          "AI should be required for every task."
        ],
        answer: 0
      },
      {
        question: "Which teacher practice best supports academic integrity?",
        options: [
          "Let students hide AI use.",
          "Tell students AI-generated facts are always accurate.",
          "Require students to acknowledge AI use when required and verify information.",
          "Grade only whether the final product sounds polished."
        ],
        answer: 2
      }
    ]
  },
  {
    id: "teacher-sau48-ai-stance",
    title: "SAU 48 AI Stance",
    shortDescription: "Understand the district framing for AI, learning, integrity, and student data.",
    lesson: "SAU 48 frames AI as a complement to human intelligence, not a substitute for it. Teacher implementation should protect authentic learning, student data, academic integrity, critical thinking, and transparent use.",
    activityType: "teacherScenario",
    items: [
      {
        text: "A teacher introduces AI as a tool that can support brainstorming and feedback, but emphasizes that students remain responsible for their own thinking.",
        options: ["Aligned", "Needs Revision", "Not Aligned"],
        answer: "Aligned",
        feedback: "Correct. This matches the idea that AI should complement, not replace, human intelligence."
      },
      {
        text: "A teacher tells students that AI answers can be used directly if they sound polished.",
        options: ["Aligned", "Needs Revision", "Not Aligned"],
        answer: "Not Aligned",
        feedback: "Correct. Students need verification, ownership, and appropriate citation or disclosure when AI is used."
      },
      {
        text: "A teacher allows students to paste private information into an AI tool so the tool can produce more personalized feedback.",
        options: ["Aligned", "Needs Revision", "Not Aligned"],
        answer: "Not Aligned",
        feedback: "Correct. Protecting student data and privacy must remain central."
      }
    ],
    quiz: [
      {
        question: "Which statement best matches the SAU 48 AI stance?",
        options: [
          "AI replaces the need for student thinking.",
          "AI should complement human intelligence and enrich authentic learning.",
          "AI outputs do not need to be checked.",
          "AI use should be hidden when it improves the final product."
        ],
        answer: 1
      },
      {
        question: "Which teacher priority best supports responsible implementation?",
        options: [
          "Speed over understanding",
          "Transparency, verification, and academic integrity",
          "Letting each student decide all AI rules",
          "Avoiding discussion of AI completely"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "teacher-what-counts-as-ai",
    title: "What Counts as AI?",
    shortDescription: "Tell the difference between AI, regular technology, and tools that are hard to classify.",
    lesson: "AI is not just anything on a computer. AI tools usually use patterns in data to predict, recommend, classify, or generate something. Some tools are clearly AI, some are clearly not AI, and some are hard to classify because newer versions may include AI features.",
    activityType: "sort",
    items: [
      {
        text: "A calculator solves 12 × 9 after you type it in.",
        answer: "Not AI",
        feedback: "Correct. A basic calculator follows fixed math rules. It is useful technology, but it is not making a prediction or generating a new response."
      },
      {
        text: "A chatbot writes a paragraph after a student types a prompt.",
        answer: "AI",
        feedback: "Correct. A chatbot generates text based on patterns from large amounts of data."
      },
      {
        text: "A video app recommends what to watch next based on what someone watched before.",
        answer: "AI",
        feedback: "Correct. Recommendation systems often use AI or machine learning to predict what a person might choose next."
      },
      {
        text: "A Google Slide moves to the next slide when someone clicks the mouse.",
        answer: "Not AI",
        feedback: "Correct. This is a preset action. It follows a command, but it is not predicting, recommending, classifying, or generating."
      },
      {
        text: "A writing tool suggests the next word or sentence while someone types.",
        answer: "AI",
        feedback: "Correct. Predicting words or sentences is usually an AI feature because the tool is using patterns in language."
      },
      {
        text: "A spellcheck tool underlines a misspelled word.",
        answer: "Unsure",
        feedback: "Correct. Some spellcheck tools use simple rules. Newer writing tools may use AI. The best answer depends on how the tool works."
      },
      {
        text: "A photo filter changes someone’s face or background automatically.",
        answer: "Unsure",
        feedback: "Correct. Some filters are simple effects, but others use AI to detect faces, separate backgrounds, or generate changes."
      },
      {
        text: "A person manually crops, colors, and edits a picture in a photo editor.",
        answer: "Not AI",
        feedback: "Correct. The person is making the creative decisions. The software is a tool, but the example does not describe AI doing the work."
      }
    ],
    quiz: [
      {
        question: "Which description best explains AI?",
        options: [
          "Any tool that uses electricity",
          "Any website that students use for school",
          "A tool that can use patterns in data to predict, recommend, classify, or generate",
          "A computer program that is always correct"
        ],
        answer: 2
      },
      {
        question: "Which example is clearly not AI?",
        options: [
          "A calculator adding two numbers",
          "A chatbot answering a prompt",
          "A video app recommending videos",
          "A writing tool predicting the next sentence"
        ],
        answer: 0
      },
      {
        question: "Why is 'Unsure' sometimes the best answer?",
        options: [
          "Because all technology is secretly AI",
          "Because some tools have simple versions and newer AI-powered versions",
          "Because AI is impossible to explain",
          "Because students should never make a decision"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "teacher-privacy-pii-context",
    title: "Privacy, PII, and Context",
    shortDescription: "AI prompts need enough context to be useful, but they should not contain personally identifiable information, sensitive student records, or details that could identify or profile a student.",
    lesson: "AI prompts need enough context to be useful, but they should not contain personally identifiable information, sensitive student records, or details that could identify or profile a student.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },

  {
    id: "teacher-equity-access",
    title: "Equity, Access, and Developmental Fit",
    shortDescription: "Consider grade level, access, student needs, and fairness before assigning AI-supported work.",
    lesson: "A responsible AI plan should fit the students, the learning goal, and the classroom setting. Students should never need AI in order to access the content. When appropriate, AI may be one optional way to scaffold, clarify, organize, or differentiate learning.",
    activityType: "custom"
  },
  {
    id: "teacher-ai-use-levels",
    title: "When Is AI Allowed?",
    shortDescription: "Match classroom situations to the correct level of AI use.",
    lesson: "AI use depends on the assignment. A teacher may allow no AI, planning support, editing support, defined task support, or broader supported co-use. Students are responsible for following the level set by the teacher.",
    activityType: "teacherScenario",
    items: [
      {
        text: "The teacher says: Complete this assessment entirely on your own. Do not use AI at any point.",
        options: ["Level 0: No AI Use", "Level 1: Planning", "Level 2: Editing", "Level 3: Defined Support"],
        answer: "Level 0: No AI Use",
        feedback: "Correct. Level 0 means the assignment is completed entirely without AI assistance."
      },
      {
        text: "A student uses AI to brainstorm possible project topics, but no AI-generated content appears in the final submission.",
        options: ["Level 0: No AI Use", "Level 1: Planning", "Level 2: Editing", "Level 4: Supported Co-Use"],
        answer: "Level 1: Planning",
        feedback: "Correct. Level 1 allows AI for brainstorming, structures, or ideas, but not final submitted content."
      },
      {
        text: "A student writes their own paragraph first, then asks AI for feedback on clarity and organization without adding new ideas.",
        options: ["Level 1: Planning", "Level 2: Editing", "Level 3: Defined Support", "Level 4: Supported Co-Use"],
        answer: "Level 2: Editing",
        feedback: "Correct. Level 2 allows AI to improve clarity or quality of student-created work, but not create new content."
      },
      {
        text: "The teacher says students may use AI to create one practice example, but students must evaluate whether the example is accurate.",
        options: ["Level 0: No AI Use", "Level 1: Planning", "Level 3: Defined Support", "Level 4: Supported Co-Use"],
        answer: "Level 3: Defined Support",
        feedback: "Correct. Level 3 allows AI for specific parts of the task defined by the teacher, with human oversight and evaluation."
      },
      {
        text: "The teacher designs an assignment where students may use AI throughout the process as a co-pilot, but must document, evaluate, and cite AI use.",
        options: ["Level 1: Planning", "Level 2: Editing", "Level 3: Defined Support", "Level 4: Supported Co-Use"],
        answer: "Level 4: Supported Co-Use",
        feedback: "Correct. Level 4 allows broader AI-supported work when the teacher permits it, but students still need oversight, citation, and documentation."
      },
      {
        text: "A student uses AI for an assignment even though the teacher set the task as Level 0.",
        options: ["Allowed", "Not allowed", "Only allowed if cited", "Only allowed if the answer is correct"],
        answer: "Not allowed",
        feedback: "Correct. The student must follow the teacher's assigned AI-use level."
      }
    ],
    quiz: [
      {
        question: "At which level is AI not allowed at any point during the assignment?",
        options: ["Level 0: No AI Use", "Level 1: Planning", "Level 2: Editing", "Level 4: Supported Co-Use"],
        answer: 0
      },
      {
        question: "Which level allows AI for brainstorming or planning, but not final AI-generated content?",
        options: ["Level 0: No AI Use", "Level 1: Planning", "Level 3: Defined Support", "Level 4: Supported Co-Use"],
        answer: 1
      },
      {
        question: "What remains true at every AI-use level where AI is allowed?",
        options: ["The student is no longer responsible for the work.", "The student must follow teacher expectations.", "The AI tool decides what is acceptable.", "The student does not need to understand the work."],
        answer: 1
      }
    ]
  },
  {
    id: "teacher-patterns-not-magic",
    title: "Patterns, Not Magic",
    shortDescription: "Notice how AI uses examples and patterns.",
    lesson: "AI tools do not think like people. They look for patterns in data and use those patterns to predict, recommend, classify, or generate something new.",
    activityType: "pattern",
    items: [
      {
        text: "A music app notices you often listen to calm piano music after school and recommends a similar playlist.",
        answer: "Pattern",
        feedback: "Correct. The app is using a pattern from past listening behavior."
      },
      {
        text: "A teacher chooses a book because she knows the class is interested in mysteries.",
        answer: "Human Judgment",
        feedback: "Correct. A person is making the decision using context and judgment."
      },
      {
        text: "An image tool creates a picture of a dragon after learning from many labeled images.",
        answer: "Pattern",
        feedback: "Correct. The tool generates from patterns in training examples."
      },
      {
        text: "A student decides a source is unreliable because the author is anonymous and the claim is unsupported.",
        answer: "Human Judgment",
        feedback: "Correct. The student is evaluating evidence and context."
      }
    ],
    quiz: [
      {
        question: "What does AI usually rely on to make predictions or generate outputs?",
        options: [
          "Feelings",
          "Magic",
          "Patterns in data",
          "Personal experience like a human"
        ],
        answer: 2
      },
      {
        question: "Why does this matter for students?",
        options: [
          "AI can be useful, but it may miss context or make mistakes.",
          "AI is always smarter than people.",
          "AI should replace checking work.",
          "AI tools never need examples."
        ],
        answer: 0
      }
    ]
  },
  {
    id: "teacher-assignment-design",
    title: "AI Directions Generator",
    shortDescription: "Generate student-facing and teacher-facing AI directions for an assignment.",
    lesson: "Create short, paste-ready AI directions. Choose the AI-use level, select allowed and not allowed behaviors, add details where needed, and generate student-facing and teacher-facing notes.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },
  {
    id: "teacher-disclosure-citation",
    title: "Disclosure, Citation, and Process Evidence",
    shortDescription: "Decide when students should disclose, cite, or document AI use, and what process evidence is expected.",
    lesson: "Set clear expectations for explaining AI use, crediting sources, and showing evidence of student thinking. Disclosure and citation are separate requirements.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },
  {
    id: "teacher-verification-feedback",
    title: "Verification and Feedback",
    shortDescription: "Help students check AI outputs and explain their understanding.",
    lesson: "Respond to AI-supported work by directing students to verify claims, identify sources, explain decisions, compare outputs, correct errors, or demonstrate understanding through conference questions.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },
  {
    id: "teacher-implementation-plan",
    title: "Classroom Integration",
    shortDescription: "Launch AI expectations transparently, including readiness, verification, disclosure, feedback decisions, and human-centered use.",
    lesson: "Launch AI expectations transparently, including readiness, verification, disclosure, feedback decisions, and human-centered use.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },

  {
    id: "teacher-eco-awareness-badge",
    title: "AI Eco-Awareness Badge",
    shortDescription: "Consider AI impact, lower-impact habits, data-center questions, and greenwashing before normalizing AI use.",
    lesson: "Responsible AI use includes environmental awareness. Teachers do not need to become data-center experts, but they should understand that AI depends on energy, water, hardware, networks, and physical infrastructure. Eco-awareness does not mean avoiding every AI tool. It means using AI when it adds instructional value, avoiding unnecessary generation, asking better questions about environmental claims, and helping students notice that digital tools have real-world impacts.",
    activityType: "ecoTeacher",
    items: [
      {
        text: "What does AI environmental impact include?",
        options: ["Only electricity", "Energy, water, hardware, networks, buildings, and repeated generation", "Only student Chromebooks", "Only image generation"],
        answer: "Energy, water, hardware, networks, buildings, and repeated generation",
        feedback: "Correct. AI impact includes more than the moment a prompt is typed."
      },
      {
        text: "Which lower-impact habit should teachers model?",
        options: ["Generate many versions before reading the first one", "Use focused prompts and stop when the output is useful", "Use AI for every small task", "Always ask for images even when text would work"],
        answer: "Use focused prompts and stop when the output is useful",
        feedback: "Correct. Focused, purposeful prompting reduces unnecessary generation."
      },
      {
        text: "Which data-center question is appropriate for a school community?",
        options: ["Can we ignore infrastructure because AI is online?", "What energy, water, land, and community impacts are involved?", "Can students solve this alone?", "Does the company have a nice logo?"],
        answer: "What energy, water, land, and community impacts are involved?",
        feedback: "Correct. Local impact questions should include infrastructure, utilities, community needs, and transparency."
      },
      {
        text: "Which question helps check a green AI claim?",
        options: ["Does the claim sound positive?", "What was measured, what was left out, and who verified it?", "Is the website green?", "Did the company use the word sustainable?"],
        answer: "What was measured, what was left out, and who verified it?",
        feedback: "Correct. Green claims need evidence, scope, and verification."
      }
    ],
    extraHtmlDisabledToMatchStudentBadge: `
          <div class="teacher-planner-card">
            <h4>Core teaching points</h4>
            <div class="eco-grid">
              <div class="eco-card">
                <strong>AI uses infrastructure</strong>
                <p>AI is not just “in the cloud.” It relies on servers, data centers, electricity, water, cooling, chips, and networks.</p>
              </div>
              <div class="eco-card">
                <strong>Not all AI use is equal</strong>
                <p>A short text prompt, repeated regeneration, image generation, video generation, and large source processing do not have the same impact.</p>
              </div>
              <div class="eco-card">
                <strong>Local questions matter</strong>
                <p>When data centers are proposed or expanded, communities can ask about energy, water, land use, tax agreements, jobs, noise, heat, and transparency.</p>
              </div>
              <div class="eco-card">
                <strong>Greenwashing needs scrutiny</strong>
                <p>Greenwashing is when a tool or company is made to seem more environmentally responsible than the evidence actually shows.</p>
              </div>
            </div>
          </div>

          <div class="teacher-planner-card">
            <h4>Lower-impact AI habits for classrooms</h4>
            <div class="privacy-split-grid">
              <div class="privacy-card ok">
                <strong>Model these habits</strong>
                <ul>
                  <li>Use AI when it adds instructional value.</li>
                  <li>Write focused prompts instead of repeatedly regenerating.</li>
                  <li>Use source-grounded tools when working from documents.</li>
                  <li>Reuse strong prompts, directions, rubrics, and examples.</li>
                  <li>Choose text when images or video are not needed.</li>
                </ul>
              </div>
              <div class="privacy-card no">
                <strong>Avoid normalizing this</strong>
                <ul>
                  <li>Using AI for every small task.</li>
                  <li>Generating decorative images without a purpose.</li>
                  <li>Regenerating many times without reading or revising.</li>
                  <li>Treating “green AI” claims as automatically true.</li>
                  <li>Ignoring privacy, data, and infrastructure questions.</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="teacher-planner-card">
            <h4>Teacher reflection</h4>
            <p class="small-note">Before completing this badge, write one sentence about how you would model lower-impact AI use for students.</p>
            <label for="teacherEcoReflection"><strong>My lower-impact AI habit</strong></label>
            <textarea id="teacherEcoReflection" placeholder="Example: I will use focused prompts, avoid unnecessary image generation, and ask students to question unsupported green claims."></textarea>
          </div>
        `,
    quiz: [
      {
        question: "Which is a lower-impact AI habit?",
        options: ["Use focused prompts and stop when the output is useful", "Generate extra images for decoration only", "Regenerate repeatedly without reading", "Use AI for every task"],
        answer: 0
      },
      {
        question: "What is greenwashing?",
        options: ["A verified environmental report", "A claim that makes something seem more environmentally responsible than the evidence shows", "A type of classroom recycling", "A Chromebook setting"],
        answer: 1
      },
      {
        question: "Which question should teachers ask about eco-friendly AI claims?",
        options: ["What was measured, what was left out, and who verified the claim?", "Is the claim short?", "Does the company mention nature?", "Is the tool popular?"],
        answer: 0
      },
      {
        question: "What should teachers model for students?",
        options: ["Purposeful AI use, source checking, privacy protection, and awareness of impact", "Using AI constantly", "Ignoring environmental claims", "Trusting every company claim"],
        answer: 0
      }
    ]
  },
  {
    id: "teacher-prompting-for-learning",
    title: "Teacher Prompt Builder",
    shortDescription: "Create teacher-facing prompts for planning, feedback, differentiation, assessment, and critical thinking.",
    lesson: "Create teacher-facing prompts for planning, feedback, differentiation, assessment, and critical thinking.",
    activityType: "teacherScenario",
    items: [],
    quiz: []
  },
  {
    id: "teacher-required-ai-practice-tools",
    title: "AI Practice Tools",
    shortDescription: "Open the AI Practice Tools the way students see them: assess, build a prompt, follow up, and explain AI use.",
    lesson: (modules.find(m => m.id === "required-ai-practice-tools") || {}).lesson || "",
    extraHtml: (modules.find(m => m.id === "required-ai-practice-tools") || {}).extraHtml || "",
    activityType: "custom",
    items: [],
    quiz: []
  },
  {
    id: "teacher-follow-up-routine",
    title: "Teacher Follow-Up Prompt Routine",
    shortDescription: "Refine AI output by naming what to keep and requesting one or two focused changes.",
    lesson: "Use this when AI gives a response that is close, but not quite right. Instead of asking AI to redo everything, name what to keep and request one or two focused changes at a time.",
    activityType: "custom",
    items: [],
    quiz: []
  }
];



const teacherPrerequisiteModules = modules
  .filter(module => module.prerequisite)
  .map(module => ({
    ...module,
    id: `teacher-${module.id}`,
    title: `Prerequisite: ${module.title}`,
    shortDescription: module.shortDescription,
    activityType: module.activityType,
    selfCheckDiagram: module.selfCheckDiagram,
    items: module.items,
    quiz: (module.quiz || []).map(question => ({
      ...question,
      answer: typeof question.answer === "number"
        ? question.answer
        : question.options.findIndex(option => normalizeAnswerText(option) === normalizeAnswerText(question.answer))
    }))
  }));

teacherModules.unshift(...teacherPrerequisiteModules);

const teacherModuleStrands = {
  "teacher-faculty-ai-guidelines": ["learner", "citizen", "thinker", "creator", "strategic"],
  "teacher-sau48-ai-stance": ["citizen", "thinker", "strategic"],
  "teacher-what-counts-as-ai": ["learner", "thinker"],
  "teacher-ai-use-levels": ["citizen", "strategic"],
  "teacher-patterns-not-magic": ["learner", "thinker"],
  "teacher-assignment-design": ["learner", "creator", "strategic"],
  "teacher-disclosure-citation": ["citizen", "thinker", "strategic"],
  "teacher-verification-feedback": ["thinker", "citizen"],
  "teacher-implementation-plan": ["citizen", "strategic"],
  "teacher-prompting-for-learning": ["learner", "thinker", "creator", "strategic"],
  "teacher-privacy-pii-context": ["citizen", "strategic"],
  "teacher-equity-access": ["citizen", "strategic"],
  "teacher-eco-awareness-badge": ["citizen", "thinker", "strategic"],
  "teacher-required-ai-practice-tools": ["learner", "thinker", "creator", "strategic"],
  "teacher-follow-up-routine": ["thinker", "creator", "strategic"]
};

function getTeacherModuleStrands(moduleId) {
  const teacherStrandMap = {
    "teacher-what-wifi-actually-does": ["learner", "thinker", "strategic"],
    "teacher-how-data-travels-online": ["learner", "citizen", "thinker", "strategic"],
    "teacher-how-ai-generates-responses": ["learner", "thinker", "creator", "strategic"],

    "what-wifi-actually-does": ["learner", "thinker", "strategic"],
    "how-data-travels-online": ["learner", "citizen", "thinker", "strategic"],
    "how-ai-generates-responses": ["learner", "thinker", "creator", "strategic"],

    "teacher-faculty-ai-guidelines": ["learner", "citizen", "thinker", "strategic"],
    "teacher-sau48-ai-stance": ["learner", "citizen", "thinker", "strategic"],
    "teacher-what-counts-as-ai": ["learner", "thinker"],
    "teacher-ai-use-levels": ["learner", "thinker", "creator", "strategic"],
    "teacher-patterns-not-magic": ["learner", "thinker"],
    "teacher-assignment-design": ["thinker", "creator", "strategic"],
    "teacher-disclosure-citation": ["citizen", "thinker", "strategic"],
    "teacher-verification-feedback": ["citizen", "thinker", "strategic"],
    "teacher-implementation-plan": ["learner", "creator", "strategic"],
    "teacher-prompting-for-learning": ["learner", "thinker", "creator", "strategic"],
    "teacher-privacy-pii-context": ["citizen", "strategic"],
    "teacher-equity-access": ["citizen", "creator", "strategic"],
    "teacher-eco-awareness-badge": ["learner", "citizen", "thinker", "strategic"],
    "teacher-required-ai-practice-tools": ["learner", "thinker", "creator", "strategic"],
    "teacher-follow-up-routine": ["thinker", "creator", "strategic"]
  };

  if (teacherStrandMap[moduleId]) return teacherStrandMap[moduleId];
  if (teacherModules && teacherModules.some((module, index) => module.id === moduleId && index === 0)) return ["learner", "thinker", "strategic"];
  if (teacherModules && teacherModules.some((module, index) => module.id === moduleId && index === 1)) return ["learner", "citizen", "thinker", "strategic"];
  if (teacherModules && teacherModules.some((module, index) => module.id === moduleId && index === 2)) return ["learner", "thinker", "creator", "strategic"];

  return teacherModuleStrands[moduleId] || [];
}

function getTeacherPracticedStrands() {
  const practiced = new Set();

  teacherProgress.completedModules.forEach(moduleId => {
    getTeacherModuleStrands(moduleId).forEach(strandId => practiced.add(strandId));
  });

  return practiced;
}

function renderTeacherAiReadyLegend() {
  const practiced = getTeacherPracticedStrands();

  return `
        <div class="ai-ready-legend">
          <div class="ai-ready-legend-header">
            <h3>AI-Ready Graduate Codes</h3>
            <div class="ai-ready-practiced-inline">
              <strong>Skills Practiced</strong>
              <div class="ai-ready-list">
                ${Object.keys(aiReadyStrands).map(id => {
    const strand = aiReadyStrands[id];
    const isPracticed = practiced.has(id);
    return `<span class="strand-badge ${isPracticed ? "practiced" : ""}">${strand.code}</span>`;
  }).join("")}
                ${renderEcoPracticeIndicatorsTeacher()}
              </div>
            </div>
          </div>

          <div class="ai-ready-legend-grid">
            ${Object.keys(aiReadyStrands).map(id => {
    const strand = aiReadyStrands[id];
    return `
                <div class="ai-ready-legend-item">
                  <span class="ai-ready-code">${strand.code}</span>
                  <strong>${strand.full}</strong>
                </div>
              `;
  }).join("")}

            <div class="ai-ready-legend-item ai-ready-tools-tile">
              <div>
                <strong>AI Practice Tools</strong>
                <p class="ai-tools-sequence">Use alongside AI tools.</p>
                <button type="button" onclick="openAlwaysAvailableStudentTools()">Open Tools</button>
              </div>
            </div>

            ${renderCreativeEthicsTile('teacher')}
          </div>
        </div>
      `;
}


function renderTeacherPracticeBox(moduleId) {
  if (moduleId === "teacher-assignment-design" || moduleId === "teacher-disclosure-citation" || moduleId === "teacher-equity-access" || moduleId === "teacher-privacy-pii-context" || moduleId === "teacher-required-ai-practice-tools") {
    return "";
  }
  const strands = getTeacherModuleStrands(moduleId);
  if (!strands.length) return "";

  return `
        <div class="module-practice-box">
          <strong>You are practicing:</strong>
          <div class="strand-badges">${renderStrandBadges(strands)}</div>
          <p><strong>${strands.map(id => aiReadyStrands[id].full).join(" · ")}</strong></p>
          <p class="small-note">${strands.map(id => aiReadyStrands[id].description).join(" ")}</p>
        </div>
      `;
}

let teacherPreviewMode = false;
let expandedTeacherResource = null;

function toggleTeacherPreviewMode() {
  const toggle = document.getElementById("teacherPreviewToggle");
  const banner = document.getElementById("teacherPreviewBanner");

  teacherPreviewMode = toggle ? toggle.checked : false;

  if (banner) {
    banner.classList.toggle("hidden", !teacherPreviewMode);
  }

  renderTeacherDashboard();
}





