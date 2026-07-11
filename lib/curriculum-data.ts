import { Subject, SubjectInfo, Worksheet, Game, LessonPlan, Milestone } from "@/types/curriculum";

export const SUBJECTS: SubjectInfo[] = [
  { id: "math", label: "Mathematics", icon: "calculator", color: "from-blue-500 to-blue-600", description: "Numbers, operations, geometry, and problem-solving", gradeRange: "K-8" },
  { id: "reading", label: "Reading & Phonics", icon: "book-open", color: "from-emerald-500 to-emerald-600", description: "Literacy, comprehension, vocabulary, and phonics", gradeRange: "K-8" },
  { id: "science", label: "Science", icon: "flask", color: "from-violet-500 to-violet-600", description: "Earth, life, and physical sciences through exploration", gradeRange: "K-8" },
  { id: "history", label: "History & Social Studies", icon: "globe", color: "from-amber-500 to-amber-600", description: "World history, civics, geography, and culture", gradeRange: "1-8" },
  { id: "writing", label: "Writing & Grammar", icon: "pen-tool", color: "from-rose-500 to-rose-600", description: "Composition, grammar, spelling, and handwriting", gradeRange: "K-8" },
  { id: "art", label: "Art & Creativity", icon: "palette", color: "from-pink-500 to-pink-600", description: "Drawing, painting, crafts, and creative expression", gradeRange: "K-8" },
  { id: "music", label: "Music", icon: "music", color: "from-indigo-500 to-indigo-600", description: "Rhythm, instruments, singing, and music theory", gradeRange: "K-8" },
];

export const WORKSHEETS: Worksheet[] = [
  { id: "w1", title: "Addition & Subtraction within 20", subject: "math", grade: "1-2", description: "Practice basic addition and subtraction facts with fun number bonds and word problems.", difficulty: "beginner", pageCount: 4, topics: ["addition", "subtraction", "number bonds"] },
  { id: "w2", title: "Multiplication Tables 1-12", subject: "math", grade: "3-4", description: "Master multiplication facts with timed drills, arrays, and skip-counting exercises.", difficulty: "intermediate", pageCount: 6, topics: ["multiplication", "times tables", "arrays"] },
  { id: "w3", title: "Fraction Fundamentals", subject: "math", grade: "4-5", description: "Understand fractions through visual models, equivalence, and simple operations.", difficulty: "intermediate", pageCount: 5, topics: ["fractions", "equivalence", "visual models"] },
  { id: "w4", title: "Geometry: Shapes & Angles", subject: "math", grade: "3-5", description: "Identify 2D and 3D shapes, measure angles, and explore symmetry.", difficulty: "intermediate", pageCount: 4, topics: ["geometry", "angles", "shapes", "symmetry"] },
  { id: "w5", title: "Phonics: Blends & Digraphs", subject: "reading", grade: "K-1", description: "Practice consonant blends, digraphs, and word families with picture matching.", difficulty: "beginner", pageCount: 5, topics: ["phonics", "blends", "digraphs", "word families"] },
  { id: "w6", title: "Reading Comprehension: Story Elements", subject: "reading", grade: "2-3", description: "Read short passages and identify characters, setting, plot, and main idea.", difficulty: "intermediate", pageCount: 4, topics: ["comprehension", "story elements", "reading passages"] },
  { id: "w7", title: "Vocabulary Builder: Context Clues", subject: "reading", grade: "4-5", description: "Use context clues to determine the meaning of unfamiliar words in passages.", difficulty: "advanced", pageCount: 4, topics: ["vocabulary", "context clues", "reading"] },
  { id: "w8", title: "Life Science: Plants & Animals", subject: "science", grade: "1-3", description: "Explore plant life cycles, animal habitats, and basic classification.", difficulty: "beginner", pageCount: 6, topics: ["plants", "animals", "life cycles", "habitats"] },
  { id: "w9", title: "Earth Science: Weather & Climate", subject: "science", grade: "3-5", description: "Learn about weather patterns, the water cycle, and climate zones.", difficulty: "intermediate", pageCount: 5, topics: ["weather", "water cycle", "climate", "seasons"] },
  { id: "w10", title: "Handwriting Practice: Letters A-Z", subject: "writing", grade: "K-1", description: "Trace and write uppercase and lowercase letters with guided practice.", difficulty: "beginner", pageCount: 26, topics: ["handwriting", "letter formation", "fine motor"] },
  { id: "w11", title: "Creative Writing: Story Starters", subject: "writing", grade: "2-4", description: "Finish the story with imaginative prompts that build narrative skills.", difficulty: "intermediate", pageCount: 4, topics: ["creative writing", "storytelling", "narrative"] },
  { id: "w12", title: "American History: Founding Fathers", subject: "history", grade: "4-6", description: "Learn about the Declaration of Independence, Constitution, and key founders.", difficulty: "advanced", pageCount: 6, topics: ["American Revolution", "Founding Fathers", "Constitution"] },
  { id: "w13", title: "World Geography: Continents & Oceans", subject: "history", grade: "2-4", description: "Identify continents, oceans, and major landmarks on world maps.", difficulty: "beginner", pageCount: 4, topics: ["geography", "continents", "oceans", "maps"] },
  { id: "w14", title: "Color Theory & Mixing", subject: "art", grade: "1-5", description: "Explore primary, secondary, and tertiary colors through hands-on mixing activities.", difficulty: "beginner", pageCount: 3, topics: ["color theory", "mixing", "primary colors"] },
  { id: "w15", title: "Introduction to Musical Notes", subject: "music", grade: "2-5", description: "Learn to read notes on the staff, rhythm values, and basic sight-reading.", difficulty: "intermediate", pageCount: 5, topics: ["music theory", "notes", "rhythm", "sight-reading"] },
];

