const teacherToolResourceHtml = `
      <div class="directions-generator">
        <div class="teacher-note">
          <strong>AI Directions Generator</strong>
          <p class="small-note">Use this to create short, paste-ready AI directions. Click common options, add details only where needed, then generate student-facing and teacher-facing directions.</p><p class="small-note">Successful use of AI disclosure statements depends on a classroom culture that values transparency, reflection, and responsible AI use. Teachers should clearly communicate when and how AI may be used for a specific assignment or activity.</p>
        </div>

        <div class="disclosure-formula-box">
          <strong>Suggested disclosure formula:</strong>
          <span class="formula-line">Tool/link + Specific Use + Prompt(s) + How the Output Was Used</span>
        </div>

        <div class="disclosure-example-box">
          <strong>Recommended format</strong>
          <code>I acknowledge the use of [AI system(s) and link] to [specific use of generative artificial intelligence]. The prompts used include [list of prompts]. The output from these prompts was used to [explain use].</code>
        </div>

        <div class="citation-guidance-box">
          <strong>MLA / APA note:</strong> AI disclosure statements are not the same as formal citations. Teachers may also require students to cite AI-generated content using an approved citation format. If citation is required, give students the exact MLA or APA format you expect.
        </div>

        <div class="level-mini-guide">
          <h4>1. Choose the AI-use level</h4>
          <div class="directions-level-buttons" role="group" aria-label="Choose AI use level">
            <button type="button" class="level-select-card selected" data-level="0" onclick="selectAiDirectionLevel('0')">
              <strong>Level 0</strong><span>No AI Use</span>
            </button>
            <button type="button" class="level-select-card" data-level="1" onclick="selectAiDirectionLevel('1')">
              <strong>Level 1</strong><span>Planning</span>
            </button>
            <button type="button" class="level-select-card" data-level="2" onclick="selectAiDirectionLevel('2')">
              <strong>Level 2</strong><span>Editing</span>
            </button>
            <button type="button" class="level-select-card" data-level="3" onclick="selectAiDirectionLevel('3')">
              <strong>Level 3</strong><span>Defined Task</span>
            </button>
            <button type="button" class="level-select-card" data-level="4" onclick="selectAiDirectionLevel('4')">
              <strong>Level 4</strong><span>Supported Co-Use</span>
            </button>
          </div>
          <input id="dirLevel" type="hidden" value="0">
        </div>

        <div class="directions-grid">
          <div class="directions-field">
            <strong>Assignment name</strong>
            <input id="dirAssignmentName" type="text" placeholder="Example: Renewable Energy Opinion Paragraph">
          </div>

          <div class="directions-field">
            <strong>Required documentation</strong>
            <select id="dirDocumentation">
              <option value="none">No AI documentation required</option>
              <option value="disclosure">AI disclosure statement required</option>
              <option value="citation">AI disclosure and citation required</option>
              <option value="prompt-history">Disclosure plus prompt/chat history required</option>
              <option value="reflection">Disclosure plus short reflection required</option>
            </select>
          </div>

          <div class="directions-field full">
            <strong>Click what AI may help with</strong>
            <div class="directions-chip-group" data-target="dirAllowed">
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Brainstorming ideas')">Brainstorming ideas</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Creating an outline')">Creating an outline</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Organizing notes')">Organizing notes</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Generating study questions')">Study questions</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Giving feedback on clarity')">Feedback on clarity</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Editing grammar or mechanics')">Grammar/mechanics</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Creating examples for review')">Examples for review</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Checking for missing perspectives')">Missing perspectives</button>
            </div>
            <textarea id="dirAllowed" placeholder="Selected options will appear here. You can also type your own."></textarea>
          </div>

          <div class="directions-field full">
            <strong>Click what AI may not do</strong>
            <div class="directions-chip-group" data-target="dirNotAllowed">
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Write the final answer')">Write final answer</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Replace your own thinking')">Replace thinking</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Create fake or unchecked sources')">Fake/unchecked sources</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Complete the assignment for you')">Complete assignment</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Add new ideas that are not your own')">Add new ideas</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Use private or personal information')">Use private info</button>
            </div>
            <textarea id="dirNotAllowed" placeholder="Selected options will appear here. You can also type your own."></textarea>
          </div>

          <div class="directions-field full">
            <strong>Click how students will show understanding</strong>
            <div class="directions-chip-group" data-target="dirUnderstanding">
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'explain their thinking in a short reflection')">Short reflection</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'show source checks')">Source checks</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'compare a draft to the final version')">Draft comparison</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'answer conference questions')">Conference questions</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'identify what they changed after AI feedback')">Revision notes</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'explain which claims they verified')">Verified claims</button>
            </div>
            <input id="dirUnderstanding" type="text" placeholder="Selected options will appear here. You can also type your own.">
          </div>
        </div>

        <div class="button-row">
          <button type="button" onclick="generateAiDirections()">Generate Directions</button>
          <button type="button" class="secondary-btn" onclick="copyStudentDirections()">Copy Student Directions</button>
          <button type="button" class="secondary-btn" onclick="copyTeacherDirections()">Copy Teacher Note</button>
          <button type="button" class="secondary-btn" onclick="clearAiDirections()">Clear</button>
          <button type="button" id="teacherDirectionsCompleteButton" class="hidden" onclick="completeTeacherDirectionsPractice()" disabled>Complete Practice Module</button>
        </div>

        <div class="directions-output-grid">
          <div>
            <label for="studentDirectionsOutput"><strong>Student-Facing Directions</strong></label>
            <textarea id="studentDirectionsOutput" class="directions-output" readonly placeholder="Generated student directions will appear here."></textarea>
          </div>

          <div>
            <label for="teacherDirectionsOutput"><strong>Teacher-Facing Note</strong></label>
            <textarea id="teacherDirectionsOutput" class="directions-output" readonly placeholder="Generated teacher note will appear here."></textarea>
          </div>
        </div>

        <div id="directionsCopyStatus" class="copy-status hidden">Copied.</div>
      </div>
    `;







function selectAiDirectionLevel(level) {
  const levelInput = document.getElementById("dirLevel");
  if (levelInput) levelInput.value = level;

  document.querySelectorAll(".level-select-card").forEach(button => {
    button.classList.toggle("selected", button.dataset.level === level);
  });

  const documentation = document.getElementById("dirDocumentation");
  if (documentation) {
    if (level === "0") documentation.value = "none";
    if (level === "1" || level === "2") documentation.value = "disclosure";
    if (level === "3") documentation.value = "prompt-history";
    if (level === "4") documentation.value = "citation";
  }
}

function toggleDirectionsChip(button, value) {
  const group = button.closest(".directions-chip-group");
  if (!group) return;

  const targetId = group.dataset.target;
  const target = document.getElementById(targetId);
  if (!target) return;

  button.classList.toggle("selected");

  const selectedValues = Array.from(group.querySelectorAll(".option-chip.selected"))
    .map(chip => {
      const match = chip.getAttribute("onclick").match(/toggleDirectionsChip\\(this, '([^']+)'\\)/);
      return match ? match[1] : chip.textContent.trim();
    });

  target.value = selectedValues.join("; ");
}


function getAiLevelInfo(level) {
  const levels = {
    "0": {
      title: "Level 0 — No AI Use",
      student: "AI may not be used for this assignment.",
      teacher: "This assignment is set as Level 0 because it requires independent evidence of student understanding."
    },
    "1": {
      title: "Level 1 — AI for Planning",
      student: "AI may be used for brainstorming, planning, or organizing ideas only. AI-generated content should not appear in the final submission.",
      teacher: "This assignment allows AI for early process support only. Final content should remain student-created."
    },
    "2": {
      title: "Level 2 — AI for Editing",
      student: "AI may be used to give feedback or improve clarity after you have created your own work. AI may not add new ideas or write the assignment for you.",
      teacher: "This assignment allows AI editing support after students produce original work."
    },
    "3": {
      title: "Level 3 — AI for Defined Task Support",
      student: "AI may be used only for the specific task your teacher names. You are responsible for checking, revising, and explaining the final work.",
      teacher: "This assignment allows AI for a defined part of the task. Students need human oversight, verification, and documentation."
    },
    "4": {
      title: "Level 4 — AI as Supported Co-Use",
      student: "AI may be used throughout the process as a support tool. You remain responsible for the final work, accuracy, sources, and explanation of your choices.",
      teacher: "This assignment allows broad AI support with human oversight, documentation, and verification."
    }
  };

  return levels[level] || levels["0"];
}

function getDocumentationText(value) {
  const docs = {
    none: {
      student: "No AI documentation is required because AI is not being used or documented for this task.",
      teacher: "Documentation: none required."
    },
    disclosure: {
      student: "You must include an AI disclosure statement explaining what tool you used, what prompt(s) you used, and how the output supported your work.",
      teacher: "Documentation: AI disclosure statement required."
    },
    citation: {
      student: "You must include an AI disclosure statement. Your teacher may also require you to cite AI-generated content using an approved format, such as MLA or APA.",
      teacher: "Documentation: disclosure and citation required. Provide students with the exact approved citation format you expect, such as MLA or APA."
    },
    "prompt-history": {
      student: "You must include an AI disclosure statement and be prepared to share portions of an AI chat transcript or prompt history if requested. Your teacher may also require formal citation.",
      teacher: "Documentation: disclosure plus prompt/chat history required. State whether formal citation is also expected."
    },
    reflection: {
      student: "You must include an AI disclosure statement and a short reflection explaining how you used the output. Your teacher may also require formal citation.",
      teacher: "Documentation: disclosure plus student reflection required. State whether formal citation is also expected."
    }
  };

  return docs[value] || docs.none;
}

function generateAiDirections() {
  const assignment = document.getElementById("dirAssignmentName").value.trim() || "this assignment";
  const level = document.getElementById("dirLevel").value;
  const allowed = document.getElementById("dirAllowed").value.trim();
  const notAllowed = document.getElementById("dirNotAllowed").value.trim();
  const documentation = document.getElementById("dirDocumentation").value;
  const understanding = document.getElementById("dirUnderstanding").value.trim();

  const levelInfo = getAiLevelInfo(level);
  const docInfo = getDocumentationText(documentation);

  const studentLines = [
    `${assignment}`,
    `${levelInfo.title}`,
    "",
    levelInfo.student,
    allowed ? `AI may help with: ${allowed}` : "",
    notAllowed ? `AI may not: ${notAllowed}` : "",
    docInfo.student,
    understanding ? `Be prepared to show your understanding by: ${understanding}.` : "Be prepared to explain your thinking and final work.",
    "",
    "Disclosure format when required: I acknowledge the use of [AI system(s) and link] to [specific use]. The prompts used include [list of prompts]. The output from these prompts was used to [explain use].",
    "Remember: AI can support your learning, but it does not replace your thinking."
  ].filter(Boolean);

  const teacherLines = [
    `Teacher note for: ${assignment}`,
    `${levelInfo.title}`,
    "",
    levelInfo.teacher,
    allowed ? `Allowed AI uses: ${allowed}` : "Allowed AI uses: not specified.",
    notAllowed ? `Not allowed: ${notAllowed}` : "Not allowed: not specified.",
    docInfo.teacher,
    understanding ? `Evidence of understanding: ${understanding}.` : "Evidence of understanding: teacher should specify how students will explain or demonstrate their work.",
    "",
    "Recommended disclosure format: I acknowledge the use of [AI system(s) and link] to [specific use]. The prompts used include [list of prompts]. The output from these prompts was used to [explain use].",
    "Citation guidance: AI disclosure statements are not the same as formal citations. If citation is required, tell students the approved format, such as MLA or APA.",
    "Check before assigning: Does this protect the learning target, original thinking, privacy, and academic integrity?"
  ];

  document.getElementById("studentDirectionsOutput").value = studentLines.join("\n");
  document.getElementById("teacherDirectionsOutput").value = teacherLines.join("\n");
  document.getElementById("directionsCopyStatus").classList.add("hidden");

  const completeBtn = document.getElementById("teacherDirectionsCompleteButton");
  if (completeBtn) completeBtn.disabled = false;
}

function copyStudentDirections() {
  const output = document.getElementById("studentDirectionsOutput");
  if (!output.value.trim()) generateAiDirections();
  copyTextFromElement("studentDirectionsOutput", "Student directions copied.");
}

function copyTeacherDirections() {
  const output = document.getElementById("teacherDirectionsOutput");
  if (!output.value.trim()) generateAiDirections();
  copyTextFromElement("teacherDirectionsOutput", "Teacher note copied.");
}

function copyTextFromElement(id, message) {
  const output = document.getElementById(id);
  output.select();
  output.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(output.value).then(() => {
    const status = document.getElementById("directionsCopyStatus");
    status.textContent = message;
    status.classList.remove("hidden");
  }).catch(() => {
    document.execCommand("copy");
    const status = document.getElementById("directionsCopyStatus");
    status.textContent = message;
    status.classList.remove("hidden");
  });
}

function clearAiDirections() {
  ["dirAssignmentName", "dirAllowed", "dirNotAllowed", "dirUnderstanding", "studentDirectionsOutput", "teacherDirectionsOutput"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = "";
  });

  const level = document.getElementById("dirLevel");
  if (level) level.value = "0";

  document.querySelectorAll(".level-select-card").forEach(button => {
    button.classList.toggle("selected", button.dataset.level === "0");
  });

  document.querySelectorAll(".option-chip").forEach(button => {
    button.classList.remove("selected");
  });

  const documentation = document.getElementById("dirDocumentation");
  if (documentation) documentation.value = "none";

  const status = document.getElementById("directionsCopyStatus");
  if (status) status.classList.add("hidden");
}



const teacherDiscussionResourceHtml = `
      <div class="critical-tool">
        <div class="teacher-note">
          <strong>Critical Thinking Process Builder</strong>
          <p class="small-note">Use this to turn AI use into a thinking routine. The goal is to interrupt “prompt, receive, accept, move on” and require students to question, verify, revise, and reflect.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>Choose a Critical Thinking Routine</h4>
          <div class="critical-routine-grid">
            <div class="critical-routine-card">
              <h4>Push-Back Protocol</h4>
              <p>Students challenge AI output by asking for evidence, assumptions, and alternative perspectives.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">Arguments</span>
                <span class="critical-skill-pill">Assumptions</span>
                <span class="critical-skill-pill">Clarifying Questions</span>
              </div>
            </div>

            <div class="critical-routine-card">
              <h4>Hallucination Detective</h4>
              <p>Students find questionable claims, fake citations, wrong dates, or unsupported statistics.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">Source Credibility</span>
                <span class="critical-skill-pill">Fallacies</span>
              </div>
            </div>

            <div class="critical-routine-card">
              <h4>AI Output Audit</h4>
              <p>Students score AI output using a simple rubric for evidence, assumptions, accuracy, and missing context.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">All Six CT Skills</span>
              </div>
            </div>

            <div class="critical-routine-card">
              <h4>Socratic Questioning</h4>
              <p>Students keep asking follow-up questions instead of accepting the first polished answer.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">Clarifying Questions</span>
                <span class="critical-skill-pill">Arguments</span>
                <span class="critical-skill-pill">Assumptions</span>
              </div>
            </div>

            <div class="critical-routine-card">
              <h4>Funhouse Mirror</h4>
              <p>Students compare AI’s explanation of a familiar topic to expert/class knowledge and identify distortions.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">Ambiguity</span>
                <span class="critical-skill-pill">Assumptions</span>
                <span class="critical-skill-pill">Fallacies</span>
              </div>
            </div>

            <div class="critical-routine-card">
              <h4>Assignment Redesign</h4>
              <p>Teachers revise a task so students must show process, judgment, verification, and original thinking.</p>
              <div class="critical-skills">
                <span class="critical-skill-pill">Pedagogy</span>
                <span class="critical-skill-pill">All Six CT Skills</span>
              </div>
            </div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Generate a Classroom Critical Thinking Routine</h4>

          <div class="critical-builder-grid">
            <div class="critical-builder-field">
              <strong>Routine</strong>
              <select id="criticalRoutine">
                <option value="pushback">Push-Back Protocol</option>
                <option value="detective">Hallucination Detective</option>
                <option value="audit">AI Output Audit</option>
                <option value="socratic">Socratic Questioning</option>
                <option value="mirror">Funhouse Mirror</option>
                <option value="redesign">Assignment Redesign</option>
              </select>
            </div>

            <div class="critical-builder-field">
              <strong>Time</strong>
              <select id="criticalTime">
                <option value="10 minutes">10 minutes</option>
                <option value="15 minutes">15 minutes</option>
                <option value="20 minutes">20 minutes</option>
                <option value="30 minutes">30 minutes</option>
                <option value="full class">Full class period</option>
              </select>
            </div>

            <div class="critical-builder-field">
              <strong>Topic / Assignment</strong>
              <input id="criticalTopic" type="text" placeholder="Example: renewable energy claims, historical causes, essay draft, science explanation">
            </div>

            <div class="critical-builder-field">
              <strong>Student Level</strong>
              <input id="criticalLevel" type="text" placeholder="Example: Grade 6, Grade 8, high school, staff PD">
            </div>

            <div class="critical-builder-field full">
              <strong>What students should produce</strong>
              <textarea id="criticalProduct" placeholder="Example: annotated AI response, claim-check table, revised prompt, source comparison, short reflection"></textarea>
            </div>
          </div>

          <div class="button-row">
            <button type="button" onclick="generateCriticalThinkingRoutine()">Generate Routine</button>
            <button type="button" class="secondary-btn" onclick="copyCriticalRoutine()">Copy Routine</button>
            <button type="button" class="secondary-btn" onclick="clearCriticalRoutine()">Clear</button>
          </div>

          <label for="criticalRoutineOutput"><strong>Copy/Paste Critical Thinking Routine</strong></label>
          <textarea id="criticalRoutineOutput" class="critical-output" readonly placeholder="Generated critical thinking routine will appear here."></textarea>
          <div id="criticalCopyStatus" class="copy-status hidden">Copied.</div>
        </div>

        <div class="teacher-planner-card">
          <h4>Quick Critical Thinking Check</h4>
          <p class="small-note">Use these six checks with almost any AI-supported activity.</p>
          <div class="critical-mini-rubric">
            <div class="critical-rubric-item"><strong>Analyze Arguments</strong><p>What claims are being made?</p></div>
            <div class="critical-rubric-item"><strong>Judge Sources</strong><p>What evidence or sources support the claims?</p></div>
            <div class="critical-rubric-item"><strong>Handle Ambiguity</strong><p>What is unclear, incomplete, or uncertain?</p></div>
            <div class="critical-rubric-item"><strong>Evaluate Assumptions</strong><p>What is the AI taking for granted?</p></div>
            <div class="critical-rubric-item"><strong>Recognize Fallacies</strong><p>Where is the reasoning weak or misleading?</p></div>
            <div class="critical-rubric-item"><strong>Ask Clarifying Questions</strong><p>What follow-up question should come next?</p></div>
          </div>
        </div>
      </div>
    `;



