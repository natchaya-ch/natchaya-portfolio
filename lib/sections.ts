/** Top menu: the page has two main parts. */
export const sections = [
  { id: "experience", label: "Experience", key: "E", href: "" },
  { id: "resume", label: "Resume", key: "R", href: "/resume" },
] as const;

/** Sub-sections you can jump to with a key (shown in the shortcuts panel). */
export const subsections = [
  { id: "work", label: "Projects", key: "P" },
  { id: "activity", label: "Activities", key: "A" },
  { id: "contact", label: "Contact", key: "C" },
] as const;

/** Event other components listen for to open a project inline. */
export const OPEN_PROJECT = "open-project";
