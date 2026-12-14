export interface ActivityItem {
  title: string;
  description: string;
  tag: string;
  icon: "command" | "code" | "box" | "radio";
}

export const ACTIVITIES_DATA = {
  number: "02",
  eyebrow: "EXPLORE & PARTICIPATE",
  title: "OUR ACTIVITIES",
  subtitle:
    "From first steps in coding to collaborative projects, there are many ways to take part.",
  items: [
    {
      title: "TECH WORKSHOPS",
      description:
        "Hands-on sessions covering web development, programming, cloud tools and more.",
      tag: "WORKSHOPS",
      icon: "command",
    },
    {
      title: "CODING PRACTICE",
      description:
        "Friendly practice sessions to strengthen problem-solving and programming skills.",
      tag: "PRACTICE",
      icon: "code",
    },
    {
      title: "PROJECT TEAMS",
      description:
        "Collaborate with other students to plan and build useful projects.",
      tag: "BUILD",
      icon: "box",
    },
    {
      title: "TECH TALKS",
      description:
        "Learn from peers, mentors and guest speakers about new ideas and career paths.",
      tag: "TALKS",
      icon: "radio",
    },
  ] as ActivityItem[],
};