function getCriticalRoutineInfo(value) {
  const routines = {
    pushback: {
      title: "Push-Back Protocol",
      steps: [
        "Prompt AI with a question connected to the topic.",
        "Identify the main claims in the AI response.",
        "Ask: What evidence supports each claim?",
        "Ask: What assumptions are being made?",
        "Ask: What alternative perspectives or exceptions are missing?"
      ],
      reflection: "What changed after you pushed back against the first answer?"
    },
    detective: {
      title: "Hallucination Detective",
      steps: [
        "Give students an AI-generated response or let them generate one.",
        "Highlight claims, citations, dates, statistics, or names that need checking.",
        "Verify suspicious claims with reliable sources.",
        "Label each issue: accurate, unsupported, misleading, or false.",
        "Discuss which errors sounded convincing and why."
      ],
      reflection: "Which verification habit would have caught the most serious problem?"
    },
    audit: {
      title: "AI Output Audit",
      steps: [
        "Give students an AI-generated response connected to the assignment.",
        "Score it for claims, evidence, source credibility, assumptions, fallacies, and missing context.",
        "Compare scores with a partner or group.",
        "Identify the strongest and weakest parts of the AI output.",
        "Revise the output or write a note explaining what should not be trusted."
      ],
      reflection: "What did the AI do well, and where did human judgment matter most?"
    },
    socratic: {
      title: "Socratic Questioning with AI",
      steps: [
        "Ask AI a substantive question about the topic.",
        "Do not accept the first answer.",
        "Ask: What evidence supports this?",
        "Ask: What assumptions underlie this answer?",
        "Ask: What counterarguments or perspectives are missing?",
        "Track how the answer changes after each question."
      ],
      reflection: "Which follow-up question improved the answer the most?"
    },
    mirror: {
      title: "Funhouse Mirror",
      steps: [
        "Choose a topic the class already knows something about.",
        "Ask AI to explain or summarize the topic.",
        "Compare the AI output to class notes, sources, or expert knowledge.",
        "Identify what is accurate, distorted, oversimplified, or missing.",
        "Explain why the distortions matter."
      ],
      reflection: "How could AI mislead someone who is new to this topic?"
    },
    redesign: {
      title: "Assignment Redesign",
      steps: [
        "Choose one existing assignment.",
        "Break it into steps or components.",
        "Decide where AI could support learning and where it should be restricted.",
        "Add process evidence: notes, source checks, reflection, draft history, or conference questions.",
        "Write transparent AI directions for the assignment."
      ],
      reflection: "What did you change to protect authentic learning?"
    }
  };

  return routines[value] || routines.pushback;
}

function generateCriticalThinkingRoutine() {
  const routineValue = document.getElementById("criticalRoutine").value;
  const time = document.getElementById("criticalTime").value;
  const topic = document.getElementById("criticalTopic").value.trim() || "the assigned topic";
  const level = document.getElementById("criticalLevel").value.trim() || "students";
  const product = document.getElementById("criticalProduct").value.trim() || "a short written reflection or evidence of thinking";

  const routine = getCriticalRoutineInfo(routineValue);

  const output = [
    `${routine.title}`,
    `Time: ${time}`,
    `Audience: ${level}`,
    `Topic/assignment: ${topic}`,
    "",
    "Purpose:",
    "Use AI as a starting point for questioning, verification, and original thinking—not as an answer machine.",
    "",
    "Steps:",
    ...routine.steps.map((step, index) => `${index + 1}. ${step}`),
    "",
    `Student product: ${product}`,
    "",
    "Reflection prompt:",
    routine.reflection,
    "",
    "Teacher reminder:",
    "The critical thinking happens in the pushback, comparison, verification, and reflection. Do not skip the debrief."
  ].join("\n");

  document.getElementById("criticalRoutineOutput").value = output;
  document.getElementById("criticalCopyStatus").classList.add("hidden");
}

function copyCriticalRoutine() {
  const output = document.getElementById("criticalRoutineOutput");
  if (!output.value.trim()) generateCriticalThinkingRoutine();

  output.select();
  output.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(output.value).then(() => {
    const status = document.getElementById("criticalCopyStatus");
    status.textContent = "Critical thinking routine copied.";
    status.classList.remove("hidden");
  }).catch(() => {
    document.execCommand("copy");
    const status = document.getElementById("criticalCopyStatus");
    status.textContent = "Critical thinking routine copied.";
    status.classList.remove("hidden");
  });
}

function clearCriticalRoutine() {
  ["criticalTopic", "criticalLevel", "criticalProduct", "criticalRoutineOutput"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = "";
  });

  const routine = document.getElementById("criticalRoutine");
  if (routine) routine.value = "pushback";

  const time = document.getElementById("criticalTime");
  if (time) time.value = "10 minutes";

  const status = document.getElementById("criticalCopyStatus");
  if (status) status.classList.add("hidden");
}



const teacherPromptBuilderResourceHtml = `
      <div class="teacher-prompt-builder">
        <div class="module-practice-box">
          <strong>You are practicing:</strong>
          <div class="strand-badges">
            <span class="strand-badge">RDC</span>
            <span class="strand-badge">CTEC</span>
            <span class="strand-badge">SIAU</span>
          </div>
          <p><strong>Responsible Digital Citizen · Critical Thinker and Effective Communicator · Strategic and Independent AI User</strong></p>
        </div>

        <div class="teacher-note">
          <strong>Teacher Prompt Builder</strong>
          <p class="small-note">Use this to create prompts for planning, differentiation, feedback, assessment design, or critical thinking activities. These prompts are for teacher planning and professional use, not for replacing teacher judgment.</p>
        </div>

        <div class="level-mini-guide">
          <h4>1. Choose the purpose</h4>
          <div class="prompt-purpose-buttons" role="group" aria-label="Choose teacher prompt purpose">
            <button type="button" class="prompt-purpose-btn selected" data-purpose="lesson" onclick="selectTeacherPromptPurpose('lesson')">
              <strong>Lesson Planning</strong><span>Plan or revise instruction.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="differentiation" onclick="selectTeacherPromptPurpose('differentiation')">
              <strong>Differentiation</strong><span>Adapt support or challenge.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="feedback" onclick="selectTeacherPromptPurpose('feedback')">
              <strong>Feedback</strong><span>Improve feedback language.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="assessment" onclick="selectTeacherPromptPurpose('assessment')">
              <strong>Assessment</strong><span>Create checks for understanding.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="critical" onclick="selectTeacherPromptPurpose('critical')">
              <strong>Critical Thinking</strong><span>Push students to question AI.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="communication" onclick="selectTeacherPromptPurpose('communication')">
              <strong>Communication</strong><span>Draft family/student language.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="rubric" onclick="selectTeacherPromptPurpose('rubric')">
              <strong>Rubric Support</strong><span>Clarify criteria or levels.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="discussion" onclick="selectTeacherPromptPurpose('discussion')">
              <strong>Discussion Questions</strong><span>Generate prompts for thinking.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="accessibility" onclick="selectTeacherPromptPurpose('accessibility')">
              <strong>Accessibility</strong><span>Make directions easier to access.</span>
            </button>
            <button type="button" class="prompt-purpose-btn" data-purpose="extension" onclick="selectTeacherPromptPurpose('extension')">
              <strong>Extension</strong><span>Add challenge or enrichment.</span>
            </button>
          </div>
          <input id="teacherPromptPurpose" type="hidden" value="lesson">
        </div>

        <div class="teacher-prompt-grid">
          <div class="teacher-prompt-field">
            <strong>Grade / class</strong>
            <input id="teacherPromptGrade" type="text" placeholder="Example: Grade 7 Social Studies">
          </div>

          <div class="teacher-prompt-field">
            <strong>Topic / assignment</strong>
            <input id="teacherPromptTopic" type="text" placeholder="Example: evaluating claims about renewable energy">
          </div>

          <div class="teacher-prompt-field">
            <strong>Learning goal</strong>
            <textarea id="teacherPromptGoal" placeholder="What should students understand, practice, or be able to do?"></textarea>
          </div>

          <div class="teacher-prompt-field">
            <strong>Constraints / guardrails</strong>
            <textarea id="teacherPromptGuardrails" placeholder="Example: keep Lexile accessible, no student data, no final answers, include verification step"></textarea>
          </div>

          <div class="teacher-prompt-field full">
            <strong>Click helpful guardrails</strong>
            <div class="directions-chip-group" data-target="teacherPromptGuardrails">
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not include student names or private information')">No private info</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not write final student answers')">No final answers</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Include a verification or source-checking step')">Verification step</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Use student-friendly language')">Student-friendly</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Offer options at multiple support levels')">Multiple support levels</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Ask clarifying questions before giving a final answer')">Ask clarifying questions</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Use age-appropriate language')">Age-appropriate language</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Keep the teacher voice and style')">Keep teacher voice</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Include accessibility options')">Accessibility options</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Avoid sensitive student data')">Avoid sensitive data</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Explain the reasoning or decision path')">Explain reasoning</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'State assumptions clearly')">State assumptions</button>
              <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Keep responses concise and classroom-ready')">Keep it concise</button>
            </div>
          </div>
        </div>

        <div class="button-row">
          <button type="button" onclick="generateTeacherPrompt()">Generate Teacher Prompt</button>
          <button type="button" class="secondary-btn" onclick="copyTeacherPrompt()">Copy Prompt</button>
          <button type="button" class="secondary-btn" onclick="clearTeacherPromptBuilder()">Clear</button>
          <button type="button" id="teacherPromptBuilderCompleteButton" class="hidden" onclick="completeTeacherPromptBuilderPractice()" disabled>Complete Practice Module</button>
        </div>

        <label for="teacherPromptOutput"><strong>Copy/Paste Teacher Prompt</strong></label>
        <textarea id="teacherPromptOutput" class="teacher-prompt-output" readonly placeholder="Generated teacher prompt will appear here."></textarea>
        <div id="teacherPromptCopyStatus" class="copy-status hidden">Copied.</div>
      </div>
    `;



const teacherFollowUpRoutineResourceHtml = `
      <div class="followup-builder">
        <div class="teacher-note">
          <strong>Teacher Follow-Up Prompt Routine</strong>
          <p class="small-note">Use this when AI gives a response that is close, but not quite right. Instead of asking AI to redo everything, tell it what to keep and request one or two focused changes at a time.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>The Keep / Change / Check Routine</h4>
          <div class="followup-routine-steps">
            <div class="followup-step-card">
              <span class="followup-step-number">1</span>
              <strong>Keep</strong>
              <p>Name what is working. This prevents AI from throwing away useful parts.</p>
            </div>
            <div class="followup-step-card">
              <span class="followup-step-number">2</span>
              <strong>Change</strong>
              <p>Ask for only one or two specific changes. Avoid broad “make it better” prompts.</p>
            </div>
            <div class="followup-step-card">
              <span class="followup-step-number">3</span>
              <strong>Check</strong>
              <p>Review the new output for accuracy, tone, age fit, and alignment with your goal.</p>
            </div>
            <div class="followup-step-card">
              <span class="followup-step-number">4</span>
              <strong>Repeat</strong>
              <p>Use another focused follow-up instead of accepting the first revision.</p>
            </div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Build a Follow-Up Prompt</h4>

          <div class="followup-grid">
            <div class="followup-field">
              <strong>What are you working on?</strong>
              <input id="followupContext" type="text" placeholder="Example: a Grade 6 writing mini-lesson">
            </div>

            <div class="followup-field">
              <strong>Audience / tone</strong>
              <input id="followupAudience" type="text" placeholder="Example: student-friendly, concise, middle school">
            </div>

            <div class="followup-field full">
              <strong>What should AI keep?</strong>
              <div class="directions-chip-group" data-target="followupKeep">
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'the structure')">Structure</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'the examples')">Examples</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'the student-friendly tone')">Student-friendly tone</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'the main idea')">Main idea</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'the sequence of steps')">Sequence of steps</button>
              </div>
              <textarea id="followupKeep" placeholder="Example: Keep the overall structure and the student-friendly tone."></textarea>
            </div>

            <div class="followup-field full">
              <strong>What should AI change? Pick one or two.</strong>
              <div class="directions-chip-group" data-target="followupChange">
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'make it shorter')">Make shorter</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'make the language easier')">Easier language</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'add a check for understanding')">Add check</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'add a verification step')">Add verification</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'remove anything that sounds like AI is doing the student thinking')">Protect thinking</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'make it more specific to the learning goal')">More specific</button>
              </div>
              <textarea id="followupChange" placeholder="Example: Make it shorter and add one check for understanding."></textarea>
            </div>

            <div class="followup-field full">
              <strong>What should AI avoid?</strong>
              <div class="directions-chip-group" data-target="followupAvoid">
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not rewrite everything')">Do not rewrite everything</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not add new sections')">No new sections</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not make it longer')">Do not make longer</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not include private student information')">No private info</button>
                <button type="button" class="option-chip" onclick="toggleDirectionsChip(this, 'Do not write final student answers')">No final answers</button>
              </div>
              <textarea id="followupAvoid" placeholder="Example: Do not rewrite everything. Do not make it longer."></textarea>
            </div>
          </div>

          <div class="button-row">
            <button type="button" onclick="generateFollowUpPrompt()">Generate Follow-Up Prompt</button>
            <button type="button" class="secondary-btn" onclick="copyFollowUpPrompt()">Copy Prompt</button>
            <button type="button" class="secondary-btn" onclick="clearFollowUpPrompt()">Clear</button>
            <button type="button" id="teacherFollowUpCompleteButton" class="hidden" onclick="completeTeacherFollowUpPractice()" disabled>Complete Practice Module</button>
          </div>

          <label for="followupOutput"><strong>Copy/Paste Follow-Up Prompt</strong></label>
          <textarea id="followupOutput" class="followup-output" readonly placeholder="Generated follow-up prompt will appear here."></textarea>
          <div id="followupCopyStatus" class="copy-status hidden">Copied.</div>
        </div>

        <div class="teacher-planner-card">
          <h4>Reusable follow-up stems</h4>
          <div class="critical-mini-rubric">
            <div class="critical-rubric-item"><strong>Keep + Change</strong><p>Keep ____. Change only ____.</p></div>
            <div class="critical-rubric-item"><strong>One change</strong><p>Revise only the ____ section. Do not change the rest.</p></div>
            <div class="critical-rubric-item"><strong>Age fit</strong><p>Keep the idea, but make the language appropriate for ____.</p></div>
            <div class="critical-rubric-item"><strong>Learning ownership</strong><p>Revise this so students still have to do the thinking.</p></div>
            <div class="critical-rubric-item"><strong>Check accuracy</strong><p>Identify claims I should verify before using this.</p></div>
            <div class="critical-rubric-item"><strong>Stop expanding</strong><p>Do not add new content. Only tighten and clarify.</p></div>
          </div>
        </div>
      </div>
    `;








const teacherGoogleToolsResourceHtml = `
      <div class="google-tool-map">
        <div class="teacher-note">
          <strong>Gemini, NotebookLM, and Gems</strong>
          <p class="small-note">For a Google school, start with the tools most likely to fit the district ecosystem. This is a tool map, not an approved-tools list. Always follow district settings and student privacy rules.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>Start with the Google ecosystem</h4>
          <div class="google-tool-grid">
            <div class="google-tool-card">
              <strong>Gemini</strong>
              <p>General AI assistant for planning, brainstorming, revising teacher-created text, simplifying directions, drafting examples, and generating questions.</p>
              <p class="small-note"><strong>Use when:</strong> the task is general and you can verify the output.</p>
            </div>

            <div class="google-tool-card featured">
              <strong>NotebookLM</strong>
              <p>Source-grounded thinking partner for working with specific materials: policies, readings, lesson documents, research packets, staff guidance, or class resources.</p>
              <p class="small-note"><strong>Use when:</strong> the answer should stay grounded in selected sources.</p>
            </div>

            <div class="google-tool-card">
              <strong>Gems</strong>
              <p>Reusable custom Gemini helpers with instructions for repeated tasks, such as a directions simplifier, rubric question generator, or source-checking coach.</p>
              <p class="small-note"><strong>Use when:</strong> you repeat the same type of task often.</p>
            </div>

            <div class="google-tool-card caution">
              <strong>Google AI Overview</strong>
              <p>Search feature that can orient users to a topic. Treat it as a starting point, not as a final source.</p>
              <p class="small-note"><strong>Use when:</strong> you need leads, then click and check the original sources.</p>
            </div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Which Google AI tool fits the task?</h4>
          <p class="small-note">Choose the closest task. The recommendation will appear below.</p>

          <div class="tool-choice-row">
            <button type="button" class="tool-choice-btn selected" data-google-tool="planning" onclick="selectGoogleToolUse('planning')">
              Lesson planning or directions
            </button>
            <button type="button" class="tool-choice-btn" data-google-tool="sources" onclick="selectGoogleToolUse('sources')">
              Work from specific sources
            </button>
            <button type="button" class="tool-choice-btn" data-google-tool="repeat" onclick="selectGoogleToolUse('repeat')">
              Repeated classroom task
            </button>
            <button type="button" class="tool-choice-btn" data-google-tool="search" onclick="selectGoogleToolUse('search')">
              Quick search orientation
            </button>
          </div>

          <div class="citation-guidance-box" id="googleToolRecommendation">
            <strong>Suggested tool:</strong> Gemini. Use it for general planning or drafting, then review, revise, and verify before using anything with students.
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Gem starter builder</h4>
          <p class="small-note">Use this to draft reusable instructions for a Gem. Keep the Gem focused and avoid student PII.</p>

          <div class="student-tool-grid">
            <div class="student-tool-field">
              <strong>Gem purpose</strong>
              <input id="gemPurpose" type="text" placeholder="Example: simplify assignment directions">
            </div>

            <div class="student-tool-field">
              <strong>Audience</strong>
              <input id="gemAudience" type="text" placeholder="Example: Grade 6 students">
            </div>

            <div class="student-tool-field">
              <strong>Output format</strong>
              <input id="gemFormat" type="text" placeholder="Example: short numbered steps with one example">
            </div>

            <div class="student-tool-field">
              <strong>Guardrail</strong>
              <input id="gemGuardrail" type="text" placeholder="Example: do not add new requirements or private student information">
            </div>
          </div>

          <div class="button-row">
            <button type="button" onclick="generateGemStarter()">Generate Gem Instructions</button>
            <button type="button" class="secondary-btn" onclick="copyGemStarter()">Copy Gem Instructions</button>
            <button type="button" class="secondary-btn" onclick="clearGemStarter()">Clear</button>
          </div>

          <label for="gemStarterOutput"><strong>Copy/Paste Gem Instructions</strong></label>
          <textarea id="gemStarterOutput" class="gem-output" readonly></textarea>
        </div>

        <div class="teacher-planner-card">
          <h4>Other tools teachers may hear about</h4>
          <p class="small-note">Teachers may hear about ChatGPT, Claude, Copilot, Canva, Adobe Express, MagicSchool, SchoolAI, Brisk, or Diffit. These should be treated as outside-tool categories unless your district has approved them.</p>
          <div class="privacy-split-grid">
            <div class="privacy-card ok">
              <strong>Good question</strong>
              <ul>
                <li>Is this tool approved for school use?</li>
                <li>What student data does it collect?</li>
                <li>Can I complete the task with a district-approved Google tool instead?</li>
              </ul>
            </div>
            <div class="privacy-card no">
              <strong>Do not assume</strong>
              <ul>
                <li>Do not enter student PII into unapproved tools.</li>
                <li>Do not treat any AI output as automatically accurate.</li>
                <li>Do not skip disclosure when it is required.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="citation-guidance-box">
          <strong>Source note:</strong> Based on current Google Education guidance for Gemini, NotebookLM, Gems, and Classroom integrations. Availability depends on district license, admin settings, and age/access rules.
        </div>
      </div>
    `;



