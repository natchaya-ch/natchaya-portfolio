export type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  slug: string;
  tone: "lavender" | "peach" | "blue" | "mint" | "pink";
  color: string;
  year: string;
  number: string;
};

export const projects: Project[] = [
  { title: "Quick Reserve", category: "Room Booking System", status: "Project Case Study", description: "Project details and design context will be added soon.", slug: "quick-reserve", tone: "lavender", color: "#6D28D9", year: "2026", number: "01" },
  { title: "ANI (Project Pet)", category: "UX/UI Design", status: "Full Project", description: "Project details and design context will be added soon.", slug: "ani-project-pet", tone: "peach", color: "#C2410C", year: "2025", number: "02" },
  { title: "Informatics Game", category: "Concept Design", status: "Concept", description: "Project details and design context will be added soon.", slug: "informatics-game", tone: "blue", color: "#1D4ED8", year: "2025", number: "03" },
  { title: "TTT Developer Performance", category: "Web Application", status: "Project", description: "Project details and design context will be added soon.", slug: "ttt-developer-performance", tone: "mint", color: "#0E7C5A", year: "2024", number: "04" },
  { title: "HCI Teaching Slides", category: "Educational Design", status: "Presentation", description: "Project details and design context will be added soon.", slug: "hci-teaching-slides", tone: "pink", color: "#BE185D", year: "2024", number: "05" },
];

/* ------------------------------------------------------------------
 * Activities: student club and faculty projects (academic year 2569).
 * role: "lead" = project lead, "staff" = organising team, "participant".
 * date: YYYY-MM-DD (start date); end is optional.
 * images: optional photo paths under public/. The first one is the cover;
 *   all of them show in the gallery when the activity is opened.
 * link: optional URL of a news post about the activity.
 * ------------------------------------------------------------------ */
export type ActivityRole = "lead" | "staff" | "participant";

export type Activity = {
  title: string;
  titleTh: string;
  place: string;
  role: ActivityRole;
  detail: string;
  date: string;
  end?: string;
  /** Optional photos, e.g. ["/images/activities/ossd14-1.jpg", "/images/activities/ossd14-2.jpg"]
   *  (put the files in public/images/activities). */
  images?: string[];
  /** Optional link to a news post about the activity (shown as "Read more"). */
  link?: string;
};

