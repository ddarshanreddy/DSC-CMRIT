export interface TeamMember {
  initial: string;
  role: string;
  name: string;
  bio: string;
  image: string;
  linkedinUrl: string;
}

export const TEAM_DATA = {
  number: "05",
  eyebrow: "THE PEOPLE BEHIND DSC",
  title: "MEET OUR TEAM",
  subtitle:
    "A student team that plans activities, supports members and helps the community thrive.",
  // Sample placeholder member data matching the roles in /design/reference.pdf
  members: [
    {
      initial: "P",
      role: "CLUB PRESIDENT",
      name: "Name to be added",
      bio: "Leads the club and coordinates its direction.",
      image: "/images/team/member1.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
    {
      initial: "V",
      role: "VICE PRESIDENT",
      name: "Name to be added",
      bio: "Supports club operations and member engagement.",
      image: "/images/team/member2.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
    {
      initial: "T",
      role: "TECHNICAL LEAD",
      name: "Name to be added",
      bio: "Coordinates technical sessions and projects.",
      image: "/images/team/member3.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
    {
      initial: "E",
      role: "EVENTS & OUTREACH",
      name: "Name to be added",
      bio: "Organises events and community outreach.",
      image: "/images/team/member4.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
    {
      initial: "D",
      role: "DESIGN & MEDIA",
      name: "Name to be added",
      bio: "Creates visuals and shares club updates.",
      image: "/images/team/member5.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
    {
      initial: "C",
      role: "COMMUNITY LEAD",
      name: "Name to be added",
      bio: "Welcomes members and encourages participation.",
      image: "/images/team/member6.jpg",
      linkedinUrl: "https://www.linkedin.com",
    },
  ] as TeamMember[],
};
