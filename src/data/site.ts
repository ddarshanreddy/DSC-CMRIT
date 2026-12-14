export interface NavLink {
  label: string;
  footerLabel: string;
  href: string;
}

export const SITE_META = {
  brandShort: "DSC",
  brandFull: "Developer Student Community",
  tagline: "Learn technology. Build projects. Grow together.",
  copyright: "© DSC Club",
  terminalHandle: "dsc@cmrit",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", footerLabel: "Home", href: "/" },
  { label: "About Us", footerLabel: "About", href: "/about" },
  { label: "Activities", footerLabel: "Activities", href: "/activities" },
  { label: "Events", footerLabel: "Events", href: "/events" },
  { label: "Gallery", footerLabel: "Gallery", href: "/gallery" },
  { label: "Our Team", footerLabel: "Team", href: "/team" },
  { label: "FAQ", footerLabel: "FAQ", href: "/faq" },
  { label: "Contact", footerLabel: "Contact", href: "/contact" },
];

export const HOME_HERO = {
  terminalHost: "dsc@cmrit:~$",
  terminalCommand: "> system ready",
  logoSrc: "/images/dsc-logo.png",
  logoAlt: "Developer Student Clubs CMRIT logo",
  pillText: "LEARN • BUILD • CONNECT",
  headlineTop: "DEVELOPER",
  headlineMiddle: "STUDENT",
  headlineAccent: "COMMUNITY",
  subtext:
    "A student community to explore technology, build projects, share ideas and grow together.",
  primaryCta: { label: "Explore Events", href: "/events" },
  secondaryCta: { label: "View Gallery", href: "/gallery" },
  panelTag: "[ DSC / 2026 ]",
  panelImageSrc: "/images/home/hero-group.jpg",
  panelImageAlt: "DSC CMRIT students group photo",
  panelItems: [
    { title: "LEARN", number: "(01)" },
    { title: "BUILD", number: "(02)" },
    { title: "CONNECT", number: "(03)" },
  ],
} as const;

export interface StatItem {
  value: string;
  label: string;
  icon: "users" | "calendar" | "code";
}

export const HOME_STATS: StatItem[] = [
  { value: "500+", label: "STUDENTS", icon: "users" },
  { value: "20+", label: "SESSIONS", icon: "calendar" },
  { value: "10+", label: "PROJECTS", icon: "code" },
];

export interface SocialLink {
  name: string;
  badge: string;
  href: string;
  handle: string;
}

export const CONTACT_PAGE = {
  number: "07",
  eyebrow: "STAY CONNECTED",
  title: "CONNECT WITH US",
  subtitle:
    "Have a question, an idea or want to collaborate? We’d love to hear from you.",
  formTitle: "SEND US A MESSAGE",
  socials: [
    {
      name: "LinkedIn",
      badge: "in",
      href: "https://www.linkedin.com",
      handle: "DSC CMRIT on LinkedIn",
    },
    {
      name: "Instagram",
      badge: "IG",
      href: "https://www.instagram.com",
      handle: "@dsc_cmrit",
    },
    {
      name: "Email",
      badge: "✉",
      href: "mailto:dsc@cmrit.ac.in",
      handle: "dsc@cmrit.ac.in",
    },
  ] as SocialLink[],
};