export const activities: Activity[] = [
  { title: "IF Smo Team Reboot & Upgrade", titleTh: "โครงการ IF Smo Team Reboot & Upgrade", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2026-01-08", link: "https://www.informatics.buu.ac.th/2020/?p=15017" },
  { title: "Upskill: Becoming a Peer Counselor", titleTh: "โครงการ Upskill เติมทักษะการเป็น Peer Counselor", place: "Faculty of Informatics", role: "staff", detail: "Helped set up the venue and took part in the training.", date: "2026-02-19", link: "https://www.informatics.buu.ac.th/2020/?p=15203" },
  { title: "Informatics on Road Show, BUU Open House 69", titleTh: "โครงการ Informatics on Road Show BUU Open House 69", place: "Thamrong Buasri Auditorium, Burapha University", role: "staff", detail: "Created and delivered the presentation introducing the Faculty of Informatics.", date: "2025-11-21", link: "https://www.buu.ac.th/en/news/%E0%B8%A1-%E0%B8%9A%E0%B8%B9%E0%B8%A3%E0%B8%9E%E0%B8%B2%E0%B9%80%E0%B8%9B%E0%B8%B4%E0%B8%94%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99-buu-open-house-dek69-university-of-happiness-lifelearn-and-play/" },
  { title: "Informatics Pre BUU 2025", titleTh: "โครงการ Informatics Pre BUU 2025", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2025-11-16", link: "https://www.informatics.buu.ac.th/2020/?p=14393" },
  { title: "Final Exam Prep, Semester 1/68", titleTh: "โครงการเตรียมความพร้อมก่อนสอบปลายภาคเรียนที่ 1-68", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2025-10-27", end: "2025-10-31" },
  { title: "Midterm Exam Prep, Semester 2/68", titleTh: "โครงการเตรียมความพร้อมก่อนสอบกลางภาคเรียนที่ 2-68", place: "Faculty of Informatics", role: "staff", detail: "Handled food purchasing and supplies on schedule, and created media and publicity for the student club's channels.", date: "2026-01-19", end: "2026-01-23" },
  { title: "Final Exam Prep, Semester 2/68", titleTh: "โครงการเตรียมความพร้อมก่อนสอบปลายภาคเรียนที่ 2-68", place: "Faculty of Informatics", role: "staff", detail: "Handled food purchasing and supplies on schedule, and created media and publicity for the student club's channels.", date: "2026-03-23", end: "2026-03-27" },
  { title: "Faculty of Informatics Merit Ceremony", titleTh: "โครงการทำบุญคณะวิทยาการสารสนเทศ", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2025-12-09" },
  { title: "Informatics Freshmen Bonding", titleTh: "โครงการสานสัมพันธ์น้องพี่คณะวิทยาการสารสนเทศ", place: "Faculty of Informatics", role: "staff", detail: "Organising team. Ran the Software Engineering (SE) activity station.", date: "2025-07-17" },
  { title: "Student Club President Election 2569", titleTh: "โครงการเลือกตั้งนายก 2569", place: "Faculty of Informatics", role: "staff", detail: "Organising team. Created media and publicity for the club's channels and helped manage the voting form.", date: "2026-03-19" },
  { title: "Art Healing Workshop (Heal Jai project)", titleTh: "โครงการศิลป์แล้วปะ ภายใต้โครงการฮีลใจ", place: "Faculty of Informatics", role: "lead", detail: "Project lead, from planning through to wrap-up.", date: "2025-12-18", link: "https://www.informatics.buu.ac.th/?p=16352" },
  { title: "BUU Games 2025", titleTh: "โครงการ BUU Games 2025", place: "Burapha University", role: "participant", detail: "Competed in chairball and supported the faculty's athletes.", date: "2026-02-09", end: "2026-03-08" },
  { title: "Burapha University Commencement, Class of 2567", titleTh: "งานพระราชทานปริญญาบัตรแก่บัณฑิตมหาวิทยาลัยบูรพา ประจำปีการศึกษา 2567", place: "Thamrong Buasri Auditorium, Burapha University", role: "staff", detail: "Represented the faculty on the royal reception line committee.", date: "2026-01-16" },
  { title: "Learning from Software Engineering Experts", titleTh: "โครงการเรียนรู้จากผู้มีความเชี่ยวชาญในสาขาวิศวกรรมซอฟต์แวร์", place: "Faculty of Informatics", role: "staff", detail: "Teaching assistant for the Scrum session, and handled supplies and venue setup.", date: "2025-12-11" },
  { title: "Informatics on Road Show", titleTh: "โครงการ Informatics on Road Show", place: "Taksin Rayong School", role: "staff", detail: "Represented and promoted the Faculty of Informatics to high school students.", date: "2026-02-05", link: "https://www.informatics.buu.ac.th/?p=15110" },
  { title: "Informatics on Road Show", titleTh: "โครงการ Informatics on Road Show ณ โรงเรียนชลกันยานุกูล", place: "Chonkanyanukoon School, Chonburi", role: "staff", detail: "Represented and promoted the Faculty of Informatics to high school students.", date: "2025-11-17" },
  { title: "IF Game (Faculty Sports Day) #2", titleTh: "โครงการกีฬา (IF Game) ครั้งที่ 2", place: "Faculty of Informatics", role: "lead", detail: "Project lead, from planning through to wrap-up.", date: "2026-03-17", link: "https://www.informatics.buu.ac.th/2020/?p=15328" },
  { title: "Graduation Congratulations Event", titleTh: "โครงการแสดงความยินดีบัณฑิตและมหาบัณฑิต", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2026-01-10", link: "https://www.informatics.buu.ac.th/wp-content/uploads/2026/05/january69.pdf" },
  { title: "IF COOP Day 2026", titleTh: "กิจกรรมแลกเปลี่ยนเรียนรู้และนิทรรศการแสดงผลสหกิจศึกษาและผลงานโครงการนิสิต (IF COOP Day 2026)", place: "Faculty of Informatics", role: "participant", detail: "Attended the co-op and student project exhibition.", date: "2026-04-10", link: "https://www.informatics.buu.ac.th/2020/?p=15374" },
  { title: "BarCamp #4", titleTh: "งาน BarCamp ครั้งที่ 4", place: "Faculty of Informatics", role: "staff", detail: "Staff for media, venue setup and registration.", date: "2026-03-07" },
  { title: "BYENIOR SE#12", titleTh: "โครงการ BYENIOR SE#12", place: "Krua Marine, Bang Phra, Chonburi", role: "lead", detail: "Project lead, from planning through to wrap-up.", date: "2026-03-19" },
  { title: "OSSD#14 Software Development Camp", titleTh: "โครงการค่ายพัฒนาซอฟต์แวร์ OSSD#14", place: "Faculty of Informatics", role: "lead", detail: "Project lead, from planning through to wrap-up.", date: "2026-04-10", link: "https://www.informatics.buu.ac.th/2020/?p=15371" },
  { title: "Startup Thailand League 2026, Eastpark", titleTh: "โครงการ Startup Thailand League 2026-Eastpark", place: "Eastern Science Park (EASTPARK), Burapha University", role: "participant", detail: "Participant.", date: "2026-02-14", link: "https://eastpark.buu.ac.th/stl-2026/" },
  { title: "NSC (National Software Contest)", titleTh: "โครงการ NSC (National Software Contest)", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2026-05-29", link: "https://www.informatics.buu.ac.th/?p=16211" },
  { title: "Songkran Water Blessing Ceremony 2569", titleTh: "โครงการรดน้ำดำหัวเนื่องในเทศกาลสงกรานต์ คณะวิทยาการสารสนเทศ ประจำปี 2569", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2026-04-10", link: "https://www.informatics.buu.ac.th/2020/?p=15380" },
  { title: "Happy Workplace Excellence Awards 2026", titleTh: "โครงการ Happy Workplace Excellence Awards 2026", place: "Faculty of Informatics", role: "participant", detail: "Participant.", date: "2026-04-10", link: "https://www.informatics.buu.ac.th/2020/?p=15377" },
];

export const roleLabel: Record<ActivityRole, string> = {
  lead: "Project lead",
  staff: "Organising team",
  participant: "Participant",
};

/* ------------------------------------------------------------------
 * Awards (honours already received).
 * Fill in year, organiser and detail when ready.
 * ------------------------------------------------------------------ */
export const awards = [
  { year: "2026", title: "Outstanding Student Award (Undergraduate)", titleTh: "รางวัลนิสิตดีเด่น คณะวิทยาการสารสนเทศ ระดับปริญญาตรี ประจำปี พ.ศ. 2569", org: "Faculty of Informatics, Burapha University", detail: "Named the faculty's outstanding undergraduate student of 2026.", link: "https://www.informatics.buu.ac.th/2020/?p=15690" },
];

/* ------------------------------------------------------------------
 * Certificates. status: "earned" | "planned".
 * A planned certificate is shown as in progress, not as earned.
 * ------------------------------------------------------------------ */
export type Certificate = { title: string; issuer: string; status: "earned" | "planned"; date: string; detail: string };

export const certificates: Certificate[] = [
  { title: "TPQI Professional Qualification", issuer: "Thailand Professional Qualification Institute (TPQI)", status: "planned", date: "", detail: "Preparing for the exam. Qualification level and result will be added once complete." },
];

/* ------------------------------------------------------------------
 * Resume. Edit freely; add a PDF at public/resume.pdf and set resumePdf.
 * ------------------------------------------------------------------ */
export const resume = {
  resumePdf: "" as string, // e.g. "/resume.pdf"
  summary: "Software Engineering student at the Faculty of Informatics, Burapha University, with hands-on experience leading student club projects and designing user-centred digital products.",
  education: [
    { school: "Burapha University", degree: "B.Sc. Software Engineering, Faculty of Informatics", period: "Add years" },
  ],
  skills: [
    { group: "Design", items: ["UX/UI Design", "Prototyping", "Presentation Design"] },
    { group: "Development", items: ["Web Applications", "Next.js / React", "TypeScript"] },
    { group: "Teamwork", items: ["Project Leadership", "Event Planning", "Scrum"] },
  ],
  leadership: [
    "Project lead: OSSD#14 Software Development Camp",
    "Project lead: BYENIOR SE#12",
    "Project lead: IF Game (Faculty Sports Day) #2",
    "Project lead: Art Healing Workshop (Heal Jai project)",
    "Teaching assistant for Scrum, Learning from Software Engineering Experts",
  ],
};

export const email = "natchaya.chokchai@gmail.com";
