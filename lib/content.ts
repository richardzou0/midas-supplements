// Reviews and FAQ text. Edit here to change what shows on the site.

export const reviews = [
  {
    name: "Priya R.",
    role: "Product manager",
    text: "My 3pm wall used to be a given. Six weeks in it's more of a speed bump. The iron hasn't bothered my stomach once, which is a first.",
    product: "Daily Pair",
  },
  {
    name: "Dana M.",
    role: "ICU nurse, nights",
    text: "I sleep through most of the daylight there is. My D came back at 18 on the kit. I like that it told me a number instead of guessing.",
    product: "Starter Kit",
  },
  {
    name: "Leah K.",
    role: "Attorney",
    text: "The label reads like a label, not a mood board. Two capsules, clear doses, clear times. That's why I trusted it.",
    product: "Daily Pair",
  },
  {
    name: "Sam T.",
    role: "Consultant, works from home",
    text: "Pausing for a month while I travelled took one tap. Didn't have to email anyone or explain myself.",
    product: "Daily Pair",
  },
];

export const ugc = [
  { src: "/video/ugc-1.mp4", poster: "/video/ugc-1.jpg", caption: "Coffee first. Iron later.", name: "Maya, week 5" },
  { src: "/video/ugc-2.mp4", poster: "/video/ugc-2.jpg", caption: "Desk by the window, still not enough sun.", name: "Jess, week 3" },
  { src: "/video/ugc-3.mp4", poster: "/video/ugc-3.jpg", caption: "Gold one with breakfast. Done.", name: "Ana, week 8" },
  { src: "/video/ugc-4.mp4", poster: "/video/ugc-4.jpg", caption: "Floor office, 4pm, still functioning.", name: "Rae, week 6" },
];

export type Faq = { q: string; a: string; group: string; link?: { href: string; label: string } };

// Order matters: the homepage and product pages pick questions by index.
// A "*" in an answer becomes a link to the FDA disclaimer.
export const faqs: Faq[] = [
  {
    group: "Is it burnout?",
    q: "How do I know it's not just burnout?",
    a: "You may not, and that's the point. Fatigue from low iron or vitamin D can feel a lot like burnout. The Starter Kit test tells you where your levels are before you buy anything else.",
    link: { href: "/quiz", label: "Take the quiz" },
  },
  {
    group: "Is it burnout?",
    q: "Will this fix my energy?",
    a: "It supports energy levels* if low iron or vitamin D is part of the picture. It won't fix a 60-hour week. Results take weeks, not days.",
  },
  {
    group: "Stomach comfort & timing",
    q: "Will the iron upset my stomach?",
    a: "Midas Iron uses iron bisglycinate, which is generally gentler than ferrous sulfate. Taking it at night helps too.",
  },
  {
    group: "Stomach comfort & timing",
    q: "Why AM and PM?",
    a: "Vitamin D absorbs best with food. Iron absorbs best away from coffee, tea, calcium and dairy — so it goes at night.",
  },
  {
    group: "Stomach comfort & timing",
    q: "I drink coffee all day. Is that a problem?",
    a: "Just keep coffee about 2 hours away from your iron capsule.",
  },
  {
    group: "50+ and who it's for",
    q: "I'm 50+ or post-menopausal. Should I take iron?",
    a: "Often not. Iron needs usually drop after menopause. Start with Midas Sun on its own, take the at-home test, or ask your doctor first.",
    link: { href: "/products/sun", label: "See Midas Sun" },
  },
  {
    group: "50+ and who it's for",
    q: "Pregnant, nursing or on medication?",
    a: "Talk to your doctor before starting any supplement.",
  },
  {
    group: "Subscription",
    q: "Can I pause or skip?",
    a: "Yes. Pause, skip or change size in one tap from your account. No calls, no forms.",
    link: { href: "/account", label: "Go to account" },
  },
  {
    group: "Subscription",
    q: "Is shipping free?",
    a: "Free on every subscription order.",
  },
];
