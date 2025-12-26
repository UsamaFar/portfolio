export const SITE = {
  website: "https://osamafarooqui.com",
  author: "Osama Farooqui",
  desc: "A premium portfolio showcase.",
  title: "Osama Farooqui",
  ugc: true,
};

export const EMAIL = "osama.farooqui@outlook.com";
export const USERNAME = "osama-farooqui";

export const SOCIALS = [
  {
    name: "Github",
    href: "https://github.com/" + USERNAME,
    linkTitle: ` ${SITE.title} on Github`,
    active: true,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/" + USERNAME,
    linkTitle: `${SITE.title} on LinkedIn`,
    active: true,
  },
  {
    name: "Mail",
    href: "mailto:" + EMAIL,
    linkTitle: `Send an email to ${SITE.title}`,
    active: true,
  },
];

export const NAV_LINKS = [
  { href: "#home", title: "Home" },
  { href: "#work", title: "Work" },
  { href: "#about", title: "About" },
  { href: "#contact", title: "Contact" },
];
