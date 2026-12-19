// EVERY word participants see, in English and Thai.
// Kept in one file so the two languages can be checked side by side, and so
// the task means the same thing in both (fair comparison).
//
// Rules:
// - Same playful tone in both experiences, and in both languages.
// - Only the words change. Saved data stays in English (e.g. a cuisine filter
//   is recorded as "Northern Thai" in either language).
// - The Thai was translated by the agent; key lines reviewed and edited by the owner (2026-12-19).

import type { CuisineLabel } from "@/types/restaurant";
import type { Experience } from "@/features/study/storage";

const money = (n: number) => `฿${n.toLocaleString("en-US")}`;

const en = {
  common: {
    tagline: "the eternal question",
    loading: "Loading…",
    nothingTitle: "Nothing to continue here",
    nothingText: "Please open the link you were given to start the test.",
  },
  welcome: {
    participant: (id: string) => `Participant ${id}`,
    title: "Hey bestie 👋 welcome to Kinrai",
    intro:
      "Kinrai is an early prototype that helps people in Bangkok pick where to eat, because “anything is fine” is never actually fine. You'll try two versions, one after the other.",
    noWrong:
      "No wrong answers. We're testing the app, not you. Be brutally honest, it can take it (probably).",
    // PLACEHOLDER wording: what participants must be told about data is still
    // an open decision (AGENTS.md section 12).
    recordTitle: "What we record (no cap)",
    recordText:
      "Your participant number, what you tap, and how long each part takes. NOT your name, contacts or location. We're nosy, not creepy. Restaurant info comes from a list made for this test and might be a bit out of date.",
    start: "Let's gooo",
    brokenTitle: "This link is broken 💀",
    brokenText: "Ask whoever sent it for a fresh one.",
  },
  experienceNames: { randomizer: "Randomizer", discovery: "Discovery" } as Record<Experience, string>,
  task: {
    text: "You're hungry and still haven't decided where to eat (life, huh). Find a place you'd actually go to right now. Every place shown is fair game, getting there is not a problem.",
    ariaLabel: "Your task",
    giveUp: "Nothing works for me, I give up 🏳️",
  },
  intro: {
    mission: "Your mission",
    howTitle: "How this works",
    howTo: {
      randomizer: [
        "Tell it what you're craving, or hit “Surprise me” and let fate decide.",
        "It shows one place at a time. Not feeling it? Tap “Nah, next one” as many times as you want.",
        "Found the one? Tap “Let's go here”.",
      ],
      discovery: [
        "Search, filter and scroll through all the places.",
        "Tap any place to see the details: menu, what people like, and heads-ups.",
        "Found the one? Tap “Let's go here”.",
      ],
    } as Record<Experience, string[]>,
    giveUpHint:
      "If nothing looks good, tap “Nothing works for me, I give up”. Zero judgement, that's useful for us too.",
    knowsQuestion: "Be honest: right now, do you already know what you're craving?",
    // The values (yes / kind_of / no) are what gets recorded, in any language.
    knowsOptions: [
      { value: "yes", label: "Yep, I know" },
      { value: "kind_of", label: "Kinda" },
      { value: "no", label: "No clue 🫠" },
    ],
    startPart: (n: number) => `Start part ${n} 🚀`,
  },
  progress: {
    part: (n: number) => `Part ${n} of 2`,
    partDone: (n: number) => `Part ${n} of 2 done`,
  },
  rate: {
    title: "Quick vibe check",
    question: "How sure are you about the place you just picked?",
    low: "1 = not sure at all",
    high: "5 = 100% sure",
    skip: "Skip this one",
    toPart2: "On to part 2 →",
    finish: "Done ✅",
  },
  done: {
    title: "That's a wrap, you ate! 🙏",
    text: "Thank you, you're all done. If someone is running this session with you, tell them you've finished. Otherwise you can close this page.",
  },
  filters: {
    cuisineLegend: "What are you craving?",
    budgetLegend: "How much are you spending? (per person)",
    anyCuisine: "Any",
    anyBudget: "Any",
    upTo: (n: number) => `Up to ${money(n)}`,
  },
  randomizer: {
    intro: "Tell us what you're craving and we'll pick for you. Or let the dice decide, no pressure.",
    surprise: "Surprise me (YOLO)",
    orPick: "or pick yourself",
    findFood: "Find me food",
    howAbout: "How about this one? 👀",
    tapCard: "Tap the card for the full details",
    letsGo: "Let's go here",
    nextOne: "Nah, next one",
    changePicks: "Change my picks",
    noMatchTitle: "Nothing matches 😭",
    noMatchText: "Try a different cuisine or budget.",
    seenAllTitle: (n: number) => `You've seen all ${n} ${n === 1 ? "match" : "matches"}. Picky much? 😅`,
    seenAllText: "Run it back to see them again, or change your picks.",
    runItBack: "Run it back 🔁",
    enjoy: (name: string) => `Enjoy your meal at ${name}! 🍽️`,
    startAgain: "Start again",
  },
  discovery: {
    searchLabel: "Search",
    searchPlaceholder: "Search name, cuisine or area",
    count: (n: number) => `${n} ${n === 1 ? "place" : "places"}`,
    sorted: " · sorted by rating",
    clearFilters: "Clear filters",
    noMatchTitle: "Nothing matches 😭",
    noMatchText: "Try fewer filters or a different search.",
    letsGo: "Let's go here",
    backToList: "Nah, back to the list",
    backToListDemo: "Back to the list",
  },
  restaurant: {
    reviews: (n: number) => `${n.toLocaleString("en-US")} reviews`,
    upTo: (n: number) => `Up to ${money(n)}`,
    perPerson: "per person",
    rating: "Rating",
    budget: "Budget",
    hours: "Hours",
    whyMatch: "Why it's a match",
    menuHighlights: "Menu highlights",
    peopleLike: "👍 People like",
    headsUp: "⚠️ Heads up",
    srPeopleLike: "People like: ",
    srHeadsUp: "Heads up: ",
    noComplaints: "No common complaints found.",
    notAvailableShort: "Menu and reviews summary not available",
    notAvailableLong: "Menu highlights and review summary aren't available for this restaurant.",
    finePrint:
      "Fine print: rating, reviews, budget and hours come from a list made for this test and may be out of date. Menu and review notes are short summaries, not gospel. No addresses or photos in this prototype, sorry bestie.",
    closeDetails: "Close details",
  },
  reasons: {
    search: (q: string) => `Matches your search “${q}”`,
    cuisine: (c: string) => `${c}, as you chose`,
    budget: (n: number) => `Meals start within your budget (up to ${money(n)})`,
  },
  cuisines: {
    Thai: "Thai",
    "Northern Thai": "Northern Thai",
    "Isan (Northeastern Thai)": "Isan (Northeastern Thai)",
    "Thai-Chinese": "Thai-Chinese",
    Japanese: "Japanese",
    Italian: "Italian",
    "Middle Eastern": "Middle Eastern",
    Seafood: "Seafood",
    "Hot pot / Shabu": "Hot pot / Shabu",
    "Café / Breakfast": "Café / Breakfast",
  } as Record<CuisineLabel, string>,
};