const teacherAiDisclosureResourceHtml = `
      <div class="teacher-use-log-tool">
        <div class="teacher-note">
          <strong>Teacher AI Disclosure / Transparency Note</strong>
          <p class="small-note">Use this when AI helped you create or revise an assignment, handout, slide deck, example, rubric, or other classroom material. Paste the brief note somewhere visible on the assignment or resource, such as the bottom of a Google Doc, the first or last slide, the assignment directions, or a Google Classroom post.</p>
        </div>

        <div class="human-center-note">
          <strong>Keep it brief</strong>
          <p>The note should not over-explain. It should simply tell students that AI supported part of the preparation and that the teacher reviewed the final material.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>Build a brief teacher transparency note</h4>

          <div class="use-log-grid">
            <div class="student-tool-field">
              <strong>AI helped with</strong>
              <select id="teacherDisclosureUse">
                <option value="planning this assignment">planning this assignment</option>
                <option value="drafting these directions">drafting these directions</option>
                <option value="organizing this material">organizing this material</option>
                <option value="revising this handout">revising this handout</option>
                <option value="creating example questions">creating example questions</option>
                <option value="clarifying language">clarifying language</option>
              </select>
            </div>

            <div class="student-tool-field">
              <strong>Final review</strong>
              <select id="teacherDisclosureReview">
                <option value="reviewed and revised">reviewed and revised</option>
                <option value="checked and edited">checked and edited</option>
                <option value="adapted for this class">adapted for this class</option>
              </select>
            </div>
          </div>

          <div class="checkline"><input type="checkbox" id="teacherDisclosureCheck1"><label for="teacherDisclosureCheck1">No student PII or sensitive student information was used.</label></div>
          <div class="checkline"><input type="checkbox" id="teacherDisclosureCheck2"><label for="teacherDisclosureCheck2">I reviewed the final material before sharing it with students.</label></div>

          <div class="button-row">
            <button type="button" onclick="generateTeacherAiDisclosure()">Generate Note</button>
            <button type="button" class="secondary-btn" onclick="copyTeacherAiDisclosure()">Copy Note</button>
            <button type="button" class="secondary-btn" onclick="clearTeacherAiDisclosure()">Clear</button>
          </div>

          <label for="teacherAiDisclosureOutput"><strong>Copy/Paste Transparency Note</strong></label>
          <textarea id="teacherAiDisclosureOutput" class="teacher-log-output" readonly></textarea>

          <div class="citation-guidance-box">
            <strong>Suggested placement:</strong> Paste this note directly on the assignment or classroom material where AI helped shape the final product.
          </div>
        </div>
      </div>
    `;

const teacherLaunchKitResourceHtml = `
      <div class="launch-kit-tool">
        <div class="module-practice-box">
          <strong>You are practicing:</strong>
          <div class="strand-badges">
            <span class="strand-badge">RDC</span>
            <span class="strand-badge">CTEC</span>
            <span class="strand-badge">SIAU</span>
          </div>
          <p><strong>Responsible Digital Citizen · Critical Thinker and Effective Communicator · Strategic and Independent AI User</strong></p>
        </div>

        <div class="teacher-note">
          <strong>Classroom Launch Kit</strong>
          <p class="small-note">Use this when introducing AI expectations to students. The goal is transparency, consistency, and keeping the human at the center.</p>
        </div>

        <div class="human-center-note">
          <strong>Human at the center</strong>
          <p>AI can support teaching and learning, but human judgment stays central. Teachers make instructional decisions. Students do the learning. AI feedback should never replace the teacher-student relationship.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>Teacher readiness selector</h4>
          <p class="small-note">Start by naming your current readiness level. This is not a grade. It helps teachers choose a reasonable first step.</p>

          <div class="readiness-grid" role="group" aria-label="Teacher AI readiness level">
            <button type="button" class="readiness-card selected" data-readiness="exploring" onclick="selectTeacherReadiness('exploring')">
              <strong>Exploring</strong>
              <span>I am learning what AI can and cannot do. I need clear guardrails and examples.</span>
            </button>
            <button type="button" class="readiness-card" data-readiness="cautious" onclick="selectTeacherReadiness('cautious')">
              <strong>Cautious implementer</strong>
              <span>I may use AI for planning or drafts, but I want privacy, accuracy, and transparency checks.</span>
            </button>
            <button type="button" class="readiness-card" data-readiness="guided" onclick="selectTeacherReadiness('guided')">
              <strong>Guided classroom use</strong>
              <span>I am ready to let students use AI in limited, teacher-defined ways with documentation.</span>
            </button>
            <button type="button" class="readiness-card" data-readiness="confident" onclick="selectTeacherReadiness('confident')">
              <strong>Confident designer</strong>
              <span>I can design AI-aware assignments, teach verification, and adjust support based on student needs.</span>
            </button>
          </div>

          <input id="teacherReadinessLevel" type="hidden" value="exploring">

          <div class="citation-guidance-box" id="teacherReadinessGuidance">
            <strong>Suggested starting point:</strong> Use AI for your own planning only. Do not require students to use AI yet. Practice verification, privacy checks, and disclosure language first.
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Required privacy checkpoint: context, not PII</h4>
          <p class="small-note">Before using AI for planning, examples, directions, feedback, or student support, separate useful context from identifiable or sensitive information.</p>
          <div class="privacy-split-grid">
            <div class="privacy-card ok">
              <strong>Context AI can use</strong>
              <ul>
                <li>Grade band, subject, lesson goal</li>
                <li>General reading level or support need</li>
                <li>Rubric criteria or skill target</li>
                <li>Anonymous sample text</li>
                <li>Desired tone, format, or length</li>
              </ul>
            </div>
            <div class="privacy-card no">
              <strong>Do not enter PII or records</strong>
              <ul>
                <li>Names, initials, student ID, email, address, phone</li>
                <li>Faces, voices, photos, exact location, birthdate</li>
                <li>Grades, IEP/504, health, behavior, discipline, family details</li>
                <li>Any details that make a student identifiable</li>
              </ul>
            </div>
          </div>
                  <div class="citation-guidance-box">
            <strong>Why this matters:</strong> Data privacy is about control over personal information. Student data can include identifiers, online behavior, photos, voice, location, records, and other details that can identify or profile a student.
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>10-minute student launch script</h4>
          <div class="checklist-grid">
            <div class="checklist-card"><strong>1. Name the purpose</strong><p>“We are learning how to use AI responsibly, not how to let AI do our work.”</p></div>
            <div class="checklist-card"><strong>2. Explain the class rule</strong><p>Tell students whether AI is not allowed, allowed for planning, allowed for revision, or allowed for a defined support task.</p></div>
            <div class="checklist-card"><strong>3. Model verification</strong><p>Show that Google AI Overview and AI chatbot answers are starting points. Students must check linked or original sources.</p></div>
            <div class="checklist-card"><strong>4. Require disclosure</strong><p>Tell students when and how they should disclose AI use, prompts, and how AI output shaped the final work.</p></div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Teacher transparency statement</h4>
          <p class="small-note">Use or adapt this statement when AI helped you prepare materials, examples, directions, or feedback.</p>
          <div class="citation-guidance-box">
            <strong>Sample:</strong> I may use AI to help plan, organize, or clarify instructional materials. I review and revise anything AI helps create. I do not use AI as a replacement for professional judgment, student privacy, or the human feedback students deserve.
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Should I use AI for student feedback?</h4>
          <div class="checklist-grid">
            <div class="checklist-card"><strong>Reasonable uses</strong><p>Drafting rubric-aligned comment stems, checking tone, generating conference questions, or identifying patterns in anonymous sample work.</p></div>
            <div class="checklist-card"><strong>Use caution</strong><p>Feedback on individual student work should be reviewed, personalized, and owned by the teacher before students see it.</p></div>
            <div class="checklist-card"><strong>Avoid</strong><p>Uploading private student information, IEP/504 details, behavior records, grades, sensitive situations, or identifiable student work into unapproved tools.</p></div>
            <div class="checklist-card"><strong>Center the student</strong><p>Feedback should help the student know what to do next. It should sound like the teacher, fit the assignment, and protect dignity.</p></div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Launch checklist</h4>
          <div class="checkline"><input type="checkbox" id="launchCheck1"><label for="launchCheck1">I have named my current AI readiness level.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck2"><label for="launchCheck2">I have named the AI-use level for the assignment.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck3"><label for="launchCheck3">I have told students what AI may and may not do.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck4"><label for="launchCheck4">I have removed PII and sensitive student data from prompts.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck5"><label for="launchCheck5">I have explained how students should verify claims, including Google AI Overview claims.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck6"><label for="launchCheck6">I have explained disclosure expectations.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck7"><label for="launchCheck7">I have considered whether AI feedback is appropriate, private, transparent, and teacher-reviewed.</label></div>
          <div class="checkline"><input type="checkbox" id="launchCheck8"><label for="launchCheck8">I have planned a human check-in: conference, discussion, reflection, or process question.</label></div>

          <div class="student-tool-grid">
            <div class="student-tool-field">
              <strong>Class / assignment</strong>
              <input id="launchClass" type="text" placeholder="Example: Grade 7 media literacy paragraph">
            </div>
            <div class="student-tool-field">
              <strong>AI-use level for students</strong>
              <input id="launchLevel" type="text" placeholder="Example: AI allowed for planning and revision only">
            </div>
            <div class="student-tool-field full">
              <strong>Teacher note</strong>
              <textarea id="launchNote" placeholder="Example: Students must cite original sources and include a brief disclosure statement."></textarea>
            </div>
          </div>

          <div class="button-row">
            <button type="button" onclick="generateLaunchKit()">Generate Launch Note</button>
            <button type="button" class="secondary-btn" onclick="copyLaunchKit()">Copy Launch Note</button>
            <button type="button" class="secondary-btn" onclick="clearLaunchKit()">Clear</button>
            <button type="button" id="teacherLaunchKitCompleteButton" class="hidden" onclick="completeTeacherLaunchKitPractice()" disabled>Complete Practice Module</button>
          </div>

          <label for="launchKitOutput"><strong>Copy/Paste Launch Note</strong></label>
          <textarea id="launchKitOutput" class="launch-output readiness-output" readonly></textarea>
        </div>
      </div>
    `;


const teacherEcoBadgeResourceHtml = `
      <div class="eco-tool">
        <div class="teacher-note">
          <strong>AI Eco-Awareness Badge: Teacher Resource</strong>
          <p class="small-note">Use this to help staff connect AI literacy with environmental literacy, student privacy, critical thinking, local data-center decisions, and greenwashing awareness.</p>
        </div>

        <div class="eco-badge-box" id="teacherEcoBadgeStatus">
          <div class="eco-badge-title"><span class="eco-leaf">🌿</span> Teacher Eco-Badge progress</div>
          <p>Answer the four awareness questions below. Score at least 3 out of 4 to earn the badge.</p>
        </div>

        <div class="teacher-planner-card">
          <h4>Core teaching points</h4>
          <div class="eco-grid">
            <div class="eco-card">
              <strong>AI impact is real, but complicated</strong>
              <p>Avoid simple myths. Teach students to ask what is being counted: electricity, cooling water, model training, inference, hardware, or local impacts.</p>
            </div>
            <div class="eco-card">
              <strong>Local context matters</strong>
              <p>For New Hampshire, treat local data-center information as a late-2025 snapshot. The durable lesson is how communities evaluate tradeoffs.</p>
            </div>
            <div class="eco-card">
              <strong>Chromebook-friendly lower-impact use</strong>
              <p>Teach focused prompts, fewer unnecessary generations, text before image/video, and source-first research habits.</p>
            </div>
            <div class="eco-card warning">
              <strong>Greenwashing belongs in the lesson</strong>
              <p>Students should question claims like “green AI,” “water positive,” “net zero,” or “carbon neutral.” Ask what is measured, verified, offset, or omitted.</p>
            </div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Eco-friendly AI alternatives for Chromebooks</h4>
          <div class="eco-grid">
            <div class="eco-card good">
              <strong>Use non-generative tools first</strong>
              <p>Search, databases, class notes, citation tools, and teacher-provided resources often solve the task with less compute.</p>
            </div>
            <div class="eco-card good">
              <strong>Use smaller/simpler AI when appropriate</strong>
              <p>For quick search support or summaries, prefer tools that disclose use of smaller or more efficient models when school policy allows.</p>
            </div>
            <div class="eco-card good">
              <strong>Use Ecosia cautiously as an example</strong>
              <p>Ecosia says it generates more renewable energy than its searches and AI queries use. Treat this as a claim to evaluate, not a free pass.</p>
            </div>
            <div class="eco-card caution">
              <strong>Best habit: less waste</strong>
              <p>Do not generate ten versions when two will do. Avoid video generation unless it clearly serves the learning goal.</p>
            </div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Eco-Badge check</h4>

          <div class="eco-question">
            <h4>1. Which is the best classroom message?</h4>
            <div class="eco-option-row">
              <button class="eco-option" data-eco-path="teacher" data-eco-question="1" data-eco-value="ban" onclick="selectEcoAnswer('teacher','1','ban','balanced','Not quite. The goal is balanced judgment, not panic or blanket claims.')">AI is always environmentally bad, so ban it.</button>
              <button class="eco-option" data-eco-path="teacher" data-eco-question="1" data-eco-value="balanced" onclick="selectEcoAnswer('teacher','1','balanced','balanced','Correct. AI has impacts, and students should learn to evaluate tradeoffs and reduce waste.')">AI has impacts; evaluate tradeoffs and reduce waste.</button>
            </div>
            <div id="teacherEcoFeedback1"></div>
          </div>

          <div class="eco-question">
            <h4>2. What should students ask about green AI claims?</h4>
            <div class="eco-option-row">
              <button class="eco-option" data-eco-path="teacher" data-eco-question="2" data-eco-value="evidence" onclick="selectEcoAnswer('teacher','2','evidence','evidence','Correct. Ask for measurement, scope, verification, and what is excluded.')">What evidence, scope, and verification support the claim?</button>
              <button class="eco-option" data-eco-path="teacher" data-eco-question="2" data-eco-value="logo" onclick="selectEcoAnswer('teacher','2','logo','evidence','Not quite. A green logo or wording is not evidence.')">Does it use green colors and eco-friendly words?</button>
            </div>
            <div id="teacherEcoFeedback2"></div>
          </div>

          <div class="eco-question">
            <h4>3. What is a Chromebook-friendly lower-impact practice?</h4>
            <div class="eco-option-row">
              <button class="eco-option" data-eco-path="teacher" data-eco-question="3" data-eco-value="focused" onclick="selectEcoAnswer('teacher','3','focused','focused','Correct. Focused text tasks are generally lighter than unnecessary media generation.')">Focused text prompts before image/video generation</button>
              <button class="eco-option" data-eco-path="teacher" data-eco-question="3" data-eco-value="video" onclick="selectEcoAnswer('teacher','3','video','focused','Not quite. Video generation should be reserved for clear learning purposes.')">Use AI video for quick decoration</button>
            </div>
            <div id="teacherEcoFeedback3"></div>
          </div>

          <div class="eco-question">
            <h4>4. How should NH data-center information be framed?</h4>
            <div class="eco-option-row">
              <button class="eco-option" data-eco-path="teacher" data-eco-question="4" data-eco-value="snapshot" onclick="selectEcoAnswer('teacher','4','snapshot','snapshot','Correct. Use it as a dated local snapshot and focus on questions communities should ask.')">As a dated snapshot for local inquiry</button>
              <button class="eco-option" data-eco-path="teacher" data-eco-question="4" data-eco-value="fixed" onclick="selectEcoAnswer('teacher','4','fixed','snapshot','Not quite. Local data-center information can change quickly.')">As permanent information that will not change</button>
            </div>
            <div id="teacherEcoFeedback4"></div>
          </div>
        </div>

        <div class="teacher-planner-card">
          <h4>Eco-Awareness Reflection</h4>
          <div class="student-tool-grid">
            <div class="student-tool-field">
              <strong>One lower-impact AI habit to teach</strong>
              <input id="teacherEcoAction" type="text" placeholder="Example: Use focused prompts and avoid unnecessary media generation.">
            </div>
            <div class="student-tool-field">
              <strong>One concern to discuss</strong>
              <input id="teacherEcoConcern" type="text" placeholder="Example: Local data centers can affect water, energy, noise, and community planning.">
            </div>
            <div class="student-tool-field full">
              <strong>One greenwashing question</strong>
              <input id="teacherEcoGreenwash" type="text" placeholder="Example: What did the company measure, and what did it leave out?">
            </div>
          </div>

          <div class="button-row">
            <button type="button" onclick="generateEcoReflection('teacher')">Generate Reflection</button>
            <button type="button" class="secondary-btn" onclick="copyEcoReflection('teacher')">Copy Reflection</button>
            <button type="button" class="secondary-btn" onclick="clearEcoReflection('teacher')">Clear</button>
          </div>

          <label for="teacherEcoOutput"><strong>Copy/Paste Eco-Awareness Reflection</strong></label>
          <textarea id="teacherEcoOutput" class="eco-reflection-output" readonly></textarea>
        </div>

        <div class="eco-source-note">
          <strong>Source note:</strong> Adapted from the AI & Water app resources, Google’s AI environmental impact methodology, current reporting on AI/data-center water and energy issues, Ecosia environmental claims, and local data-center inquiry framing.
        </div>
      </div>
    `;

