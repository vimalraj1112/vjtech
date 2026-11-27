export interface EducationItem {
  course: string;
  institution: string;
  board: string;
  year: string;
  score: string;
}

export const education: EducationItem[] = [
  {
    course: "B.E. Computer Science and Engineering",
    institution: "PSN Engineering College, Tirunelveli",
    board: "Anna University",
    year: "2026",
    score: "8.11 CGPA",
  },
  {
    course: "HSC (Higher Secondary)",
    institution: "St. John's Hr. Sec. School, Palayamkottai",
    board: "State Board",
    year: "2022",
    score: "74%",
  },
  {
    course: "SSLC (Secondary)",
    institution: "St. John's Hr. Sec. School, Palayamkottai",
    board: "State Board",
    year: "2020",
    score: "76%",
  },
];
