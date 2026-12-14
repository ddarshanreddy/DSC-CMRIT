export interface ValueItem {
  title: string;
  description: string;
  tag: string;
  icon: "sparkles" | "compass" | "users";
}

export const ABOUT_DATA = {
  number: "01",
  eyebrow: "GET TO KNOW US",
  title: "ABOUT DSC",
  subtitle:
    "A student-led community where members learn technology, collaborate and turn ideas into real experiences.",
  storyTitle: "OUR STORY",
  storyText:
    "DSC is a welcoming space for students who want to explore technology beyond the classroom. We bring people together through workshops, discussions, peer learning and collaborative projects.",
  missionTitle: "OUR MISSION",
  missionText:
    "Make learning practical, approachable and collaborative — so every student can take their next step with confidence.",
  teamPhoto: {
    src: "/images/about/team.jpg",
    alt: "DSC CMRIT student members gathered after a club session",
  },
  valuesHeading: "OUR VALUES",
  values: [
    {
      title: "LEARN TOGETHER",
      description: "Share knowledge and help each other improve.",
      tag: "COMMUNITY",
      icon: "sparkles",
    },
    {
      title: "TRY & EXPLORE",
      description: "Experiment, build and learn by doing.",
      tag: "CURIOSITY",
      icon: "compass",
    },
    {
      title: "STAY INCLUSIVE",
      description: "Make room for every skill level and idea.",
      tag: "BELONGING",
      icon: "users",
    },
  ] as ValueItem[],
};