const teacherBigDataResourceHtml = studentBigDataResourceHtml;

const teacherUnescoResourceHtml = `
      <div class="unesco-tool">
        <div class="teacher-note">
          <strong>UNESCO-Informed K–12 AI Learner Competencies</strong>
          <p class="small-note">Use this as a quick planning reference when aligning AI lessons, assignments, or discussions across grade bands. It is adapted from UNESCO’s K–12 AI curricula mapping of government-endorsed AI curricula.</p>
        </div>

        <div class="unesco-domain-grid">
          <div class="unesco-domain-card"><strong>AI Basics</strong><p>What is AI?</p></div>
          <div class="unesco-domain-card"><strong>Verification</strong><p>Can I trust AI?</p></div>
          <div class="unesco-domain-card"><strong>Ethics & Rights</strong><p>Is AI ethical?</p></div>
          <div class="unesco-domain-card"><strong>Society & Impact</strong><p>Is AI impactful?</p></div>
          <div class="unesco-domain-card"><strong>Responsible Use</strong><p>When is AI useful?</p></div>
          <div class="unesco-domain-card"><strong>Design & Build</strong><p>How is AI built?</p></div>
        </div>

        <div class="unesco-note">
          <strong>Planning use:</strong> Pick a grade band, then look across the row. A strong lesson usually connects at least two domains, such as AI Basics + Verification, or Responsible Use + Ethics & Rights.
        </div>

        <div class="unesco-filter-row" role="group" aria-label="Filter UNESCO competencies by grade band">
          <button type="button" class="unesco-filter-btn selected" onclick="filterUnescoRows('all', this)">All</button>
          <button type="button" class="unesco-filter-btn" onclick="filterUnescoRows('k2', this)">K–2</button>
          <button type="button" class="unesco-filter-btn" onclick="filterUnescoRows('35', this)">3–5</button>
          <button type="button" class="unesco-filter-btn" onclick="filterUnescoRows('68', this)">6–8</button>
          <button type="button" class="unesco-filter-btn" onclick="filterUnescoRows('912', this)">9–12</button>
        </div>

        <div class="unesco-table-wrap">
          <table class="unesco-table" aria-label="UNESCO-informed K-12 AI learner competencies">
            <thead>
              <tr>
                <th>Grade Band</th>
                <th>AI Basics<br><span class="small-note">What is AI?</span></th>
                <th>Verification<br><span class="small-note">Can I trust AI?</span></th>
                <th>Ethics & Rights<br><span class="small-note">Is AI ethical?</span></th>
                <th>Society & Impact<br><span class="small-note">Is AI impactful?</span></th>
                <th>Responsible Use<br><span class="small-note">When is AI useful?</span></th>
                <th>Design & Build<br><span class="small-note">How is AI built?</span></th>
              </tr>
            </thead>
            <tbody>
              <tr data-grade="k2">
                <td class="grade-band">K–2</td>
                <td>Notice that digital tools can respond, predict, or recommend, and people make them.</td>
                <td>Ask questions when digital content seems strange, confusing, misleading, or possibly untrue.</td>
                <td>Learn that technology should be used safely, kindly, fairly, and responsibly always.</td>
                <td>Notice that technology affects daily life at home, school, and in communities.</td>
                <td>Begin asking for help and not trusting every digital output automatically.</td>
                <td>Notice that people create, test, and improve digital systems over time.</td>
              </tr>
              <tr data-grade="35">
                <td class="grade-band">3–5</td>
                <td>Explain what AI is and is not, and that it uses patterns in data.</td>
                <td>Compare sources and recognize that digital content can be changed or misleading.</td>
                <td>Protect private information and recognize that people remain responsible for technology.</td>
                <td>Describe how AI can help people while also creating problems or unfairness.</td>
                <td>Practice careful, honest, and age-appropriate use of digital tools and information.</td>
                <td>Explore simple rule-based systems, categories, and decision paths in digital tools.</td>
              </tr>
              <tr data-grade="68">
                <td class="grade-band">6–8</td>
                <td>Explain how AI systems use data, rules, and models to make predictions.</td>
                <td>Evaluate credibility, authenticity, and transparency, including manipulated media and misinformation.</td>
                <td>Explain how bias, privacy, access, and fairness affect systems and people.</td>
                <td>Analyze AI’s effects on work, opportunity, environment, and decision-making in society.</td>
                <td>Build judgment about when AI-related outputs should be questioned, limited, or rejected.</td>
                <td>Model how AI systems classify, predict, or respond using simplified activities.</td>
              </tr>
              <tr data-grade="912">
                <td class="grade-band">9–12</td>
                <td>Analyze how training data, design choices, and human decisions shape AI outputs and limits.</td>
                <td>Judge AI-assisted content using evidence, source quality, transparency, and developmental focus of synthetic media.</td>
                <td>Analyze human agency, accountability, intellectual property, and ethical tradeoffs in AI use.</td>
                <td>Evaluate how AI can reshape labor, power, participation, and inequality in society.</td>
                <td>Use AI tools, when permitted, with documentation, verification, disclosure, and reflection.</td>
                <td>Design, test, or critique AI-related systems, prototypes, or responsible workflows.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="citation-guidance-box">
          <strong>Source note:</strong> Adapted from UNESCO’s <em>K–12 AI curricula: A mapping of government-endorsed AI curricula</em>, published 2022.
        </div>
      </div>
    `;



function generateTeacherBigDataLesson() {
  const grade = document.getElementById("teacherBigDataGrade").value.trim() || "students";
  const focus = document.getElementById("teacherBigDataFocus").value;
  const activityType = document.getElementById("teacherBigDataActivityType").value;
  const time = document.getElementById("teacherBigDataTime").value;

  const output = [
    "Big Data Lesson Starter",
    "",
    `Audience: ${grade}`,
    `Focus: ${focus}`,
    `Time: ${time}`,
    `Activity type: ${activityType}`,
    "",
    "Learning goal:",
    "Students will recognize that everyday digital activities can create data tracks and that collected data can be used to make predictions, recommendations, decisions, or profiles.",
    "",
    "Opening question:",
    "What data might you create during one normal day without noticing?",
    "",
    "Activity:",
    `Use a ${activityType} to have students identify examples of data collection connected to ${focus.toLowerCase()}. Students should name what data might be collected, who might use it, how it could help, and what risk or concern it creates.`,
    "",
    "Discussion prompts:",
    "1. Who is collecting the data?",
    "2. What type of data is being collected?",
    "3. What can be learned from the data?",
    "4. How could the data help?",
    "5. What privacy or fairness concern might exist?",
    "6. What choice could a student make to protect privacy?",
    "",
    "Connection to AI:",
    "AI systems often rely on data and patterns. Understanding big data helps students understand why AI outputs, recommendations, and predictions need to be questioned."
  ].join("\n");

  document.getElementById("teacherBigDataOutput").value = output;
  document.getElementById("teacherBigDataCopyStatus").classList.add("hidden");
}

function copyTeacherBigDataLesson() {
  const output = document.getElementById("teacherBigDataOutput");
  if (!output.value.trim()) generateTeacherBigDataLesson();

  output.select();
  output.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(output.value).then(() => {
    const status = document.getElementById("teacherBigDataCopyStatus");
    status.textContent = "Big data lesson starter copied.";
    status.classList.remove("hidden");
  }).catch(() => {
    document.execCommand("copy");
    const status = document.getElementById("teacherBigDataCopyStatus");
    status.textContent = "Big data lesson starter copied.";
    status.classList.remove("hidden");
  });
}

function clearTeacherBigDataLesson() {
  const grade = document.getElementById("teacherBigDataGrade");
  const output = document.getElementById("teacherBigDataOutput");
  if (grade) grade.value = "";
  if (output) output.value = "";

  const focus = document.getElementById("teacherBigDataFocus");
  if (focus) focus.value = "Everyday data tracks";

  const activity = document.getElementById("teacherBigDataActivityType");
  if (activity) activity.value = "discussion";

  const time = document.getElementById("teacherBigDataTime");
  if (time) time.value = "10 minutes";

  const status = document.getElementById("teacherBigDataCopyStatus");
  if (status) status.classList.add("hidden");
}


function filterUnescoRows(grade, button) {
  document.querySelectorAll(".unesco-filter-btn").forEach(btn => {
    btn.classList.remove("selected");
  });

  if (button) button.classList.add("selected");

  document.querySelectorAll(".unesco-table tbody tr").forEach(row => {
    row.style.display = (grade === "all" || row.dataset.grade === grade) ? "" : "none";
  });
}


function generateFollowUpPrompt() {
  const context = document.getElementById("followupContext").value.trim() || "this teacher resource";
  const audience = document.getElementById("followupAudience").value.trim() || "the intended students or audience";
  const keep = document.getElementById("followupKeep").value.trim() || "the strongest parts of the current response";
  const change = document.getElementById("followupChange").value.trim() || "one or two specific issues";
  const avoid = document.getElementById("followupAvoid").value.trim() || "rewriting everything or adding unnecessary content";

  const prompt = [
    "I want to revise your previous response using a focused Keep / Change / Check routine.",
    "",
    `Context: ${context}`,
    `Audience/tone: ${audience}`,
    "",
    `Keep: ${keep}.`,
    `Change: ${change}.`,
    `Avoid: ${avoid}.`,
    "",
    "Make only the requested changes. Do not rewrite the entire response unless necessary.",
    "After revising, briefly explain what changed and list any claims, examples, or assumptions I should verify before using it."
  ].join("\n");

  document.getElementById("followupOutput").value = prompt;
  document.getElementById("followupCopyStatus").classList.add("hidden");
  const completeBtn = document.getElementById("teacherFollowUpCompleteButton");
  if (completeBtn) completeBtn.disabled = false;
}

function copyFollowUpPrompt() {
  const output = document.getElementById("followupOutput");
  if (!output.value.trim()) generateFollowUpPrompt();

  output.select();
  output.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(output.value).then(() => {
    const status = document.getElementById("followupCopyStatus");
    status.textContent = "Follow-up prompt copied.";
    status.classList.remove("hidden");
  }).catch(() => {
    document.execCommand("copy");
    const status = document.getElementById("followupCopyStatus");
    status.textContent = "Follow-up prompt copied.";
    status.classList.remove("hidden");
  });
}

function clearFollowUpPrompt() {
  ["followupContext", "followupAudience", "followupKeep", "followupChange", "followupAvoid", "followupOutput"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = "";
  });

  document.querySelectorAll(".followup-builder .option-chip").forEach(button => {
    button.classList.remove("selected");
  });

  const status = document.getElementById("followupCopyStatus");
  if (status) status.classList.add("hidden");
}


function selectTeacherPromptPurpose(purpose) {
  const input = document.getElementById("teacherPromptPurpose");
  if (input) input.value = purpose;

  document.querySelectorAll(".prompt-purpose-btn").forEach(button => {
    button.classList.toggle("selected", button.dataset.purpose === purpose);
  });
}

function getTeacherPromptPurposeInfo(purpose) {
  const info = {
    lesson: {
      title: "lesson planning",
      request: "Create a lesson plan or activity sequence that supports the learning goal.",
      output: "Return a short plan with objective, warm-up, activity steps, student task, and exit ticket."
    },
    differentiation: {
      title: "differentiation",
      request: "Suggest ways to adapt this task for students who need support and students who need extension.",
      output: "Return options for scaffolds, challenge extensions, vocabulary support, and checks for understanding."
    },
    feedback: {
      title: "feedback",
      request: "Help me write clear, specific, student-friendly feedback without rewriting the student's work.",
      output: "Return feedback stems, conference questions, and one next-step suggestion."
    },
    assessment: {
      title: "assessment design",
      request: "Create checks for understanding that reveal student thinking and cannot be answered by copying AI output alone.",
      output: "Return quick checks, reflection prompts, and evidence-of-learning options."
    },
    critical: {
      title: "critical thinking with AI",
      request: "Design a short activity where students question, verify, revise, or critique AI output.",
      output: "Return a routine with steps, critical thinking questions, and a reflection prompt."
    },
    communication: {
      title: "communication",
      request: "Draft concise communication for students or families about expectations for this assignment.",
      output: "Return clear language that explains what is allowed, what is not allowed, and how students show understanding."
    }
  };

  return info[purpose] || info.lesson;
}

function generateTeacherPrompt() {
  const purpose = document.getElementById("teacherPromptPurpose").value || "lesson";
  const grade = document.getElementById("teacherPromptGrade").value.trim() || "my students";
  const topic = document.getElementById("teacherPromptTopic").value.trim() || "this assignment";
  const goal = document.getElementById("teacherPromptGoal").value.trim() || "the stated learning goal";
  const guardrails = document.getElementById("teacherPromptGuardrails").value.trim() || "protect student privacy, preserve student thinking, and include a verification or reflection step";

  const info = getTeacherPromptPurposeInfo(purpose);

  const prompt = [
    `You are helping me with ${info.title} for ${grade}.`,
    "",
    `Topic or assignment: ${topic}`,
    `Learning goal: ${goal}`,
    "",
    `Task: ${info.request}`,
    "",
    `Guardrails: ${guardrails}.`,
    "Do not include student names, private information, or assumptions about individual students.",
    "Do not replace teacher judgment. Give options I can review and adapt.",
    "Make sure the final suggestion supports authentic learning and student ownership of thinking.",
    "",
    `Output format: ${info.output}`,
    "",
    "End with: 3 questions I should ask myself before using this with students."
  ].join("\n");

  document.getElementById("teacherPromptOutput").value = prompt;
  document.getElementById("teacherPromptCopyStatus").classList.add("hidden");
  const completeBtn = document.getElementById("teacherPromptBuilderCompleteButton");
  if (completeBtn) completeBtn.disabled = false;
}

function copyTeacherPrompt() {
  const output = document.getElementById("teacherPromptOutput");
  if (!output.value.trim()) generateTeacherPrompt();

  output.select();
  output.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(output.value).then(() => {
    const status = document.getElementById("teacherPromptCopyStatus");
    status.textContent = "Teacher prompt copied.";
    status.classList.remove("hidden");
  }).catch(() => {
    document.execCommand("copy");
    const status = document.getElementById("teacherPromptCopyStatus");
    status.textContent = "Teacher prompt copied.";
    status.classList.remove("hidden");
  });
}

function clearTeacherPromptBuilder() {
  ["teacherPromptGrade", "teacherPromptTopic", "teacherPromptGoal", "teacherPromptGuardrails", "teacherPromptOutput"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = "";
  });

  const purpose = document.getElementById("teacherPromptPurpose");
  if (purpose) purpose.value = "lesson";

  document.querySelectorAll(".prompt-purpose-btn").forEach(button => {
    button.classList.toggle("selected", button.dataset.purpose === "lesson");
  });

  document.querySelectorAll(".teacher-prompt-builder .option-chip").forEach(button => {
    button.classList.remove("selected");
  });

  const status = document.getElementById("teacherPromptCopyStatus");
  if (status) status.classList.add("hidden");
  const completeBtn = document.getElementById("teacherPromptBuilderCompleteButton");
  if (completeBtn) completeBtn.disabled = true;
}


function completeTeacherDirectionsPractice() {
  const feedback = document.getElementById("teacherQuizFeedback");
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You generated assignment directions using the AI Directions Generator.";
  }
  completeTeacherModule("teacher-assignment-design", 100);
}

// Attach the generator HTML to the module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-assignment-design");
  if (targetModule) {
    targetModule.extraHtml = teacherToolResourceHtml;
  }
}

