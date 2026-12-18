// About section content. Edit the text here.
export const aboutBio = [
  "I build practical software across web, mobile, and desktop platforms. Each project helps me understand how real-world systems work together\u2014from data storage and backend logic to intuitive user interfaces and the details in between.",
  "My main interests include full-stack development, AI-powered applications, and algorithmic problem solving. I continuously strengthen my technical foundation through hands-on projects, experimentation, and exploring technologies such as Python and modern AI tools.",
  "Outside the classroom, I serve as a Campus Ambassador for the Eco Friend Global Movement, contributing to environmental awareness and community-led initiatives.",
];

// Shown under your name at the top of the profile card.
export const aboutRole = "Software Developer";

// Rows in the profile card. Use `value` for text or `chips` for a row of tags.
export const aboutFacts: { label: string; value?: string; chips?: string[] }[] = [
  { label: "Studying", value: "Computer Science, Addis Ababa University" },
  { label: "Based in", value: "Addis Ababa, Ethiopia" },
  {
    label: "Interests",
    chips: ["Full-Stack Development", "AI-Powered Applications", "Mobile Development", "Problem Solving"],
  },
  { label: "Currently exploring", chips: ["Python", "AI Development", "Backend Systems"] },
  { label: "Community", value: "Campus Ambassador, Eco Friend Global Movement" },
];