export type Strings = typeof en;

const th: Strings = {
  common: {
    tagline: "คำถามโลกแตก",
    loading: "กำลังโหลด…",
    nothingTitle: "ไม่มีอะไรให้ทำต่อตรงนี้",
    nothingText: "เปิดลิงก์ที่ได้รับมาเพื่อเริ่มทดสอบนะ",
  },
  welcome: {
    participant: (id) => `ผู้เข้าร่วม ${id}`,
    title: "หวัดดีจ้า 👋 ยินดีต้อนรับสู่ Kinrai",
    intro:
      "Kinrai คือแอปต้นแบบที่ช่วยคนกรุงเทพฯ เลือกร้านกิน เพราะคำว่า “อะไรก็ได้” ไม่เคยได้จริงสักครั้ง คุณจะได้ลองสองแบบ ทีละแบบ",
    noWrong: "ไม่มีคำตอบผิด เราทดสอบแอป ไม่ได้ทดสอบคุณ ติได้เต็มที่ แอปรับไหว (มั้ง)",
    recordTitle: "เราเก็บข้อมูลอะไรบ้าง (บอกตรงๆ)",
    recordText:
      "รหัสผู้เข้าร่วม สิ่งที่คุณกด และเวลาที่ใช้ในแต่ละส่วน ไม่เก็บชื่อ ช่องทางติดต่อ หรือตำแหน่งของคุณ เราแค่อยากรู้ ไม่ได้จะส่อง ข้อมูลร้านมาจากรายการที่ทำขึ้นเพื่อการทดสอบนี้ อาจไม่อัปเดตบ้าง",
    start: "ไปกันเลย",
    brokenTitle: "ลิงก์นี้พัง 💀",
    brokenText: "ขอลิงก์ใหม่จากคนที่ส่งมาให้นะ",
  },
  experienceNames: { randomizer: "สุ่มร้าน", discovery: "ค้นหาร้าน" },
  task: {
    text: "หิวแล้วแต่ยังคิดไม่ออกว่าจะกินที่ไหน (ชีวิตก็แบบนี้แหละ) หาร้านที่คุณจะไปกินจริงๆตอนนี้ ทุกร้านที่แสดงไปได้หมด ไม่ต้องห่วงเรื่องการเดินทาง",
    ariaLabel: "ภารกิจของคุณ",
    giveUp: "ไม่มีร้านที่ใช่ ยอมแพ้ 🏳️",
  },
  intro: {
    mission: "ภารกิจของคุณ",
    howTitle: "เล่นยังไง",
    howTo: {
      randomizer: [
        "บอกว่าอยากกินอะไร หรือกด “สุ่มเลย” แล้วปล่อยให้ดวงตัดสิน",
        "แอปจะเสนอให้ทีละร้าน ไม่ปัง? กด “ไม่เอา ขออันใหม่” กี่ครั้งก็ได้",
        "เจอร้านที่ใช่แล้ว? กด “ไปร้านนี้แหละ”",
      ],
      discovery: [
        "ค้นหา กรอง และเลื่อนดูร้านทั้งหมด",
        "แตะร้านไหนก็ได้เพื่อดูรายละเอียด: เมนู สิ่งที่คนชอบ และข้อควรรู้",
        "เจอร้านที่ใช่แล้ว? กด “ไปร้านนี้แหละ”",
      ],
    },
    giveUpHint: "ถ้าไม่มีร้านไหนถูกใจ กด “ไม่มีร้านที่ใช่ ยอมแพ้” ได้เลย ไม่มีใครว่า ข้อมูลนี้ก็มีประโยชน์กับเรา",
    knowsQuestion: "ตอบตรงๆ: ตอนนี้รู้หรือยังว่าอยากกินอะไร?",
    knowsOptions: [
      { value: "yes", label: "รู้แล้ว" },
      { value: "kind_of", label: "รู้ก็ได้" },
      { value: "no", label: "ไม่รู้ๆๆๆๆ" },
    ],
    startPart: (n) => `เริ่มส่วนที่ ${n} 🚀`,
  },
  progress: {
    part: (n) => `ส่วนที่ ${n} จาก 2`,
    partDone: (n) => `ส่วนที่ ${n} จาก 2 เสร็จแล้ว`,
  },
  rate: {
    title: "เช็กความรู้สึกแป๊บ",
    question: "มั่นใจแค่ไหนกับร้านที่เพิ่งเลือก?",
    low: "1 = ไม่มั่นใจเลย",
    high: "5 = มั่นใจ 100%",
    skip: "ข้ามข้อนี้",
    toPart2: "ไปส่วนที่ 2 →",
    finish: "เสร็จแล้ว ✅",
  },
  done: {
    title: "จบแล้ว เย้",
    text: "ขอบคุณมาก คุณทำเสร็จหมดแล้ว ถ้ามีคนดูแลการทดสอบอยู่ด้วย บอกเขาได้เลยว่าเสร็จแล้ว ถ้าไม่มี ปิดหน้านี้ได้เลย",
  },
  filters: {
    cuisineLegend: "อยากกินอะไร?",
    budgetLegend: "งบเท่าไหร่? (ต่อคน)",
    anyCuisine: "อะไรก็ได้",
    anyBudget: "ไม่จำกัด",
    upTo: (n) => `ไม่เกิน ${money(n)}`,
  },
  randomizer: {
    intro: "บอกมาว่าอยากกินอะไร เดี๋ยวเลือกให้ หรือให้ลูกเต๋าตัดสินก็ได้ ไม่กดดัน",
    surprise: "สุ่มเลย",
    orPick: "หรือเลือกเอง",
    findFood: "หาร้านให้หน่อย",
    howAbout: "ร้านนี้เป็นไง? 👀",
    tapCard: "แตะการ์ดเพื่อดูรายละเอียดทั้งหมด",
    letsGo: "ไปร้านนี้แหละ",
    nextOne: "ไม่เอา ขออันใหม่",
    changePicks: "เปลี่ยนตัวเลือก",
    noMatchTitle: "ไม่มีร้านที่ตรงเลย 😭",
    noMatchText: "ลองเปลี่ยนประเภทอาหารหรืองบดู",
    seenAllTitle: (n) => `ดูครบทั้ง ${n} ร้านแล้ว เลือกเยอะนะเรา 😅`,
    seenAllText: "กดวนใหม่เพื่อดูอีกรอบ หรือเปลี่ยนตัวเลือก",
    runItBack: "วนใหม่อีกรอบ 🔁",
    enjoy: (name) => `ขอให้อร่อยที่ ${name}! 🍽️`,
    startAgain: "เริ่มใหม่",
  },
  discovery: {
    searchLabel: "ค้นหา",
    searchPlaceholder: "ค้นหาชื่อร้าน ประเภทอาหาร หรือย่าน",
    count: (n) => `${n} ร้าน`,
    sorted: " · เรียงตามคะแนน",
    clearFilters: "ล้างตัวกรอง",
    noMatchTitle: "ไม่มีร้านที่ตรงเลย 😭",
    noMatchText: "ลองลดตัวกรอง หรือค้นหาคำอื่น",
    letsGo: "ไปร้านนี้แหละ",
    backToList: "ไม่เอา กลับไปที่รายการ",
    backToListDemo: "กลับไปที่รายการ",
  },
  restaurant: {
    reviews: (n) => `${n.toLocaleString("en-US")} รีวิว`,
    upTo: (n) => `ไม่เกิน ${money(n)}`,
    perPerson: "ต่อคน",
    rating: "คะแนน",
    budget: "งบ",
    hours: "เวลาเปิด",
    whyMatch: "ทำไมถึงตรง",
    menuHighlights: "เมนูเด่น",
    peopleLike: "👍 คนชอบ",
    headsUp: "⚠️ ข้อควรรู้",
    srPeopleLike: "คนชอบ: ",
    srHeadsUp: "ข้อควรรู้: ",
    noComplaints: "ไม่พบคำติที่เจอบ่อย",
    notAvailableShort: "ไม่มีข้อมูลสรุปเมนูและรีวิว",
    notAvailableLong: "ไม่มีข้อมูลเมนูเด่นและสรุปรีวิวของร้านนี้",
    finePrint:
      "หมายเหตุ: คะแนน รีวิว งบ และเวลาเปิด มาจากรายการที่ทำขึ้นเพื่อการทดสอบนี้ อาจไม่อัปเดต เมนูและรีวิวเป็นสรุปสั้นๆ ที่แปลจากภาษาอังกฤษ ไม่ได้เป๊ะ 100% ต้นแบบนี้ไม่มีที่อยู่และรูปภาพ ขอโทษน้า",
    closeDetails: "ปิดรายละเอียด",
  },
  reasons: {
    search: (q) => `ตรงกับคำค้น “${q}”`,
    cuisine: (c) => `${c} ตามที่เลือก`,
    budget: (n) => `ราคาเริ่มต้นอยู่ในงบ (ไม่เกิน ${money(n)})`,
  },
  cuisines: {
    Thai: "อาหารไทย",
    "Northern Thai": "อาหารเหนือ",
    "Isan (Northeastern Thai)": "อาหารอีสาน",
    "Thai-Chinese": "ไทย-จีน",
    Japanese: "อาหารญี่ปุ่น",
    Italian: "อาหารอิตาเลียน",
    "Middle Eastern": "อาหารตะวันออกกลาง",
    Seafood: "อาหารทะเล",
    "Hot pot / Shabu": "ชาบู / หม้อไฟ",
    "Café / Breakfast": "คาเฟ่ / อาหารเช้า",
  },
};

export const STRINGS: Record<"en" | "th", Strings> = { en, th };