const teacherDcResourceHtml = `
      <div class="module-practice-box">
        <strong>You are practicing:</strong>
        <div class="strand-badges">
          <span class="strand-badge">RDC</span>
          <span class="strand-badge">CTEC</span>
          <span class="strand-badge">SIAU</span>
        </div>
        <p><strong>Responsible Digital Citizen · Critical Thinker and Effective Communicator · Strategic and Independent AI User</strong></p>
      </div>

      <div class="teacher-note">
        <strong>Teacher directions come first</strong>
        <p class="small-note">AI use should follow the teacher’s directions for the assignment. Level 0 is a complete choice whenever independent work best protects the learning goal.</p>
      </div>

      <section class="panel">
        <h3>SAU 48 Non-Negotiables</h3>
        <div class="nonnegotiables">
          <div class="nonnegotiable"><strong>Student thinking</strong>AI may support learning, but it may not replace student thinking.</div>
          <div class="nonnegotiable"><strong>Privacy</strong>No personal, private, confidential, or identifying information in AI tools.</div>
          <div class="nonnegotiable"><strong>Verification</strong>Important claims, facts, quotations, and sources must be checked.</div>
          <div class="nonnegotiable"><strong>Honesty</strong>Students remain responsible for accuracy, sources, integrity, and final work.</div>
          <div class="nonnegotiable"><strong>Human support</strong>AI is not a trusted adult, teacher, counselor, or substitute for human help.</div>
        </div>
      </section>

      <section class="panel">
        <div class="step-card">
          <div class="step-title">
            <span class="step-number">1</span>
            <h3>Assignment and learning goal</h3>
          </div>

          <div class="assignment-grid">
            <div>
              <label for="assignmentInput">Assignment</label>
              <textarea id="assignmentInput" placeholder="Example: Write a two-page response explaining how the author develops a central idea using evidence from the text."></textarea>
            </div>
            <div>
              <label for="goalInput">Learning goal</label>
              <textarea id="goalInput" placeholder="Example: Analyze how an author develops a central idea and support the analysis with textual evidence."></textarea>
            </div>
          </div>
        </div>

        <div class="step-card">
          <div class="step-title">
            <span class="step-number">2</span>
            <h3>Choose the AI-use level</h3>
          </div>

          <div class="level-list" id="levelList">
            <button type="button" class="level-card selected" data-level="0" onclick="teacherDcSelectLevel(0, this)">
              <span class="level-dot"></span>
              <span><strong>Level 0 — Independent</strong><small>No AI use. Students complete the work without AI tools.</small></span>
            </button>
            <button type="button" class="level-card" data-level="1" onclick="teacherDcSelectLevel(1, this)">
              <span class="level-dot"></span>
              <span><strong>Level 1 — Brainstorm / Explain</strong><small>AI may help with ideas, explanations, or questions.</small></span>
            </button>
            <button type="button" class="level-card" data-level="2" onclick="teacherDcSelectLevel(2, this)">
              <span class="level-dot"></span>
              <span><strong>Level 2 — Organize / Revise</strong><small>AI may help organize student ideas or revise student-created work.</small></span>
            </button>
            <button type="button" class="level-card" data-level="3" onclick="teacherDcSelectLevel(3, this)">
              <span class="level-dot"></span>
              <span><strong>Level 3 — Supported Drafting</strong><small>AI may help draft portions of the work within teacher-defined limits.</small></span>
            </button>
            <button type="button" class="level-card" data-level="4" onclick="teacherDcSelectLevel(4, this)">
              <span class="level-dot"></span>
              <span><strong>Level 4 — Generated Work</strong><small>AI-generated work is permitted for this assignment. Students must evaluate the output, verify information, follow teacher directions, and disclose how AI was used.</small></span>
            </button>
          </div>
          <input id="teacherDcLevel" type="hidden" value="0">

          <div id="levelRecommendation" class="recommendation-note" aria-live="polite"></div>

          <details class="optional-note">
            <summary><strong>Optional teacher planning note</strong></summary>
            <label for="teacherNoteInput">Note for yourself or your team</label>
            <textarea id="teacherNoteInput" placeholder="Optional"></textarea>
          </details>
        </div>

        <details class="compact-details" id="disclosureSection">
          <summary>
            <span class="step-number">3</span>
            <span>Disclosure requirements</span>
            <span></span>
          </summary>
          <div class="compact-details-body">
            <p class="small-note">Disclosure explains how AI was used in the process.</p>

            <div id="disclosureChecks">
              <div class="group-heading">Basic disclosure</div>
              <div class="check-grid">
                <label class="check-option"><input type="checkbox" value="The AI tool or tools used" checked> <span>The AI tool(s) used</span></label>
                <label class="check-option"><input type="checkbox" value="The purpose for using AI" checked> <span>The purpose for using AI</span></label>
              </div>

              <div class="group-heading">Process disclosure</div>
              <div class="check-grid">
                <label class="check-option"><input type="checkbox" value="The prompts or questions used"> <span>The prompts or questions used</span></label>
                <label class="check-option"><input type="checkbox" value="What AI output was used"> <span>What AI output was used</span></label>
                <label class="check-option"><input type="checkbox" value="What the student changed, added, or removed"> <span>What the student changed, added, or removed</span></label>
                <label class="check-option"><input type="checkbox" value="What the student rejected and why"> <span>What the student rejected and why</span></label>
              </div>

              <div class="group-heading">Verification disclosure</div>
              <div class="check-grid">
                <label class="check-option"><input type="checkbox" value="What the student checked for accuracy"> <span>What the student checked for accuracy</span></label>
                <label class="check-option"><input type="checkbox" value="What sources were used to verify claims"> <span>What sources were used to verify claims</span></label>
                <label class="check-option"><input type="checkbox" value="What errors or limitations were found"> <span>What errors or limitations were found</span></label>
              </div>
            </div>

            <label for="disclosureOther">Other disclosure requirement</label>
            <input id="disclosureOther" type="text" placeholder="Optional">
          </div>
        </details>

        <details class="compact-details">
          <summary>
            <span class="step-number">4</span>
            <span>Citation requirements</span>
            <span></span>
          </summary>
          <div class="compact-details-body">
            <p class="small-note">Citation gives credit to sources, quotations, images, media, or generated content when required.</p>

            <div class="check-grid" id="citationChecks">
              <label class="check-option"><input type="checkbox" value="Facts and data from sources" checked> <span>Facts and data from sources</span></label>
              <label class="check-option"><input type="checkbox" value="Quotations and paraphrases" checked> <span>Quotations and paraphrases</span></label>
              <label class="check-option"><input type="checkbox" value="Images, audio, video, or media" checked> <span>Images, audio, video, or media</span></label>
              <label class="check-option"><input type="checkbox" value="AI-generated text or media when it appears in the final work and citation is required"> <span>AI-generated text or media when it appears in the final work and citation is required</span></label>
              <label class="check-option"><input type="checkbox" value="The AI tool itself when required by the citation style"> <span>The AI tool itself when required by the citation style</span></label>
            </div>

            <label for="citationFormat">Citation format</label>
            <select id="citationFormat">
              <option value="the teacher-provided format">Teacher-provided format</option>
              <option value="MLA">MLA</option>
              <option value="APA">APA</option>
              <option value="Chicago">Chicago</option>
              <option value="another approved format">Other approved format</option>
              <option value="no specific format">Not specified</option>
            </select>

            <label for="citationOther">Other citation requirement</label>
            <input id="citationOther" type="text" placeholder="Optional">
          </div>
        </details>

        <details class="compact-details">
          <summary>
            <span class="step-number">5</span>
            <span>Process evidence</span>
            <span></span>
          </summary>
          <div class="compact-details-body">
            <p class="small-note">Choose the evidence students must submit to show their process and thinking.</p>

            <div class="check-grid" id="evidenceChecks">
              <label class="check-option"><input type="checkbox" value="Prompt history or chat links"> <span>Prompt history or chat links</span></label>
              <label class="check-option"><input type="checkbox" value="Drafts and revisions" checked> <span>Drafts and revisions</span></label>
              <label class="check-option"><input type="checkbox" value="Screenshots or exported output"> <span>Screenshots or exported output</span></label>
              <label class="check-option"><input type="checkbox" value="Source checks or notes" checked> <span>Source checks or notes</span></label>
              <label class="check-option"><input type="checkbox" value="AI-use reflection"> <span>AI-use reflection</span></label>
              <label class="check-option"><input type="checkbox" value="Explanation of changes made"> <span>Explanation of changes made</span></label>
              <label class="check-option"><input type="checkbox" value="Conference or verbal explanation"> <span>Conference or verbal explanation</span></label>
            </div>

            <label for="evidenceOther">Other process evidence</label>
            <input id="evidenceOther" type="text" placeholder="Optional">
          </div>
        </details>

        <div class="action-bar">
          <div class="action-bar-inner">
            <button type="button" onclick="teacherDcOpenPreview()">Preview Assignment Language</button>
            <button type="button" class="secondary-btn" onclick="teacherDcClearForm()">Reset</button>
            <button type="button" id="teacherDisclosureCompleteButton" class="hidden" onclick="completeTeacherDisclosurePractice()" disabled>Complete Practice Module</button>
          </div>
        </div>
      </section>

      <div id="previewBackdrop" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="previewTitle">
        <div class="preview-modal">
          <div class="modal-header">
            <div>
              <h2 id="previewTitle">Assignment Language Preview</h2>
              <p class="small-note">Review the student-facing directions or teacher planning note.</p>
            </div>
            <button type="button" class="modal-close" onclick="teacherDcClosePreview()" aria-label="Close preview">×</button>
          </div>

          <div class="output-tabs" role="tablist">
            <button type="button" id="studentTab" class="output-tab active" onclick="teacherDcShowOutput('student')">Student-Facing Directions</button>
            <button type="button" id="teacherTab" class="output-tab" onclick="teacherDcShowOutput('teacher')">Teacher Planning Note</button>
          </div>

          <div id="studentOutputWrap">
            <label for="studentOutput">Student-facing assignment language</label>
            <textarea id="studentOutput" class="preview-textarea" readonly></textarea>
          </div>

          <div id="teacherOutputWrap" class="hidden">
            <label for="teacherOutput">Teacher planning note</label>
            <textarea id="teacherOutput" class="preview-textarea" readonly></textarea>
          </div>

          <div class="button-row">
            <button type="button" onclick="teacherDcCopyVisibleOutput()">Copy Current View</button>
            <button type="button" class="secondary-btn" onclick="teacherDcClosePreview()">Close</button>
          </div>

          <h3>Plan Check</h3>
          <div class="quality-grid">
            <div class="quality-item" id="qualityGoal">Assignment and learning goal are included.</div>
            <div class="quality-item pass">Disclosure and citation remain separate.</div>
            <div class="quality-item" id="qualityEvidence">Process evidence is proportionate.</div>
            <div class="quality-item pass">SAU 48 safeguards are protected.</div>
          </div>
        </div>
      </div>
    `;

let teacherDcSelectedLevel = 0;

const teacherDcLevelInfo = {
  0: { title: "Level 0 — Independent", sentence: "AI may not be used for this assignment. Complete the work independently." },
  1: { title: "Level 1 — Brainstorm / Explain", sentence: "AI may be used only to brainstorm ideas, ask questions, or receive explanations. AI may not organize, revise, draft, or generate the submitted work." },
  2: { title: "Level 2 — Organize / Revise", sentence: "AI may help organize student-created ideas or revise student-created work. The ideas, content, and first version must come from the student." },
  3: { title: "Level 3 — Supported Drafting", sentence: "AI may help draft portions of the work within the teacher's stated limits. Students must guide, review, revise, and take responsibility for the final work." },
  4: { title: "Level 4 — Generated Work", sentence: "AI-generated work is permitted for this assignment. Students must evaluate the output, verify information, follow teacher directions, and disclose how AI was used." }
};

const teacherDcLevelDefaults = {
  0: { disclosure: [], evidence: ["Drafts and revisions", "Source checks or notes"] },
  1: { disclosure: ["The AI tool or tools used", "The purpose for using AI"], evidence: ["Source checks or notes"] },
  2: { disclosure: ["The AI tool or tools used", "The purpose for using AI", "What the student changed, added, or removed", "What the student checked for accuracy"], evidence: ["Drafts and revisions", "Explanation of changes made"] },
  3: { disclosure: ["The AI tool or tools used", "The purpose for using AI", "The prompts or questions used", "What AI output was used", "What the student changed, added, or removed", "What the student checked for accuracy"], evidence: ["Prompt history or chat links", "Drafts and revisions", "Explanation of changes made"] },
  4: { disclosure: ["The AI tool or tools used", "The purpose for using AI", "The prompts or questions used", "What AI output was used", "What the student changed, added, or removed", "What the student checked for accuracy", "What the student rejected and why"], evidence: ["Prompt history or chat links", "Drafts and revisions", "Screenshots or exported output", "Source checks or notes", "AI-use reflection", "Explanation of changes made"] }
};

function teacherDcSelectLevel(level, button) {
  document.querySelectorAll(".level-list .level-card").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  teacherDcSelectedLevel = Number(level);
  const lvlInput = document.getElementById("teacherDcLevel");
  if (lvlInput) lvlInput.value = String(level);
  teacherDcApplyLevelDefaults();
}

function teacherDcApplyLevelDefaults() {
  const defaults = teacherDcLevelDefaults[teacherDcSelectedLevel];

  document.querySelectorAll('#disclosureChecks input[type="checkbox"]').forEach(input => {
    input.checked = defaults.disclosure.includes(input.value);
  });

  document.querySelectorAll('#evidenceChecks input[type="checkbox"]').forEach(input => {
    input.checked = defaults.evidence.includes(input.value);
  });

  const section = document.getElementById("disclosureSection");
  if (section) {
    const inputs = section.querySelectorAll('input[type="checkbox"], input[type="text"]');
    if (teacherDcSelectedLevel === 0) {
      section.classList.add("disabled-section");
      inputs.forEach(input => input.disabled = true);
      section.open = false;
    } else {
      section.classList.remove("disabled-section");
      inputs.forEach(input => input.disabled = false);
    }
  }

  const messages = {
    0: "<strong>Suggested starting point:</strong> No AI disclosure. Keep regular citation and general process evidence active.",
    1: "<strong>Suggested starting point:</strong> Require the tool name and purpose. Keep documentation light.",
    2: "<strong>Suggested starting point:</strong> Require the tool, purpose, changes made, and what was checked.",
    3: "<strong>Suggested starting point:</strong> Require prompts, output used, changes made, and drafting evidence.",
    4: "<strong>Suggested starting point:</strong> Require full disclosure, citation expectations, prompt history, and evaluation of generated work."
  };

  const rec = document.getElementById("levelRecommendation");
  if (rec) rec.innerHTML = messages[teacherDcSelectedLevel];
}

function teacherDcCheckedValues(containerId) {
  return [...document.querySelectorAll(`#${containerId} input[type="checkbox"]:checked`)].map(input => input.value);
}

function teacherDcAddOther(items, id) {
  const el = document.getElementById(id);
  const value = el ? el.value.trim() : "";
  if (value) items.push(value);
  return items;
}

function teacherDcBulletText(items) {
  return items.length ? items.map(item => `- ${item}`).join("\n") : "- None selected.";
}

function teacherDcGenerateOutputs() {
  const assignmentEl = document.getElementById("assignmentInput");
  const goalEl = document.getElementById("goalInput");
  const noteEl = document.getElementById("teacherNoteInput");
  const citFormatEl = document.getElementById("citationFormat");

  const assignment = assignmentEl ? assignmentEl.value.trim() : "";
  const goal = goalEl ? goalEl.value.trim() : "";
  const teacherNote = noteEl ? noteEl.value.trim() : "";
  const citationFormat = citFormatEl ? citFormatEl.value : "MLA";

  const disclosure = teacherDcSelectedLevel === 0 ? [] : teacherDcAddOther(teacherDcCheckedValues("disclosureChecks"), "disclosureOther");
  const citation = teacherDcAddOther(teacherDcCheckedValues("citationChecks"), "citationOther");
  const evidence = teacherDcAddOther(teacherDcCheckedValues("evidenceChecks"), "evidenceOther");
  const level = teacherDcLevelInfo[teacherDcSelectedLevel];

  const disclosureText = teacherDcSelectedLevel === 0
    ? "No AI disclosure is required because AI may not be used."
    : disclosure.length
      ? "If you use AI, explain:\n" + teacherDcBulletText(disclosure)
      : "No disclosure requirements have been selected.";

  const studentOutputEl = document.getElementById("studentOutput");
  if (studentOutputEl) {
    studentOutputEl.value =
      `AI Use for This Assignment

${level.title}

${level.sentence}

Disclosure
${disclosureText}

Citation
Use ${citationFormat} to cite:
${teacherDcBulletText(citation)}

Process Evidence
Submit:
${teacherDcBulletText(evidence)}

Remember
Follow the teacher's directions. Protect private information. Verify important claims and sources. You remain responsible for the accuracy, honesty, and final work.

Disclosure and citation are not the same thing. Disclosure explains how AI was used. Citation gives credit to sources or content.`;
  }

  const teacherOutputEl = document.getElementById("teacherOutput");
  if (teacherOutputEl) {
    teacherOutputEl.value =
      `Teacher Planning Note

Assignment
${assignment || "[assignment description]"}

Learning Goal
${goal || "[learning goal]"}

Selected AI-Use Level
${level.title}

Optional Planning Note
${teacherNote || "No additional planning note."}

Disclosure Requirements
${teacherDcSelectedLevel === 0 ? "No AI disclosure is required because AI may not be used." : teacherDcBulletText(disclosure)}

Citation Requirements
Citation format: ${citationFormat}
${teacherDcBulletText(citation)}

Process Evidence
${teacherDcBulletText(evidence)}

SAU 48 Non-Negotiables
- AI may support learning, but it may not replace student thinking.
- Students must follow the teacher's directions for the assignment.
- Do not enter personal, private, confidential, or identifying information into AI tools.
- Verify important claims, facts, quotations, and sources.
- Students remain responsible for accuracy, honesty, sources, and the final work.
- AI is not a trusted adult or substitute for human support.`;
  }

  const qualityGoal = document.getElementById("qualityGoal");
  if (qualityGoal) {
    qualityGoal.classList.toggle("pass", assignment.length > 0 && goal.length > 0);
  }
  const qualityEvidence = document.getElementById("qualityEvidence");
  if (qualityEvidence) {
    qualityEvidence.classList.toggle("pass", evidence.length > 0 && evidence.length <= 6);
  }

  const completeBtn = document.getElementById("teacherDisclosureCompleteButton");
  if (completeBtn) completeBtn.disabled = false;
}

function teacherDcOpenPreview() {
  teacherDcGenerateOutputs();
  const backdrop = document.getElementById("previewBackdrop");
  if (backdrop) backdrop.classList.remove("hidden");
  document.body.classList.add("modal-open");
  const closeBtn = document.querySelector("#previewBackdrop .modal-close");
  if (closeBtn) closeBtn.focus();
}

function teacherDcClosePreview() {
  const backdrop = document.getElementById("previewBackdrop");
  if (backdrop) backdrop.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function teacherDcShowOutput(type) {
  const student = type === "student";
  const studWrap = document.getElementById("studentOutputWrap");
  const teachWrap = document.getElementById("teacherOutputWrap");
  const studTab = document.getElementById("studentTab");
  const teachTab = document.getElementById("teacherTab");

  if (studWrap) studWrap.classList.toggle("hidden", !student);
  if (teachWrap) teachWrap.classList.toggle("hidden", student);
  if (studTab) studTab.classList.toggle("active", student);
  if (teachTab) teachTab.classList.toggle("active", !student);
}

async function teacherDcCopyVisibleOutput() {
  const studWrap = document.getElementById("studentOutputWrap");
  const studentVisible = studWrap && !studWrap.classList.contains("hidden");
  const output = document.getElementById(studentVisible ? "studentOutput" : "teacherOutput");
  if (!output) return;

  try {
    await navigator.clipboard.writeText(output.value);
  } catch {
    output.select();
    document.execCommand("copy");
  }
}

function teacherDcClearForm() {
  ["assignmentInput", "goalInput", "teacherNoteInput", "disclosureOther", "citationOther", "evidenceOther"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const firstCard = document.querySelector(".level-list .level-card[data-level='0']");
  if (firstCard) {
    teacherDcSelectLevel(0, firstCard);
  }
  const completeBtn = document.getElementById("teacherDisclosureCompleteButton");
  if (completeBtn) completeBtn.disabled = true;
}

function getOrCreateTeacherFeedback() {
  let feedback = document.getElementById("teacherQuizFeedback");
  if (!feedback) {
    feedback = document.createElement("div");
    feedback.id = "teacherQuizFeedback";
    feedback.className = "feedback hidden";
    const bottomBar = document.querySelector("#teacherModulePanel .module-bottom-bar") || document.querySelector(".module-bottom-bar");
    if (bottomBar) {
      bottomBar.parentNode.insertBefore(feedback, bottomBar);
    } else {
      document.getElementById("teacherModulePanel")?.appendChild(feedback);
    }
  }
  return feedback;
}

function completeTeacherDisclosurePractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You planned disclosure, citation, and process evidence guidelines.";
  }
  completeTeacherModule("teacher-disclosure-citation", 100);
}

// Attach the HTML and initialize defaults
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-disclosure-citation");
  if (targetModule) {
    targetModule.extraHtml = teacherDcResourceHtml;
  }
}

function completeTeacherDirectionsPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You generated assignment directions using the AI Directions Generator.";
  }
  completeTeacherModule("teacher-assignment-design", 100);
}

// Attach the generator HTML to the module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-assignment-design");
  if (targetModule) {
    targetModule.extraHtml = teacherToolResourceHtml;
  }
}

