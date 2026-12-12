// ============================================================================
// ARTISTS & AI SURVEY — EASY HAND-EDIT FILE
// ============================================================================
// Edit any text, questions, options, or settings below, then save.
// To test locally: double-click index.html in this folder.
// To publish changes live: double-click publish.bat (or commit & push to GitHub).
// ============================================================================

window.SURVEY_CONFIG = {
  // 1. SUBMISSION SETTINGS
  // Paste your free key from https://web3forms.com/#start (no account needed).
  // Leave blank to fall back to FormSubmit.
  web3formsAccessKey: "",
  emailSubject: "New Artist & AI Survey Response",

  // 2. HEADER & INTRO
  pageTitle: "Artists & AI Survey | From Heather",
  badges: [
    { text: "100% Anonymous", style: "green" },
    { text: "No login needed", style: "green" },
    { text: "~2 minutes", style: "warm" }
  ],
  heading: "Artists & AI: What actually helps?",
  lead: "I am building a small suite of studio and practice apps for artists, and I would love your honest take on where smart tech belongs (and where it does not).",
  introParagraphs: [
    "As both an artist and a tech hobbyist, I am more comfortable with tech than a lot of people. At this time, I do not think AI should replace artists, though I do think it might have useful applications to enhance our work.",
    "I respect all viewpoints on this and genuinely want to hear your honest opinion. No email or account is collected, and you can skip any question except the first one."
  ],

  // 3. THANK-YOU SCREEN & FOOTER
  thankYouHeading: "Response received!",
  thankYouMessage: "Thank you for filling out my survey so I can make apps artists love! -Heather",
  thankYouSubtext: "Your answers were sent anonymously. You can safely close this tab now.",
  footer: "No accounts, no cookies, no tracking. Built by Heather for artist friends.",

  // 4. QUESTIONS
  // Supported types:
  //   - "scale"    : 5-point horizontal scale on desktop, stacked cards on phone
  //   - "radio"    : single choice
  //   - "checkbox" : multi-select (optional: add maxSelect: 3)
  //   - "textarea" : open-ended text box (optional: add maxLength: 1000)
  //
  // Optional properties on any question:
  //   - section   : adds a section heading above this question
  //   - required  : true (makes answering required before submit)
  //   - hint      : helper text under the question
  //   - note      : { label: "...", placeholder: "..." } -> shows a note box after they pick an answer
  questions: [
    {
      id: "Q1_Behind_the_scenes_AI_comfort",
      section: "Part 1: Site utility (non-generative)",
      type: "scale",
      required: true,
      text: "If an artist app uses AI purely behind the scenes to improve the site experience (like smarter search, organizing your references, or summarizing your own notes) and never generates artwork, how comfortable are you using it?",
      hint: "Required. Pick one option.",
      options: [
        "Very comfortable",
        "Somewhat comfortable",
        "Neutral / unsure",
        "Somewhat uncomfortable",
        "Completely opposed"
      ],
      note: {
        label: "Optional note",
        placeholder: "Any nuance or extra thoughts?"
      }
    },
    {
      id: "Q2_Acceptable_AI_uses",
      type: "checkbox",
      text: "Which of these AI uses in an artist app feel acceptable to you?",
      hint: "Select all that apply.",
      options: [
        "Site utility (search, auto-tagging, organizing my own files)",
        "Analyzing reference photos (value maps, color palettes, composition guides)",
        "Written critique or study tips on my work-in-progress",
        "Text-only idea or prompt brainstorming (no image generation)",
        "None. I prefer zero AI anywhere in my art tools"
      ],
      note: {
        label: "Other uses or notes (optional)",
        placeholder: "Anything else you would add?"
      }
    },
    {
      id: "Q3_Opt_in_preference",
      type: "radio",
      text: "If an app includes non-generative AI helpers, how would you want them presented?",
      hint: "Pick one option.",
      options: [
        "On by default if they are genuinely helpful",
        "Off by default, with a clear toggle to opt in",
        "Hidden in settings unless I go looking for them",
        "I would not use an app that includes AI features at all"
      ]
    },
    {
      id: "Q4_Analytical_study_tools",
      section: "Part 2: Art study & practice tools",
      type: "scale",
      text: "How do you feel about AI powering analytical tools on your own reference photos, such as isolating value shapes (notans), finding focal points, or extracting color harmonies?",
      hint: "Pick one option.",
      options: [
        "Love it",
        "Sounds useful",
        "Neutral / unsure",
        "Rather avoid it",
        "Hard no"
      ],
      note: {
        label: "Optional note",
        placeholder: "Any specific study tools you like or dislike?"
      }
    },
    {
      id: "Q5_AI_vs_traditional_algorithms",
      type: "radio",
      text: "For a tool that helps you see values, proportions, or color relationships in a reference, does it matter whether it uses traditional math/filters vs. an AI model?",
      hint: "Pick one option.",
      options: [
        "Yes, I strongly prefer non-AI algorithms even if they are less accurate",
        "Somewhat, I prefer non-AI unless AI makes the tool noticeably better",
        "No, as long as it is not generating art, I just care that it works well",
        "Depends on how my uploaded images are handled"
      ],
      note: {
        label: "Optional note",
        placeholder: "Care to explain why?"
      }
    },
    {
      id: "Q6_Most_helpful_features",
      type: "checkbox",
      maxSelect: 3,
      text: "Which non-generative smart tools would actually save you time or help you improve?",
      hint: "Pick up to 3 options.",
      options: [
        "Value and lighting breakdown of reference photos",
        "Color-mixing or palette suggestions",
        "Auto-organizing and searching my reference library or sketchbook photos",
        "Personalized practice exercises or study plans",
        "Optional, private critique on composition or values",
        "None of these interest me"
      ],
      note: {
        label: "Other tool ideas or notes (optional)",
        placeholder: "Any other helpful tool you wish existed?"
      }
    },
    {
      id: "Q7_Private_WIP_feedback",
      type: "radio",
      text: "Would you ever use an optional, private AI tool to spot technical issues in your work-in-progress (like flat values, tangents, or proportions)?",
      hint: "Pick one option.",
      options: [
        "Yes, I would like a low-pressure second pair of eyes",
        "Maybe, only if it is strictly private and never used for training",
        "Probably not. I only want feedback from humans",
        "Definitely not"
      ],
      note: {
        label: "Optional note",
        placeholder: "Any thoughts on private feedback tools?"
      }
    },
    {
      id: "Q8_What_builds_trust",
      section: "Part 3: Trust, privacy & branding",
      type: "checkbox",
      text: "What would make you feel safe using an artist app that includes AI utilities?",
      hint: "Select all that apply.",
      options: [
        "A clear guarantee my artwork and uploads are never used to train AI",
        "Local/on-device or ephemeral processing (nothing stored)",
        "Clear labeling showing which features use AI and which do not",
        "Zero generative image features anywhere in the app",
        "Knowing the app was built by a fellow artist"
      ],
      note: {
        label: "Anything else that builds trust? (optional)",
        placeholder: "Add any other trust factors..."
      }
    },
    {
      id: "Q9_Dealbreakers",
      type: "checkbox",
      text: "Which of these would make you immediately skip an artist app?",
      hint: "Select all that apply.",
      options: [
        "Any AI image generation built into the app",
        "AI features enabled without my permission",
        "Unclear privacy policy around uploaded art",
        "Heavy \"AI-powered\" marketing or branding",
        "Any AI integration at all, regardless of purpose"
      ],
      note: {
        label: "Other dealbreakers or notes (optional)",
        placeholder: "Anything else that is a hard no?"
      }
    },
    {
      id: "Q10_Reaction_to_AI_label",
      type: "radio",
      text: "When you see \"AI-powered\" on a helpful utility feature (like reference search or value analysis), how does it affect your willingness to try the app?",
      hint: "Pick one option.",
      options: [
        "Makes me more interested",
        "Neutral, depends on what it actually does",
        "Makes me cautious until I verify it is not generating art",
        "Makes me immediately close the tab"
      ]
    },
    {
      id: "Q11_Primary_art_practice",
      section: "Part 4: About your art & final thoughts",
      type: "radio",
      text: "What best describes your primary art practice?",
      hint: "Pick one option.",
      options: [
        "Traditional (paint, pencil, ink, pastel, etc.)",
        "Digital illustration or painting",
        "Mixed media or sketching",
        "Photography, collage, or other",
        "Hobbyist or currently learning"
      ],
      note: {
        label: "Other medium or note (optional)",
        placeholder: "E.g. watercolor, ceramics, fiber arts..."
      }
    },
    {
      id: "Q12_Open_ended_thoughts",
      type: "textarea",
      maxLength: 1000,
      text: "In a sentence or two: what is your biggest \"yes please\" or \"hard no\" when it comes to AI or smart tech in artist tools?",
      hint: "Optional. Up to 1,000 characters.",
      placeholder: "Share anything on your mind..."
    }
  ]
};
