export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA = {
  number: "06",
  eyebrow: "NEED A LITTLE HELP?",
  title: "FREQUENTLY ASKED QUESTIONS",
  subtitle:
    "A few quick answers for students who are new to the DSC community.",
  items: [
    {
      id: "who-can-join",
      question: "WHO CAN JOIN DSC?",
      answer: "Any interested student can take part. Beginners are welcome.",
    },
    {
      id: "coding-experience",
      question: "DO I NEED CODING EXPERIENCE?",
      answer:
        "No prior coding experience is required. Our workshops and practice sessions are beginner-friendly and designed to help you learn step by step.",
    },
    {
      id: "club-activities",
      question: "WHAT HAPPENS IN CLUB ACTIVITIES?",
      answer:
        "We organize hands-on tech workshops, peer coding practice sessions, collaborative project teams, and tech talks with mentors and guest speakers.",
    },
    {
      id: "upcoming-events",
      question: "HOW DO I KNOW ABOUT UPCOMING EVENTS?",
      answer:
        "Visit the Events page on this website or connect with us on LinkedIn and Instagram for announcements, schedules, and registration details.",
    },
  ] as FaqItem[],
};