const teacherVfResourceHtml = `
      <div class="research-box">
        <h3>Why this approach?</h3>
        <p class="small-note">The MLA–CCCC Joint Task Force on Writing and AI recommends responses that protect student learning, emphasize process, and avoid turning academic integrity into surveillance.</p>

        <div class="research-points">
          <div class="research-point">
            <strong>Writing is both a process and a product.</strong>
            Feedback should help students explain, revise, and demonstrate the thinking behind the work.
          </div>

          <div class="research-point">
            <strong>Support students rather than punish them.</strong>
            Academic-integrity practices should promote a collaborative relationship between teachers and students.
          </div>

          <div class="research-point">
            <strong>Use caution with AI detectors.</strong>
            Detection tools can be unreliable, produce false accusations, and disproportionately affect marginalized students.
          </div>

          <div class="research-point">
            <strong>Ask for transparent process evidence.</strong>
            Drafts, source checks, explanations, and transcripts can document how AI-supported work was developed.
          </div>
        </div>

        <p class="source-note">Research source: MLA–CCCC Joint Task Force on Writing and AI, <em>Overview of the Issues, Statement of Principles, and Recommendations</em> (2023).</p>
      </div>

      <div class="module-practice-box">
        <strong>You are practicing:</strong>
        <div class="strand-badges">
          <span class="strand-badge">RDC</span>
          <span class="strand-badge">CTEC</span>
          <span class="strand-badge">SIAU</span>
        </div>
        <p><strong>Responsible Digital Citizen · Critical Thinker and Effective Communicator · Strategic and Independent AI User</strong></p>
      </div>

      <div class="avoid-box">
        <strong>Do not rely on AI detectors or assumptions.</strong>
        <p class="small-note">Avoid statements such as “This sounds like AI” or “Prove you did not use AI.” Detector scores and writing style are not evidence of understanding. Focus feedback on claims, sources, reasoning, decisions, revisions, and what the student can explain.</p>
      </div>

      <div class="teacher-note">
        <strong>Focus on evidence of learning</strong>
        <p class="small-note">Ask the student to verify information, explain decisions, correct errors, compare sources or drafts, and demonstrate understanding.</p>
      </div>

      <section class="panel">
        <div class="step-card">
          <div class="step-title">
            <span class="step-number">1</span>
            <h3>Choose the feedback focus</h3>
          </div>

          <div class="choice-grid" id="issueChoices">
            <button type="button" class="choice-card selected" data-value="A claim, fact, statistic, quotation, or source in your work needs verification." onclick="teacherVfSelectIssue('A claim, fact, statistic, quotation, or source in your work needs verification.', this)">
              <strong>Unverified claim or source</strong>
              <span>A fact, statistic, quotation, or citation needs checking.</span>
            </button>

            <button type="button" class="choice-card" data-value="Explain how you made a decision or used AI-supported information." onclick="teacherVfSelectIssue('Explain how you made a decision or used AI-supported information.', this)">
              <strong>Student decision is unclear</strong>
              <span>The student needs to explain what they accepted, changed, or rejected.</span>
            </button>

            <button type="button" class="choice-card" data-value="Compare the AI-supported response with another source, draft, example, or output." onclick="teacherVfSelectIssue('Compare the AI-supported response with another source, draft, example, or output.', this)">
              <strong>Comparison is needed</strong>
              <span>The student should compare outputs, sources, or versions.</span>
            </button>

            <button type="button" class="choice-card" data-value="Your work contains an error, unsupported statement, or misleading explanation that should be corrected." onclick="teacherVfSelectIssue('Your work contains an error, unsupported statement, or misleading explanation that should be corrected.', this)">
              <strong>Error or weak reasoning</strong>
              <span>The student needs to locate and correct a problem.</span>
            </button>

            <button type="button" class="choice-card" data-value="Demonstrate your understanding by explaining the work in your own words." onclick="teacherVfSelectIssue('Demonstrate your understanding by explaining the work in your own words.', this)">
              <strong>Understanding is uncertain</strong>
              <span>A conference or explanation is needed.</span>
            </button>

            <button type="button" class="choice-card" data-value="Identify the sources or evidence that support your response." onclick="teacherVfSelectIssue('Identify the sources or evidence that support your response.', this)">
              <strong>Evidence is missing</strong>
              <span>The student must identify and evaluate supporting evidence.</span>
            </button>
          </div>
          <input type="hidden" id="teacherVfSelectedIssueVal" value="A claim, fact, statistic, quotation, or source in your work needs verification.">

          <label for="issueDetail">Add a specific detail</label>
          <textarea id="issueDetail" placeholder="Example: A statistic appears without a source." oninput="teacherVfGenerateOutputs()"></textarea>
        </div>

        <div class="step-card">
          <div class="step-title">
            <span class="step-number">2</span>
            <h3>Choose the verification response</h3>
          </div>

          <div class="check-grid" id="responseChecks">
            <label class="check-option"><input type="checkbox" value="Find a reliable source that confirms or corrects the claim." checked onchange="teacherVfGenerateOutputs()"> <span>Find a reliable source</span></label>
            <label class="check-option"><input type="checkbox" value="Identify the original source for the fact, quotation, image, or statistic." onchange="teacherVfGenerateOutputs()"> <span>Identify the original source</span></label>
            <label class="check-option"><input type="checkbox" value="Compare the AI-supported response with a second source or example." onchange="teacherVfGenerateOutputs()"> <span>Compare with another source or example</span></label>
            <label class="check-option"><input type="checkbox" value="Explain which parts were accepted, changed, or rejected and why." onchange="teacherVfGenerateOutputs()"> <span>Explain decisions</span></label>
            <label class="check-option"><input type="checkbox" value="Correct inaccurate, unsupported, incomplete, or misleading information." onchange="teacherVfGenerateOutputs()"> <span>Correct errors</span></label>
            <label class="check-option"><input type="checkbox" value="Show the reasoning or evidence used to reach the final answer." onchange="teacherVfGenerateOutputs()"> <span>Show reasoning or evidence</span></label>
          </div>
        </div>

        <div class="step-card">
          <div class="step-title">
            <span class="step-number">3</span>
            <h3>Choose the next evidence step</h3>
          </div>

          <div class="choice-grid" id="evidenceChoices">
            <button type="button" class="choice-card selected" data-value="Revise the work and highlight or explain the correction." onclick="teacherVfSelectEvidence('Revise the work and highlight or explain the correction.', this)">
              <strong>Revision</strong>
              <span>Correct the issue and show what changed.</span>
            </button>

            <button type="button" class="choice-card" data-value="Submit a source check showing what was verified and where." onclick="teacherVfSelectEvidence('Submit a source check showing what was verified and where.', this)">
              <strong>Source check</strong>
              <span>Document the claim, source, and result.</span>
            </button>

            <button type="button" class="choice-card" data-value="Compare the original response with a revised version or another output." onclick="teacherVfSelectEvidence('Compare the original response with a revised version or another output.', this)">
              <strong>Comparison</strong>
              <span>Show differences between versions or outputs.</span>
            </button>

            <button type="button" class="choice-card" data-value="Answer one or more conference questions to demonstrate understanding." onclick="teacherVfSelectEvidence('Answer one or more conference questions to demonstrate understanding.', this)">
              <strong>Conference</strong>
              <span>Explain the work verbally or in writing.</span>
            </button>

            <button type="button" class="choice-card" data-value="Add a brief reflection explaining what was checked, changed, and learned." onclick="teacherVfSelectEvidence('Add a brief reflection explaining what was checked, changed, and learned.', this)">
              <strong>Reflection</strong>
              <span>Explain the verification and revision process.</span>
            </button>

            <button type="button" class="choice-card" data-value="Provide the source, prompt, draft, notes, or other process evidence requested by the teacher." onclick="teacherVfSelectEvidence('Provide the source, prompt, draft, notes, or other process evidence requested by the teacher.', this)">
              <strong>Process evidence</strong>
              <span>Submit materials that show the work process.</span>
            </button>
          </div>
          <input type="hidden" id="teacherVfSelectedEvidenceVal" value="Revise the work and highlight or explain the correction.">
        </div>

        <div class="step-card">
          <div class="step-title">
            <span class="step-number">4</span>
            <h3>Generate feedback or conference questions</h3>
          </div>

          <div class="output-tabs">
            <button type="button" id="feedbackTab" class="output-tab active" onclick="teacherVfShowOutput('feedback')">Written Feedback</button>
            <button type="button" id="conferenceTab" class="output-tab" onclick="teacherVfShowOutput('conference')">Conference Feedback</button>
          </div>

          <div id="feedbackWrap">
            <label for="feedbackOutput">Paste-ready written feedback</label>
            <textarea id="feedbackOutput" class="preview-textarea" readonly></textarea>
          </div>

          <div id="conferenceWrap" class="hidden">
            <label for="conferenceOutput">Conference feedback</label>
            <textarea id="conferenceOutput" class="preview-textarea" readonly></textarea>
          </div>

          <div class="button-row">
            <button type="button" onclick="teacherVfGenerateOutputs()">Generate</button>
            <button type="button" class="secondary-btn" onclick="teacherVfCopyVisibleOutput()">Copy Current View</button>
            <button type="button" class="secondary-btn" onclick="teacherVfClearForm()">Reset</button>
            <button type="button" id="teacherVfCompleteButton" class="hidden" onclick="completeTeacherVerificationFeedbackPractice()" disabled>Complete Practice Module</button>
          </div>
        </div>
      </section>
    `;

let teacherVfSelectedIssue = "A claim, fact, statistic, quotation, or source in your work needs verification.";
let teacherVfSelectedEvidence = "Revise the work and highlight or explain the correction.";

function teacherVfSelectIssue(value, button) {
  document.querySelectorAll("#issueChoices .choice-card").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  teacherVfSelectedIssue = value;
  const issueInput = document.getElementById("teacherVfSelectedIssueVal");
  if (issueInput) issueInput.value = value;
  teacherVfGenerateOutputs();
}

function teacherVfSelectEvidence(value, button) {
  document.querySelectorAll("#evidenceChoices .choice-card").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  teacherVfSelectedEvidence = value;
  const evidenceInput = document.getElementById("teacherVfSelectedEvidenceVal");
  if (evidenceInput) evidenceInput.value = value;
  teacherVfGenerateOutputs();
}

function teacherVfCheckedResponses() {
  return [...document.querySelectorAll('#responseChecks input[type="checkbox"]:checked')]
    .map(input => input.value);
}

function teacherVfGenerateOutputs() {
  const detailEl = document.getElementById("issueDetail");
  const detail = detailEl ? detailEl.value.trim() : "";
  const responses = teacherVfCheckedResponses();

  const issueLine = detail || teacherVfSelectedIssue;
  const responseText = responses.length
    ? responses.map(item => `- ${item}`).join("\n")
    : "- Add a specific verification step.";

  const feedbackOutput = document.getElementById("feedbackOutput");
  if (feedbackOutput) {
    feedbackOutput.value =
      `Please review and revise this work before resubmitting.

Focus:
${issueLine}

Complete these verification steps:
${responseText}

Then:
${teacherVfSelectedEvidence}

Show how you checked the information, made decisions, corrected any problems, and reached your final answer.`;
  }

  const issueQuestions = {
    "A claim, fact, statistic, quotation, or source in your work needs verification.": [
      "Which source did you use to check this claim?",
      "What did you find when you compared the claim with that source?"
    ],
    "Explain how you made a decision or used AI-supported information.": [
      "What did you accept, change, or reject?",
      "Why did you make that decision?"
    ],
    "Compare the AI-supported response with another source, draft, example, or output.": [
      "What changed between the two versions or sources?",
      "Which one is better supported, and why?"
    ],
    "Your work contains an error, unsupported statement, or misleading explanation that should be corrected.": [
      "Where does the reasoning or information break down?",
      "How will you correct it?"
    ],
    "Demonstrate your understanding by explaining the work in your own words.": [
      "Explain the main idea in your own words.",
      "How would you apply this idea to a new example?"
    ],
    "Identify the sources or evidence that support your response.": [
      "Which evidence supports this point?",
      "Why is that source or evidence reliable?"
    ]
  };

  const selectedQuestions = issueQuestions[teacherVfSelectedIssue] || [
    "What did you check or verify?",
    "What did you change based on what you found?"
  ];

  const conferenceOutput = document.getElementById("conferenceOutput");
  if (conferenceOutput) {
    conferenceOutput.value =
      `Conference Feedback

Neutral statement:
“Walk me through how you completed this work.”

Key questions:
1. ${selectedQuestions[0]}
2. ${selectedQuestions[1]}

Next Step:
${teacherVfSelectedEvidence}`;
  }

  const completeBtn = document.getElementById("teacherVfCompleteButton");
  if (completeBtn) completeBtn.disabled = false;
}

function teacherVfShowOutput(type) {
  const feedback = type === "feedback";
  const feedWrap = document.getElementById("feedbackWrap");
  const confWrap = document.getElementById("conferenceWrap");
  const feedTab = document.getElementById("feedbackTab");
  const confTab = document.getElementById("conferenceTab");

  if (feedWrap) feedWrap.classList.toggle("hidden", !feedback);
  if (confWrap) confWrap.classList.toggle("hidden", feedback);
  if (feedTab) feedTab.classList.toggle("active", feedback);
  if (confTab) confTab.classList.toggle("active", !feedback);
}

async function teacherVfCopyVisibleOutput() {
  const feedWrap = document.getElementById("feedbackWrap");
  const feedbackVisible = feedWrap && !feedWrap.classList.contains("hidden");
  const output = document.getElementById(feedbackVisible ? "feedbackOutput" : "conferenceOutput");
  if (!output) return;

  try {
    await navigator.clipboard.writeText(output.value);
  } catch {
    output.select();
    document.execCommand("copy");
  }
}

function teacherVfClearForm() {
  const detailEl = document.getElementById("issueDetail");
  if (detailEl) detailEl.value = "";

  const checkboxes = document.querySelectorAll('#responseChecks input[type="checkbox"]');
  checkboxes.forEach((cb, idx) => {
    cb.checked = (idx === 0);
  });

  const firstIssue = document.querySelector("#issueChoices .choice-card");
  if (firstIssue) {
    teacherVfSelectIssue("A claim, fact, statistic, quotation, or source in your work needs verification.", firstIssue);
  }

  const firstEv = document.querySelector("#evidenceChoices .choice-card");
  if (firstEv) {
    teacherVfSelectEvidence("Revise the work and highlight or explain the correction.", firstEv);
  }

  const completeBtn = document.getElementById("teacherVfCompleteButton");
  if (completeBtn) completeBtn.disabled = true;
}

function completeTeacherVerificationFeedbackPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You planned verification steps and next evidence steps for student feedback.";
  }
  completeTeacherModule("teacher-verification-feedback", 100);
}

// Attach the HTML and initialize defaults
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-verification-feedback");
  if (targetModule) {
    targetModule.extraHtml = teacherVfResourceHtml;
  }
}

function completeTeacherLaunchKitPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You generated a classroom integration launch note using the Classroom Launch Kit.";
  }
  completeTeacherModule("teacher-implementation-plan", 100);
}

// Attach the Launch Kit HTML to the module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-implementation-plan");
  if (targetModule) {
    targetModule.extraHtml = teacherLaunchKitResourceHtml;
  }
}

// Hook into the student-tools.js functions to manage the Complete button state
if (typeof generateLaunchKit !== "undefined") {
  const originalGenerateLaunchKit = generateLaunchKit;
  generateLaunchKit = function () {
    originalGenerateLaunchKit();
    const completeBtn = document.getElementById("teacherLaunchKitCompleteButton");
    if (completeBtn) {
      completeBtn.disabled = false;
    }
  };
}

if (typeof clearLaunchKit !== "undefined") {
  const originalClearLaunchKit = clearLaunchKit;
  clearLaunchKit = function () {
    originalClearLaunchKit();
    const completeBtn = document.getElementById("teacherLaunchKitCompleteButton");
    if (completeBtn) {
      completeBtn.disabled = true;
    }
  };
}

function completeTeacherPromptBuilderPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You created teacher-facing prompts using the Teacher Prompt Builder.";
  }
  completeTeacherModule("teacher-prompting-for-learning", 100);
}

function completeTeacherFollowUpPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You built a focused follow-up prompt using the Keep / Change / Check routine.";
  }
  completeTeacherModule("teacher-follow-up-routine", 100);
}

// Attach the Prompt Builder HTML to the module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-prompting-for-learning");
  if (targetModule) {
    targetModule.extraHtml = teacherPromptBuilderResourceHtml;
  }
}

// Attach the Follow-Up Routine HTML to its module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const followUpModule = teacherModules.find(m => m.id === "teacher-follow-up-routine");
  if (followUpModule) {
    followUpModule.extraHtml = teacherFollowUpRoutineResourceHtml;
  }
}