export const GAMES: Game[] = [
  { id: "g1", title: "Math Mountain", subject: "math", grade: "1-3", description: "Climb the mountain by solving addition and subtraction problems. Each correct answer helps you ascend!", type: "quiz", duration: "10 min", skills: ["mental math", "addition", "subtraction"] },
  { id: "g2", title: "Fraction Forest", subject: "math", grade: "3-5", description: "Explore a magical forest while matching fractions, decimals, and visual representations.", type: "interactive", duration: "15 min", skills: ["fractions", "decimals", "visual recognition"] },
  { id: "g3", title: "Word Wizard", subject: "reading", grade: "K-2", description: "Cast spelling spells by arranging letters to form words. Builds phonics and spelling skills.", type: "puzzle", duration: "10 min", skills: ["spelling", "phonics", "letter recognition"] },
  { id: "g4", title: "Story Quest", subject: "reading", grade: "2-4", description: "An interactive reading adventure where choices shape the story. Tests comprehension.", type: "interactive", duration: "20 min", skills: ["reading comprehension", "decision making", "vocabulary"] },
  { id: "g5", title: "Science Lab Dash", subject: "science", grade: "3-5", description: "Race through the lab identifying scientific tools, processes, and fun facts.", type: "quiz", duration: "10 min", skills: ["science vocabulary", "lab safety", "observation"] },
  { id: "g6", title: "Planet Explorer", subject: "science", grade: "1-3", description: "Travel through the solar system learning fun facts about each planet.", type: "interactive", duration: "15 min", skills: ["solar system", "planets", "space"] },
  { id: "g7", title: "History Heroes", subject: "history", grade: "3-6", description: "Match historical figures to their achievements in this fast-paced card game.", type: "flashcard", duration: "10 min", skills: ["historical knowledge", "memory", "matching"] },
  { id: "g8", title: "Geo Genius", subject: "history", grade: "2-5", description: "Pin countries, capitals, and landmarks on an interactive world map.", type: "interactive", duration: "15 min", skills: ["geography", "map skills", "capitals"] },
  { id: "g9", title: "Grammar Galaxy", subject: "writing", grade: "2-4", description: "Navigate through space by identifying nouns, verbs, adjectives, and more.", type: "quiz", duration: "10 min", skills: ["parts of speech", "grammar", "sentence structure"] },
  { id: "g10", title: "Art Studio", subject: "art", grade: "K-5", description: "Create digital masterpieces with virtual brushes, colors, and stamps.", type: "interactive", duration: "20 min", skills: ["creativity", "color mixing", "fine motor"] },
  { id: "g11", title: "Rhythm Rally", subject: "music", grade: "1-4", description: "Clap along to rhythm patterns and identify musical instruments by sound.", type: "puzzle", duration: "10 min", skills: ["rhythm", "instrument recognition", "listening"] },
  { id: "g12", title: "Multiplication Bingo", subject: "math", grade: "3-5", description: "Classic bingo with a twist — solve multiplication problems to mark your card.", type: "quiz", duration: "15 min", skills: ["multiplication", "speed", "recall"] },
];