const teacherPrivacyResourceHtml = `
      <div class="privacy-pii-block">
        <div class="module-practice-box">
          <strong>You are practicing:</strong>
          <div class="strand-badges">
            <span class="strand-badge">RDC</span>
            <span class="strand-badge">SIAU</span>
          </div>
          <p><strong>Responsible Digital Citizen · Strategic and Independent AI User</strong></p>
        </div>

        <div class="callout">
          <strong>The common risk is oversharing.</strong>
          <p class="small-note">AI tools do not always ask for private information. Users may add it themselves while trying to get a more specific or useful answer.</p>
        </div>

        <div class="teacher-planner-card" style="margin-top: 1.25rem;">
          <h3>New Hampshire privacy requirements</h3>
          <div class="definition-box" style="margin-top: 0;">
            <h3>What does PII mean?</h3>
            <p><strong>Personally identifiable information (PII)</strong> is information that identifies a person directly or can reasonably be combined with other details to identify or profile that person.</p>
            <p>The formal U.S. framework for protecting PII was established by the U.S. National Institute of Standards and Technology (NIST).</p>
            <p class="small-note">New Hampshire law uses the phrase <strong>student personally-identifiable data</strong>.</p>
          </div>

          <div class="law-visible">
            <strong>New Hampshire legal grounding</strong>
            <p>RSA 189:65 protects both direct identifiers and indirect information that can identify a student when used alone or in combination.</p>
            <p>School systems must also maintain privacy and security safeguards for student and employee information.</p>

            <details class="law-details">
              <summary><strong>Read the legal details and source note</strong></summary>
              <p>Examples include a student’s name, family information, address, date of birth, email address, telephone number, account numbers, and other information capable of identifying the student.</p>
              <p class="source-note">Legal grounding: New Hampshire RSA 189:65 and New Hampshire Department of Education minimum standards for privacy and security of student and employee data.</p>
            </details>
          </div>

          <div class="data-grid">
            <div class="data-card">
              <strong>Direct identifiers</strong>
              Student or family name, home address, phone number, personal email, student ID, account number, or another direct identifier.
            </div>

            <div class="data-card">
              <strong>Sensitive student information</strong>
              Grades, disability or support details, discipline records, health information, financial details, or other protected student records.
            </div>

            <div class="data-card">
              <strong>Indirect and digital identifiers</strong>
              Date or place of birth, device identifiers, online activity, images, voice, location, social media, or combined identifiers.
            </div>
          </div>
        </div>

        <div class="teacher-planner-card" style="margin-top: 1.25rem;">
          <h3>AI Prompt Privacy Gradations: Educational Scenarios</h3>
          <p>Useful prompts describe the instructional need. Risk increases when a prompt includes direct identifiers, unique combinations of details, protected records, labels, or unnecessary performance information. This example shows how one classroom scenario can shift from high risk to instructionally appropriate.</p>

          <div class="profile">
            <h4>Example Profile: Math Concept Application and Problem Solving</h4>
            <div class="gradation-grid">
              <div class="gradation-card">
                <span class="scenario-tag">Clear Risk</span>
                <h5>Direct Identification</h5>
                <p>“Create a math intervention plan for Jordan Lee in Room 102 who failed the Quarter 2 fractions benchmark.”</p>
              </div>

              <div class="gradation-card">
                <span class="scenario-tag">Less Obvious</span>
                <h5>Identifiable in Combination</h5>
                <p>“Create a math intervention plan for the only student in our sixth-grade advanced math section who is repeating the grade.”</p>
              </div>

              <div class="gradation-card">
                <span class="scenario-tag">Borderline</span>
                <h5>Focuses on Labels or Scores</h5>
                <p>“Create a math intervention plan for a sixth grader who is diagnosed with dyscalculia and performs at a third-grade math level.”</p>
              </div>

              <div class="gradation-card acceptable">
                <span class="scenario-tag">Acceptable</span>
                <h5>Instructionally Focused</h5>
                <p>“Create a sixth-grade math intervention plan that uses visual area models, concrete manipulatives, and step-by-step worked examples to teach fraction operations.”</p>
              </div>
            </div>
          </div>

          <div class="callout" style="margin-top: 1rem;">
            <strong>Keep the instructional need. Remove the identity.</strong>
            <p class="small-note">Describe grade band, subject, skill, format, scaffold, or instructional goal without including names, schools, protected records, diagnoses, exact scores, or unique combinations of details that could reveal identity.</p>
          </div>
        </div>

        <div class="teacher-planner-card" style="margin-top: 1.25rem;">
          <h3>Remove the PII</h3>
          <p>Select the details that should be removed. The edited version will appear below each prompt.</p>

          <div class="six-container-grid">
            <div class="activity-container">
              <span class="scenario-tag">Clear Risk</span>
              <h4>Directly identifying details</h4>
              <p class="compact-prompt">Create reading support for Jordan Lee, a sixth grader at Plymouth Elementary School, who has an IEP for dyslexia and a 58 in reading.</p>
              <div class="token-wrap" data-scenario="1">
                <button type="button" class="token" data-pii="false" onclick="togglePiiToken(this)">Reading support</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Student name</button>
                <button type="button" class="token" data-pii="false" onclick="togglePiiToken(this)">Grade 6</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">School name</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">IEP and diagnosis</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Exact grade</button>
              </div>
              <div class="button-row">
                <button type="button" onclick="checkPiiScenario(1)">Show Edited Version</button>
                <button type="button" class="secondary-btn" onclick="resetPiiScenario(1)">Reset</button>
              </div>
              <div id="feedback1" class="feedback hidden" aria-live="polite"></div>
              <div id="edited1" class="edited-prompt hidden"></div>
            </div>

            <div class="activity-container">
              <span class="scenario-tag">Less Obvious</span>
              <h4>Identifiable in combination</h4>
              <p class="compact-prompt">Create writing support for the only sixth grader in our small school who transferred midyear and receives weekly reading intervention.</p>
              <div class="token-wrap" data-scenario="2">
                <button type="button" class="token" data-pii="false" onclick="togglePiiToken(this)">Writing support</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Only sixth grader</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Small school</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Transferred midyear</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Reading intervention</button>
              </div>
              <div class="button-row">
                <button type="button" onclick="checkPiiScenario(2)">Show Edited Version</button>
                <button type="button" class="secondary-btn" onclick="resetPiiScenario(2)">Reset</button>
              </div>
              <div id="feedback2" class="feedback hidden" aria-live="polite"></div>
              <div id="edited2" class="edited-prompt hidden"></div>
            </div>

            <div class="activity-container">
              <span class="scenario-tag">Borderline</span>
              <h4>Unnecessary sensitive detail</h4>
              <p class="compact-prompt">Create a seventh-grade reading activity for a student who reads two years below grade level, receives special education services, and becomes anxious when reading aloud.</p>
              <div class="token-wrap" data-scenario="3">
                <button type="button" class="token" data-pii="false" onclick="togglePiiToken(this)">Reading activity</button>
                <button type="button" class="token" data-pii="false" onclick="togglePiiToken(this)">Grade 7</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Reading level</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Special education</button>
                <button type="button" class="token" data-pii="true" onclick="togglePiiToken(this)">Reading anxiety</button>
              </div>
              <div class="button-row">
                <button type="button" onclick="checkPiiScenario(3)">Show Edited Version</button>
                <button type="button" class="secondary-btn" onclick="resetPiiScenario(3)">Reset</button>
              </div>
              <div id="feedback3" class="feedback hidden" aria-live="polite"></div>
              <div id="edited3" class="edited-prompt hidden"></div>
            </div>

            <div class="support-stack">
              <div class="activity-container">
                <span class="scenario-tag">Privacy Check</span>
                <h4>Ask three questions</h4>
                <div class="memory-steps">
                  <div class="memory-step"><strong>Could this identify someone?</strong><br>Remove names, schools, contact details, and unique combinations.</div>
                  <div class="memory-step"><strong>Is this from a protected record?</strong><br>Remove grades, IEP information, health, discipline, and counseling details.</div>
                  <div class="memory-step"><strong>Can I describe the need instead?</strong><br>Keep the grade band, skill, format, scaffold, or instructional goal.</div>
                </div>
              </div>

              <div class="activity-container">
                <span class="scenario-tag">Remember</span>
                <h4>Use the R.E.M.O.V.E. routine</h4>
                <div class="memory-steps remove-steps">
                  <div class="memory-step"><strong>R — Remove</strong> names, schools, and direct identifiers.</div>
                  <div class="memory-step"><strong>E — Exclude</strong> protected records, scores, diagnoses, and sensitive details.</div>
                  <div class="memory-step"><strong>M — Minimize</strong> unique circumstances that could reveal identity.</div>
                  <div class="memory-step"><strong>O — Outline</strong> only the instructional need.</div>
                  <div class="memory-step"><strong>V — Verify</strong> that the prompt cannot reasonably identify a student.</div>
                  <div class="memory-step"><strong>E — Enter</strong> the prompt only after the privacy check.</div>
                </div>
              </div>
            </div>
          </div>

          <div class="button-row" style="margin-top: 1.5rem;">
            <button type="button" id="teacherPrivacyCompleteButton" class="hidden" onclick="completeTeacherPrivacyPractice()" disabled>Complete Practice Module</button>
          </div>
        </div>
      </div>
    `;

let teacherPrivacyCompletedScenarios = { 1: false, 2: false, 3: false };

function togglePiiToken(btn) {
  btn.classList.toggle("selected");
}

function checkPiiScenario(number) {
  const container = document.querySelector(`[data-scenario="${number}"]`);
  if (!container) return;
  const tokens = [...container.querySelectorAll(".token")];
  const pii = tokens.filter(t => t.getAttribute("data-pii") === "true");
  const safe = tokens.filter(t => t.getAttribute("data-pii") === "false");
  const allPii = pii.every(t => t.classList.contains("selected"));
  const safeSelected = safe.some(t => t.classList.contains("selected"));
  const feedback = document.getElementById(`feedback${number}`);
  const edited = document.getElementById(`edited${number}`);
  if (!feedback || !edited) return;

  feedback.classList.remove("hidden", "correct", "incorrect");
  edited.classList.remove("hidden");

  const safer = {
    1: "Create sixth-grade reading support using short passages, explicit vocabulary instruction, and guided comprehension questions.",
    2: "Create a sixth-grade writing activity using sentence frames, model paragraphs, and guided revision questions.",
    3: "Create a seventh-grade reading activity using short paragraphs, guided questions, and private response options."
  };

  edited.innerHTML = "<strong>Edited prompt</strong><div>" + safer[number] + "</div>";

  if (allPii && !safeSelected) {
    feedback.classList.add("correct");
    feedback.textContent = {
      1: "Correct. You removed direct identifiers and protected student-record information.",
      2: "Correct. You removed the combination of details that could identify one student in a small school.",
      3: "Correct. You removed performance, special education, and emotional-response details while keeping the instructional purpose."
    }[number];
    teacherPrivacyCompletedScenarios[number] = true;
  } else {
    feedback.classList.add("incorrect");
    feedback.textContent = {
      1: "Check again. Remove the name, school, IEP information, diagnosis, and grade.",
      2: "Check again. Remove the unique grade-level detail, school size, transfer history, and intervention information.",
      3: "Check again. Remove the performance level, special education information, and anxiety detail."
    }[number];
    teacherPrivacyCompletedScenarios[number] = false;
  }
  checkTeacherPrivacyCompletion();
}

function resetPiiScenario(number) {
  const container = document.querySelector(`[data-scenario="${number}"]`);
  if (!container) return;
  container.querySelectorAll(".token").forEach(t => t.classList.remove("selected"));
  const feedback = document.getElementById(`feedback${number}`);
  const edited = document.getElementById(`edited${number}`);
  if (feedback) feedback.className = "feedback hidden";
  if (edited) edited.className = "edited-prompt hidden";
  teacherPrivacyCompletedScenarios[number] = false;
  checkTeacherPrivacyCompletion();
}

function checkTeacherPrivacyCompletion() {
  const allCorrect = teacherPrivacyCompletedScenarios[1] && teacherPrivacyCompletedScenarios[2] && teacherPrivacyCompletedScenarios[3];
  const completeBtn = document.getElementById("teacherPrivacyCompleteButton");
  if (completeBtn) {
    completeBtn.disabled = !allCorrect;
  }
}

function completeTeacherPrivacyPractice() {
  const feedback = getOrCreateTeacherFeedback();
  if (feedback) {
    feedback.classList.remove("hidden");
    feedback.className = "feedback correct";
    feedback.innerHTML = "Practice module complete. You completed the privacy, PII, and context scenarios.";
  }
  completeTeacherModule("teacher-privacy-pii-context", 100);
}

// Attach the Privacy HTML to the module so it renders automatically
if (typeof teacherModules !== "undefined") {
  const targetModule = teacherModules.find(m => m.id === "teacher-privacy-pii-context");
  if (targetModule) {
    targetModule.extraHtml = teacherPrivacyResourceHtml;
  }
}

// ── Equity, Access, and Developmental Fit ──────────────────────────────────

const teacherEquityResourceHtml = `
<div class="equity-access-block">
  <div class="teacher-note">
    <strong>Equity, Access, and Developmental Fit</strong>
    <p class="small-note">A responsible AI plan should fit the students, the learning goal, and the classroom setting. Students should never need AI in order to access the content.</p>
  </div>

  <div class="teacher-planner-card">
    <h4>What makes an AI plan fit?</h4>
    <p class="small-note">Use four practical checks.</p>
    <div class="key-grid">
      <div class="key-card"><strong>Access</strong><p>Can every student reach the learning goal with or without AI? AI should be an optional support, not the only path to the content.</p></div>
      <div class="key-card"><strong>Readiness</strong><p>Do students understand the content well enough to question, verify, and revise AI output?</p></div>
      <div class="key-card"><strong>Tool fit</strong><p>Has the tool been shown to work for this purpose, age group, subject, and student population?</p></div>
      <div class="key-card"><strong>Human judgment</strong><p>Is a teacher still making the important instructional and student decisions?</p></div>
    </div>
    <div class="callout"><strong>AI may support access, but it should not become the source of access.</strong> Teachers should provide the needed instruction, materials, accommodations, and supports first.</div>
    <div class="callout" style="border-color:#166534;background:#f0fdf4;"><strong style="color:#166534;">Access first. AI second.</strong> Students should be able to participate through teacher instruction, accessible materials, and established supports. AI may be added as an optional scaffold or differentiation tool.</div>
  </div>

  <div class="teacher-planner-card">
    <h4>Review the plan</h4>
    <p class="small-note">Select a classroom context, then choose the stronger decision in each area.</p>
    <div class="activity-layout">
      <div class="left-stack">
        <div class="context-card">
          <span class="scenario-tag">Classroom context</span>
          <div class="selector-wrap">
            <div class="selector-label">Choose a subject area</div>
            <div class="selector-grid" id="equityScenarioSelector"></div>
          </div>
          <h4 id="equityScenarioTitle"></h4>
          <p id="equityScenarioTask"></p>
          <h4>What the teacher knows</h4>
          <p id="equityScenarioKnows"></p>
          <h4>Proposed use</h4>
          <p id="equityScenarioUse"></p>
        </div>
        <div class="watch-card">
          <span class="scenario-tag">Planning lens</span>
          <h4>What to watch for</h4>
          <ul id="equityWatchList"></ul>
        </div>
        <div id="equitySupportPanel" class="support-panel hidden">
          <h4>Optional scaffolds and non-AI equivalents</h4>
          <div id="equitySupportPanelGrid" class="support-panel-grid"></div>
        </div>
      </div>
      <div class="review-list">
        <div class="review-card"><div class="review-header"><h4>Access</h4><span class="mini-tag">Choose one</span></div><div class="choice-grid" id="equity-choice-access"></div></div>
        <div class="review-card"><div class="review-header"><h4>Readiness</h4><span class="mini-tag">Choose one</span></div><div class="choice-grid" id="equity-choice-readiness"></div></div>
        <div class="review-card"><div class="review-header"><h4>Tool fit</h4><span class="mini-tag">Choose one</span></div><div class="choice-grid" id="equity-choice-toolfit"></div></div>
        <div class="review-card"><div class="review-header"><h4>Student support</h4><span class="mini-tag">Choose one</span></div><div class="choice-grid" id="equity-choice-support"></div></div>
        <div class="review-card"><div class="review-header"><h4>Human judgment</h4><span class="mini-tag">Choose one</span></div><div class="choice-grid" id="equity-choice-judgment"></div></div>
        <div class="button-row">
          <button type="button" onclick="checkEquityPlan()">Check Plan</button>
          <button type="button" class="secondary-btn" onclick="resetEquityPlan()">Reset</button>
        </div>
        <div id="equityFeedback" class="feedback hidden" aria-live="polite"></div>
        <div id="equitySummary" class="plan-summary hidden">
          <h4>Instructionally appropriate plan</h4>
          <ul id="equitySummaryList"></ul>
        </div>
      </div>
    </div>
  </div>

  <div class="teacher-planner-card">
    <h4>Quick decision check</h4>
    <div class="check-intro">
      <strong>Can every student access the learning goal?</strong>
      Access should come from instruction, materials, accommodations, and teacher support—not from requiring an AI tool.
    </div>
    <div class="check-grid">
      <div class="check-card"><strong>Are students ready?</strong> Students need enough background knowledge to recognize weak or incorrect output.</div>
      <div class="check-card"><strong>Does the tool fit the task?</strong> A useful brainstorming tool may still be inappropriate for grading or placement.</div>
      <div class="check-card"><strong>Who makes the final decision?</strong> Important instructional decisions remain with the teacher.</div>
      <div class="check-card"><strong>Is AI optional?</strong> Students should not need AI in order to understand the content or complete the learning goal.</div>
    </div>
    <p class="small-note">Module ideas adapted from Education Week's discussion of context, tool limitations, vendor evidence, and human judgment, and the University of Maryland's discussion of assistive uses, scaffolding, foundational learning, and human guidance.</p>
  </div>

  <div class="button-row">
    <button type="button" id="teacherEquityCompleteButton" class="hidden" onclick="completeTeacherEquityPractice()" disabled>Complete Module</button>
  </div>
  <div id="teacherEquityStatus" class="student-prompt-status">Complete the plan review to finish this module.</div>
</div>
`;