export const LESSON_PLANS: LessonPlan[] = [
  {
    id: "lp1", title: "Introduction to Fractions", subject: "math", grade: "3-4", duration: "45 min",
    description: "A hands-on lesson introducing fractions using visual models and real-world examples.",
    objectives: ["Understand that fractions represent parts of a whole", "Identify numerator and denominator", "Compare fractions with like denominators", "Represent fractions using visual models"],
    materials: ["Fraction circles or paper plates", "Colored pencils or markers", "Worksheet: Fraction Fundamentals", "Play-doh or clay (optional)"],
    steps: [
      { order: 1, title: "Hook: Pizza Time!", description: "Show a pizza divided into slices. Ask: 'If I eat 1 slice out of 8, how much did I eat?' Introduce the idea of parts of a whole.", duration: "5 min" },
      { order: 2, title: "Direct Instruction", description: "Define fractions: numerator (top) = parts we have, denominator (bottom) = total parts. Draw examples on the board/paper.", duration: "10 min" },
      { order: 3, title: "Hands-On Activity", description: "Give each child fraction circles or paper plates. Have them fold/cut to show 1/2, 1/4, and 1/8. Color each piece a different color.", duration: "15 min" },
      { order: 4, title: "Guided Practice", description: "Complete the Fraction Fundamentals worksheet together. Work through the first 3 problems as a team.", duration: "10 min" },
      { order: 5, title: "Check for Understanding", description: "Quick quiz: hold up fraction cards, have the child write the fraction on a whiteboard. Review any missed ones.", duration: "5 min" },
    ],
    assessment: "Child can correctly identify and write fractions for 4 out of 5 visual models on the exit ticket.",
  },
  {
    id: "lp2", title: "Phonics: Blends Bootcamp", subject: "reading", grade: "K-1", duration: "30 min",
    description: "An energetic lesson introducing consonant blends (bl, br, cl, cr, dr, fr, gr, pl, pr, tr) through movement and games.",
    objectives: ["Identify and pronounce common consonant blends", "Blend individual sounds to read words", "Sort words by their beginning blend"],
    materials: ["Blends flashcards", "Whiteboard and markers", "Worksheet: Phonics Blends & Digraphs", "Small objects or picture cards"],
    steps: [
      { order: 1, title: "Sound Warm-Up", description: "Sing the alphabet song, then practice individual consonant sounds. Ask: 'What sound does B make? What about L? Now let's put them together — BL!'", duration: "5 min" },
      { order: 2, title: "Introduce Blends", description: "Show flashcards for bl, br, cl, cr. Say each blend slowly, have child repeat. Give example words: blue, bread, clock, crab.", duration: "8 min" },
      { order: 3, title: "Blend Sorting Game", description: "Place picture cards around the room. Call out a blend — the child runs to find a picture that starts with that blend.", duration: "10 min" },
      { order: 4, title: "Worksheet Practice", description: "Complete the Phonics Blends worksheet. Help the child sound out each word before writing.", duration: "7 min" },
    ],
    assessment: "Child can correctly identify and pronounce at least 6 out of 8 common blends when shown flashcards.",
  },
  {
    id: "lp3", title: "Plant Life Cycles", subject: "science", grade: "1-3", duration: "40 min",
    description: "Explore how plants grow from seeds to full plants through observation, diagrams, and a hands-on planting activity.",
    objectives: ["Describe the stages of a plant's life cycle", "Identify what plants need to grow", "Plant and care for a seed", "Record observations in a journal"],
    materials: ["Bean seeds (quick-growing)", "Small pots or cups with soil", "Water spray bottle", "Worksheet: Life Science Plants & Animals", "Magnifying glass", "Journal or notebook"],
    steps: [
      { order: 1, title: "Wonder Question", description: "Hold up a bean seed. Ask: 'How can this tiny thing become a huge plant? What does it need?' Write down predictions.", duration: "5 min" },
      { order: 2, title: "Life Cycle Diagram", description: "Draw and label the 4 stages: seed → sprout → seedling → adult plant. Have the child copy and color the diagram.", duration: "10 min" },
      { order: 3, title: "Planting Activity", description: "Help the child plant a bean seed in a clear cup (against the side so they can see roots grow). Water it and place in sunlight.", duration: "10 min" },
      { order: 4, title: "Observation Journal", description: "Create a 'Plant Tracker' page. Draw what the seed looks like today. Write: 'Day 1 — I planted my seed. It needs sun and water.'", duration: "10 min" },
      { order: 5, title: "Wrap-Up", description: "Review the life cycle. Ask: 'What will happen first? Then what?' Set a daily watering schedule.", duration: "5 min" },
    ],
    assessment: "Child can sequence the 4 stages of a plant life cycle correctly and explain two things plants need to grow.",
  },
  {
    id: "lp4", title: "Creative Storytelling", subject: "writing", grade: "2-4", duration: "45 min",
    description: "Unlock imagination through story structure — characters, setting, problem, and solution — culminating in an original short story.",
    objectives: ["Identify the key elements of a story", "Create a unique character and setting", "Write a story with a clear beginning, middle, and end", "Use descriptive language"],
    materials: ["Story starter cards", "Blank paper or journal", "Pencils and colored pencils", "Worksheet: Creative Writing Story Starters", "Stickers or stamps for illustration"],
    steps: [
      { order: 1, title: "Story Circle", description: "Read a very short story aloud. Ask: 'Who was in it? Where did it happen? What went wrong? How did it end?' List the four elements.", duration: "8 min" },
      { order: 2, title: "Character Creator", description: "Have the child invent a character. Draw them, give them a name, a special power or talent, and one funny habit.", duration: "10 min" },
      { order: 3, title: "Setting & Problem", description: "Choose a setting from the story starter cards. Decide: what problem does the character face? Brainstorm 3 possible solutions.", duration: "10 min" },
      { order: 4, title: "Write the Story", description: "Using the Story Starters worksheet, write the story: beginning (introduce character + setting), middle (the problem), end (how it's solved).", duration: "12 min" },
      { order: 5, title: "Author's Chair", description: "Have the child read their story aloud. Celebrate with a 'Published Author' sticker. Ask one 'I wonder' question.", duration: "5 min" },
    ],
    assessment: "Child's story includes at least 3 of 4 story elements (character, setting, problem, solution) and has a clear beginning, middle, and end.",
  },
  {
    id: "lp5", title: "American Revolution: Causes & Effects", subject: "history", grade: "4-6", duration: "50 min",
    description: "Explore the key events that led to the American Revolution and its lasting impact on the United States.",
    objectives: ["Identify 3 major causes of the American Revolution", "Understand the role of key figures", "Explain how the Revolution shaped American government", "Analyze primary source excerpts"],
    materials: ["Timeline handout", "Primary source excerpts (Declaration of Independence)", "Worksheet: American History Founding Fathers", "Map of the 13 colonies"],
    steps: [
      { order: 1, title: "Timeline Introduction", description: "Present a visual timeline from 1765-1783. Key events: Stamp Act, Boston Tea Party, Declaration, Battle of Yorktown.", duration: "10 min" },
      { order: 2, title: "Causes Discussion", description: "Discuss 'taxation without representation.' Ask: 'How would you feel if someone made rules for you but you had no say?'", duration: "10 min" },
      { order: 3, title: "Founding Fathers", description: "Introduce Washington, Jefferson, Franklin, Adams. Read short biographies. Child picks one to research further.", duration: "12 min" },
      { order: 4, title: "Primary Source Analysis", description: "Read the opening of the Declaration of Independence together. Discuss: 'What does it say about rights?'", duration: "10 min" },
      { order: 5, title: "Worksheet & Review", description: "Complete the Founding Fathers worksheet. Review: name 3 causes and 2 effects of the Revolution.", duration: "8 min" },
    ],
    assessment: "Child can list 3 causes of the American Revolution and explain the concept of 'taxation without representation' in their own words.",
  },
];