const equityScenarios = {
  science: {
    label: 'Science',
    title: 'Grade 6 ecosystems',
    task: 'Students will explain how an ecosystem responds to environmental change.',
    knows: 'Some students only have access to AI tools at school. Some need vocabulary, read-aloud, or guided-question support. Students have learned the science concept, but they are still developing their explanations.',
    use: 'Students will compare their own explanation with an AI-generated explanation and identify what is accurate, unclear, or missing.',
    watch: ['Students need enough science understanding to notice inaccurate or incomplete output.','Access should not depend on using AI at home.','AI can support comparison and revision, but it should not grade the explanation.'],
    summary: ['Students can reach the learning goal through supported AI or non-AI pathways.','Core instruction happens before AI is introduced.','AI is used for comparison and questioning, not final decisions.','Students receive the supports they need to participate.','Students and teachers verify the output.'],
    supports: [['AI-supported scaffold','Generate comparison questions for two ecosystem explanations.'],['Non-AI equivalent','Use a teacher-created comparison chart or model response.'],['Teacher-led support','Conference with students using guided prompts and vocabulary support.'],['Learning goal','Students still explain ecosystem change in their own words.']],
    decisions: { access: [{text:'Assign the AI portion as homework',correct:false},{text:'Provide supported AI and non-AI pathways',correct:true}], readiness: [{text:'Teach the science concept before using AI',correct:true},{text:'Use AI to introduce the concept without instruction',correct:false}], toolfit: [{text:'Use AI for comparison and questioning',correct:true},{text:'Use AI to assign the final grade',correct:false}], support: [{text:'Provide vocabulary, read-aloud, and guided questions',correct:true},{text:'Give every student identical directions only',correct:false}], judgment: [{text:'Have students and the teacher verify the response',correct:true},{text:'Accept the AI response as the correct model',correct:false}] }
  },
  ela: {
    label: 'ELA',
    title: 'Grade 7 literary analysis',
    task: 'Students will write a paragraph explaining how a character changes over the course of a story.',
    knows: 'Some students can discuss character change orally but need support organizing ideas in writing. A few students need text-to-speech or sentence frames. Students have already read and discussed the story in class.',
    use: 'Students will compare their draft with an AI-generated sample and identify which explanation uses stronger evidence and reasoning.',
    watch: ['Students should analyze the text themselves before seeing AI-generated writing.','Support can help students organize thinking without replacing literary analysis.','AI should not produce the final paragraph for students.'],
    summary: ['Students first build understanding of the text through reading and discussion.','AI is used as a comparison model, not as the final student response.','Students have access to writing supports such as sentence frames or text-to-speech.','The teacher still evaluates the quality of evidence and reasoning.','Students explain how they revised their own work.'],
    supports: [['AI-supported scaffold','Offer sample revision questions about evidence and reasoning.'],['Non-AI equivalent','Use a teacher-created exemplar and revision checklist.'],['Teacher-led support','Provide sentence frames, conferencing, and oral rehearsal.'],['Learning goal','Students still produce and defend their own literary analysis.']],
    decisions: { access: [{text:'Require students to use the same AI tool at home',correct:false},{text:'Provide supported AI and non-AI comparison options',correct:true}], readiness: [{text:'Read and discuss the story before using AI',correct:true},{text:'Use AI to interpret the story before students read it',correct:false}], toolfit: [{text:'Use AI to compare explanations and discuss evidence',correct:true},{text:'Use AI to write each student\'s final paragraph',correct:false}], support: [{text:'Offer sentence frames, text-to-speech, and guided evidence prompts',correct:true},{text:'Remove supports so all students use AI in the same way',correct:false}], judgment: [{text:'Require students to defend their evidence choices',correct:true},{text:'Assume the AI explanation is the strongest one',correct:false}] }
  },
  math: {
    label: 'Math',
    title: 'Grade 5 fractions',
    task: 'Students will solve fraction comparison and fraction addition problems and explain their reasoning.',
    knows: 'Students have practiced the concept with visual models, but some still need manipulatives, step-by-step examples, or math language support. A few students work best when problems are read aloud.',
    use: 'Students will inspect an AI-worked example, decide whether the reasoning is correct, and revise any mistakes they find.',
    watch: ['Students need conceptual understanding before they can spot math errors in AI output.','Visual and language supports remain important even when AI is involved.','AI can show a worked example, but it should not determine mastery on its own.'],
    summary: ['Students learn the fraction concept before AI is introduced.','AI is used to inspect and revise worked examples rather than replace reasoning.','Students retain access to manipulatives, read-aloud, and guided practice.','The teacher verifies whether students truly understand the math process.','Access is built into class time, not left to home availability.'],
    supports: [['AI-supported scaffold','Generate an incorrect worked example for students to critique.'],['Non-AI equivalent','Use a teacher-created error-analysis problem.'],['Teacher-led support','Provide manipulatives, visual models, and guided questioning.'],['Learning goal','Students still solve and explain the mathematics themselves.']],
    decisions: { access: [{text:'Offer the review with or without AI support',correct:true},{text:'Tell students to try the AI activity only if they can at home',correct:false}], readiness: [{text:'Teach fraction models before using AI examples',correct:true},{text:'Let AI teach the procedure before students explore it',correct:false}], toolfit: [{text:'Use AI to critique worked examples',correct:true},{text:'Use AI output as proof of each student\'s mastery',correct:false}], support: [{text:'Keep manipulatives, read-aloud, and math language supports available',correct:true},{text:'Remove supports once AI is available',correct:false}], judgment: [{text:'Ask students to explain why the AI solution is correct or incorrect',correct:true},{text:'Accept the AI steps without checking reasoning',correct:false}] }
  },
  history: {
    label: 'History',
    title: 'Grade 8 source analysis',
    task: 'Students will analyze two historical sources and explain how each source reflects its point of view.',
    knows: 'Students can identify basic source information, but some need help distinguishing evidence from interpretation. A few students need reading support or guided note-taking.',
    use: 'Students will compare their own source analysis with an AI-generated response and identify what the AI missed, overstated, or misunderstood.',
    watch: ['Students need background knowledge before they can question historical claims made by AI.','AI may flatten perspective or context if students accept the output too quickly.','The task should strengthen sourcing and interpretation, not replace them.'],
    summary: ['Students examine sources first with teacher guidance.','AI is used to compare interpretations rather than produce the final answer.','Reading supports and structured note-taking remain available.','Students verify claims against the original sources.','The teacher remains responsible for evaluating historical reasoning.'],
    supports: [['AI-supported scaffold','Generate questions that compare two interpretations.'],['Non-AI equivalent','Use a source-analysis organizer or teacher-created comparison prompts.'],['Teacher-led support','Chunk sources, preview vocabulary, and model sourcing.'],['Learning goal','Students still interpret evidence and justify conclusions.']],
    decisions: { access: [{text:'Offer supervised AI and non-AI comparison options',correct:true},{text:'Require students to complete the AI portion outside of class',correct:false}], readiness: [{text:'Teach sourcing and context before using AI',correct:true},{text:'Let AI explain the sources before students read them',correct:false}], toolfit: [{text:'Use AI to compare interpretations of the sources',correct:true},{text:'Use AI to determine which source is trustworthy',correct:false}], support: [{text:'Provide guided notes, vocabulary help, and chunked sources',correct:true},{text:'Remove supports so every student uses the same process',correct:false}], judgment: [{text:'Have students justify their conclusions with source evidence',correct:true},{text:'Accept the AI interpretation without source checking',correct:false}] }
  },
  library: {
    label: 'Library',
    title: 'Library research support',
    task: 'Students will gather information on a research topic and organize notes from teacher-approved sources.',
    knows: 'Some students need help narrowing a topic, selecting keywords, reading informational text, or organizing notes. Students still need to evaluate sources and keep track of where information came from.',
    use: 'Students may use AI to generate search terms, suggest note categories, or help organize questions after they have begun working with teacher-approved sources.',
    watch: ['Students should work with real sources rather than relying on AI to provide the research for them.','AI can support organization and brainstorming, but it may invent facts or weak sources.','The goal is to strengthen research habits, not replace source evaluation.'],
    summary: ['Students begin with teacher-approved sources and a clear research task.','AI is used to support brainstorming, note organization, or question generation.','Keyword lists, note templates, and teacher conferencing remain available.','Students track where information came from and verify important details.','The teacher evaluates source use, note quality, and student understanding.'],
    supports: [['AI-supported scaffold','Suggest search terms or categories for organizing notes.'],['Non-AI equivalent','Use a keyword bank, research organizer, or topic map.'],['Teacher-led support','Conference on topic narrowing and source selection.'],['Learning goal','Students still locate, evaluate, and use real sources.']],
    decisions: { access: [{text:'Offer AI as an optional support alongside library tools',correct:true},{text:'Require students to use AI for all research planning',correct:false}], readiness: [{text:'Teach keywords and source evaluation before using AI',correct:true},{text:'Let AI choose the sources before students learn the process',correct:false}], toolfit: [{text:'Use AI to generate search terms or organize notes',correct:true},{text:'Use AI as the main source of research information',correct:false}], support: [{text:'Keep note templates, source lists, and teacher guidance available',correct:true},{text:'Remove research supports because AI can do the planning',correct:false}], judgment: [{text:'Ask students to show their sources and explain what they found',correct:true},{text:'Assume the AI summary is accurate without checking',correct:false}] }
  },
  technology: {
    label: 'STEM',
    title: 'STEM design challenge',
    task: 'Students will design, test, and improve a solution to a classroom engineering challenge.',
    knows: 'Students have learned the design process, but some need visual directions, material choices, step-by-step planning, or teacher conferencing. Students should make and test their own design decisions.',
    use: 'Students may use AI to generate questions, organize test results, or suggest possible revisions after they have built and tested an initial design.',
    watch: ['Students need direct experience building and testing before using AI suggestions.','AI can support brainstorming and organization, but it cannot observe the actual design or replace testing.','The goal is to strengthen the design process, not outsource student decision-making.'],
    summary: ['Students build and test an initial design before using AI.','AI is used to organize evidence or suggest revisions rather than create the final design.','Students can use visual directions, material guides, checklists, or read-aloud support.','Students verify suggestions through hands-on testing.','The teacher evaluates the design process and student reasoning.'],
    supports: [['AI-supported scaffold','Generate revision questions from recorded test results.'],['Non-AI equivalent','Use a design-review checklist or peer feedback protocol.'],['Teacher-led support','Provide material choices, visual steps, and conferencing.'],['Learning goal','Students still build, test, and revise their own design.']],
    decisions: { access: [{text:'Offer an AI example or teacher-created example',correct:true},{text:'Require AI brainstorming outside of class',correct:false}], readiness: [{text:'Build and test before asking AI for revisions',correct:true},{text:'Use AI to design the solution before students begin',correct:false}], toolfit: [{text:'Use AI to organize test results or revision questions',correct:true},{text:'Use AI to determine whether the design is successful',correct:false}], support: [{text:'Offer visual steps, material choices, and guided prompts',correct:true},{text:'Require every student to use AI without other supports',correct:false}], judgment: [{text:'Test the design and explain which revisions worked',correct:true},{text:'Assume the AI suggestion will improve the design',correct:false}] }
  },
  art: {
    label: 'Art',
    title: 'Grade 6 visual composition',
    task: 'Students will create an original composition that communicates a mood through color, shape, and placement.',
    knows: 'Students have explored the visual elements in class. Some need vocabulary support, visual examples, chunked planning, or help explaining artistic choices. The final artwork and creative decisions should remain the student\'s own.',
    use: 'Students may use AI to generate planning questions, compare descriptions of mood, or organize an artist statement after beginning their own work.',
    watch: ['Students should explore materials and make initial creative choices before using AI support.','AI can scaffold vocabulary or reflection without generating the final artwork.','The teacher should evaluate the student\'s process, decisions, and explanation.'],
    summary: ['Students begin with their own ideas, sketches, and material exploration.','AI is optional and used for vocabulary, planning questions, or reflection.','Visual examples, word banks, and teacher conferencing remain available without AI.','Students explain how their artistic choices communicate meaning.','The teacher evaluates the student\'s process and original work.'],
    supports: [['AI-supported scaffold','Generate planning questions or vocabulary for an artist statement.'],['Non-AI equivalent','Use visual examples, word banks, and reflection prompts.'],['Teacher-led support','Conference on materials, choices, and meaning.'],['Learning goal','Students still create and explain original artwork.']],
    decisions: { access: [{text:'Offer AI as one optional planning support',correct:true},{text:'Require AI before students can begin the project',correct:false}], readiness: [{text:'Explore materials and visual elements before using AI',correct:true},{text:'Use AI to choose the concept before students experiment',correct:false}], toolfit: [{text:'Use AI for vocabulary, questions, or artist-statement planning',correct:true},{text:'Use AI to generate the final student artwork',correct:false}], support: [{text:'Keep visual examples, word banks, and teacher conferencing available',correct:true},{text:'Replace classroom supports with a single AI tool',correct:false}], judgment: [{text:'Ask students to explain their own creative decisions',correct:true},{text:'Treat the AI-generated option as the strongest design',correct:false}] }
  },
  health: {
    label: 'Health',
    title: 'Middle school wellness information',
    task: 'Students will evaluate a short wellness claim and explain whether it is supported by reliable health information.',
    knows: 'Students are learning to distinguish fact from opinion, and some need help reading informational text or identifying trustworthy sources. The topic should stay general and avoid personal student disclosures.',
    use: 'Students will compare an AI-generated response with a reliable source and identify what needs verification, revision, or caution.',
    watch: ['Health topics require careful source-checking and should avoid personal or sensitive student information.','Students need support recognizing oversimplified or unsupported health claims.','AI can assist comparison, but it should not provide individualized advice.'],
    summary: ['Students work with general health content rather than personal situations.','AI is used to compare claims against reliable sources.','Reading support and source evaluation scaffolds remain available.','Students practice verifying information before accepting it.','The teacher remains responsible for framing and evaluating the task.'],
    supports: [['AI-supported scaffold','Generate verification questions for a general wellness claim.'],['Non-AI equivalent','Use a teacher-created claim-checking guide and source list.'],['Teacher-led support','Model how to compare claims with reliable information.'],['Learning goal','Students still evaluate the claim using approved sources.']],
    decisions: { access: [{text:'Offer an AI example or teacher-approved source example',correct:true},{text:'Ask students to seek AI wellness advice on their own devices',correct:false}], readiness: [{text:'Teach source evaluation before using AI responses',correct:true},{text:'Use AI health advice before students learn how to verify it',correct:false}], toolfit: [{text:'Use AI to compare claims with reliable health sources',correct:true},{text:'Use AI to give individualized health recommendations',correct:false}], support: [{text:'Provide source lists, reading supports, and discussion prompts',correct:true},{text:'Remove scaffolds because AI already explains the topic',correct:false}], judgment: [{text:'Require verification with teacher-approved sources',correct:true},{text:'Treat the AI response as expert health guidance',correct:false}] }
  }
};

const equityCategories = ['access','readiness','toolfit','support','judgment'];
let currentEquityScenario = 'science';

function initTeacherEquity() {
  buildEquitySelector();
  renderEquityScenario(currentEquityScenario);
}

function buildEquitySelector() {
  const selector = document.getElementById('equityScenarioSelector');
  if (!selector) return;
  selector.innerHTML = '';
  Object.entries(equityScenarios).forEach(([key, scenario]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'selector-btn' + (key === currentEquityScenario ? ' active' : '');
    btn.textContent = scenario.label;
    btn.addEventListener('click', () => {
      currentEquityScenario = key;
      selector.querySelectorAll('.selector-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEquityScenario(key);
    });
    selector.appendChild(btn);
  });
}

function renderEquityScenario(key) {
  const scenario = equityScenarios[key];
  document.getElementById('equityScenarioTitle').textContent = scenario.title;
  document.getElementById('equityScenarioTask').textContent = scenario.task;
  document.getElementById('equityScenarioKnows').textContent = scenario.knows;
  document.getElementById('equityScenarioUse').textContent = scenario.use;

  const watchList = document.getElementById('equityWatchList');
  watchList.innerHTML = '';
  scenario.watch.forEach(item => { const li = document.createElement('li'); li.textContent = item; watchList.appendChild(li); });

  const summaryList = document.getElementById('equitySummaryList');
  summaryList.innerHTML = '';
  scenario.summary.forEach(item => { const li = document.createElement('li'); li.textContent = item; summaryList.appendChild(li); });

  equityCategories.forEach(cat => renderEquityChoices(key, cat, scenario.decisions[cat]));
  renderEquitySupportPanel(scenario.supports);
  resetEquityPlan();
}

function renderEquitySupportPanel(items) {
  const grid = document.getElementById('equitySupportPanelGrid');
  if (!grid) return;
  grid.innerHTML = '';
  items.forEach(([label, text]) => {
    const box = document.createElement('div');
    box.className = 'support-option';
    box.innerHTML = `<strong>${label}</strong>${text}`;
    grid.appendChild(box);
  });
}

function renderEquityChoices(scenarioKey, category, choices) {
  const container = document.getElementById(`equity-choice-${category}`);
  if (!container) return;
  container.innerHTML = '';
  const scenarioIndex = Object.keys(equityScenarios).indexOf(scenarioKey);
  const categoryIndex = equityCategories.indexOf(category);
  const shouldReverse = (scenarioIndex + categoryIndex) % 2 === 0;
  const orderedChoices = shouldReverse ? [...choices].reverse() : [...choices];
  orderedChoices.forEach(choice => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-button ' + (choice.correct ? 'correct-choice' : 'incorrect-choice');
    btn.textContent = choice.text;
    btn.dataset.correct = choice.correct ? 'true' : 'false';
    btn.addEventListener('click', () => {
      container.querySelectorAll('.choice-button').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    container.appendChild(btn);
  });
}

function checkEquityPlan() {
  const feedback = document.getElementById('equityFeedback');
  const summary = document.getElementById('equitySummary');
  const allGroups = equityCategories.map(cat => document.getElementById(`equity-choice-${cat}`));
  const unanswered = allGroups.some(g => !g.querySelector('.choice-button.selected'));
  const correct = allGroups.every(g => g.querySelector('.choice-button.selected')?.dataset.correct === 'true');

  feedback.classList.remove('hidden', 'correct', 'incorrect');
  if (unanswered) {
    feedback.classList.add('incorrect');
    feedback.textContent = 'Choose one decision in each area.';
    summary.classList.add('hidden');
    document.getElementById('equitySupportPanel').classList.add('hidden');
    return;
  }
  if (correct) {
    feedback.classList.add('correct');
    feedback.textContent = 'This plan preserves access to the learning goal, uses AI only as an optional scaffold, supports student readiness, and keeps human judgment in charge.';
    summary.classList.remove('hidden');
    document.getElementById('equitySupportPanel').classList.remove('hidden');
    const completeBtn = document.getElementById('teacherEquityCompleteButton');
    if (completeBtn) completeBtn.disabled = false;
    checkTeacherEquityCompletion();
  } else {
    feedback.classList.add('incorrect');
    feedback.textContent = 'Review the plan. Look for access to the learning goal without required AI use, instruction before AI, appropriate supports, and teacher verification.';
    summary.classList.add('hidden');
    document.getElementById('equitySupportPanel').classList.add('hidden');
  }
}

function resetEquityPlan() {
  document.querySelectorAll('#teacherModulePanel .choice-button').forEach(b => b.classList.remove('selected'));
  const feedback = document.getElementById('equityFeedback');
  if (feedback) feedback.className = 'feedback hidden';
  const summary = document.getElementById('equitySummary');
  if (summary) summary.classList.add('hidden');
  const supportPanel = document.getElementById('equitySupportPanel');
  if (supportPanel) supportPanel.classList.add('hidden');
}

function checkTeacherEquityCompletion() {
  const completeBtn = document.getElementById('teacherEquityCompleteButton');
  if (completeBtn) completeBtn.disabled = false;
}

function completeTeacherEquityPractice() {
  const feedback = document.getElementById('quizFeedback') || document.getElementById('teacherQuizFeedback');
  if (feedback) {
    feedback.classList.remove('hidden');
    feedback.className = 'feedback correct';
    feedback.innerHTML = 'Module complete. You reviewed equity, access, and developmental fit for AI use.';
  }
  completeTeacherModule('teacher-equity-access', 100);
}

// Attach HTML to module
if (typeof teacherModules !== 'undefined') {
  const equityModule = teacherModules.find(m => m.id === 'teacher-equity-access');
  if (equityModule) {
    equityModule.extraHtml = teacherEquityResourceHtml;
    equityModule.activityType = 'custom';
  }
}

function toggleTeacherResourceCard(resourceId) {
  expandedTeacherResource = expandedTeacherResource === resourceId ? null : resourceId;
  const teacherLegendMount = document.getElementById("teacherAiReadyLegendMount");
  if (teacherLegendMount) teacherLegendMount.innerHTML = renderTeacherAiReadyLegend();

  renderTeacherModuleCards();
}