export const MILESTONES: Milestone[] = [
  { id: "m1", subject: "math", title: "Mastered addition & subtraction within 20", completed: false, grade: "1-2" },
  { id: "m2", subject: "math", title: "Completed multiplication tables 1-12", completed: false, grade: "3-4" },
  { id: "m3", subject: "reading", title: "Read 10 beginner books independently", completed: false, grade: "K-1" },
  { id: "m4", subject: "reading", title: "Mastered all consonant blends", completed: false, grade: "K-1" },
  { id: "m5", subject: "science", title: "Completed plant life cycle experiment", completed: false, grade: "1-3" },
  { id: "m6", subject: "writing", title: "Wrote first 3-paragraph story", completed: false, grade: "2-4" },
  { id: "m7", subject: "history", title: "Memorized all 50 states & capitals", completed: false, grade: "3-5" },
  { id: "m8", subject: "art", title: "Completed color wheel project", completed: false, grade: "1-5" },
  { id: "m9", subject: "music", title: "Can read notes on the treble staff", completed: false, grade: "2-5" },
  { id: "m10", subject: "math", title: "Understood fraction equivalence", completed: false, grade: "3-4" },
];

export function getSubject(id: Subject): SubjectInfo | undefined {
  return SUBJECTS.find(s => s.id === id);
}

export function getWorksheetsBySubject(subject: Subject): Worksheet[] {
  return WORKSHEETS.filter(w => w.subject === subject);
}

export function getGamesBySubject(subject: Subject): Game[] {
  return GAMES.filter(g => g.subject === subject);
}

export function getLessonPlansBySubject(subject: Subject): LessonPlan[] {
  return LESSON_PLANS.filter(lp => lp.subject === subject);
}

export function getMilestonesBySubject(subject: Subject): Milestone[] {
  return MILESTONES.filter(m => m.subject === subject);
}
