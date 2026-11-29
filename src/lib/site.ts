export const site = {
  name: "Athar Systems",
  nameAr: "أثر سيستمز",
  tagline: "Build What Matters.",
  taglineAr: "نبني ما يهم.",
  description:
    "Digital products and software systems that simplify operations and help businesses grow.",
  email: "osamaalyassin@yahoo.com",
  phone: "+962787854345",
  phoneDisplay: "+962 78 785 4345",
  whatsapp: "962787854345",
  location: "Jordan · Online",
  locationDetail: "Online company based in Jordan",
} as const;

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/portfolio", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const products = [
  {
    slug: "business-websites",
    name: "Business Websites",
    summary:
      "Conversion-focused websites that present your company with clarity and speed.",
    points: ["Custom design system", "SEO-ready structure", "WhatsApp & lead capture"],
    accent: "#0F766E",
  },
  {
    slug: "ops-systems",
    name: "Ops Systems",
    summary:
      "Business workflows and ERP setups that connect sales, inventory, and finance.",
    points: ["Odoo implementation", "Process mapping", "Team training"],
    accent: "#0A0A0A",
  },
  {
    slug: "custom-apps",
    name: "Custom Applications",
    summary: "Software products built around your operations — not generic templates.",
    points: ["Web apps", "Internal tools", "API integrations"],
    accent: "#115E59",
  },
  {
    slug: "automation",
    name: "Automation",
    summary: "Reduce manual work with reliable automations across your daily processes.",
    points: ["Workflow automation", "Data sync", "Notification systems"],
    accent: "#134E4A",
  },
] as const;

export const solutions = [
  {
    title: "Websites",
    text: "Digital presence for businesses that need to look credible and convert inquiries.",
    icon: "W",
  },
  {
    title: "Business Systems",
    text: "ERP and workflow systems that keep operations organized and measurable.",
    icon: "S",
  },
  {
    title: "Applications",
    text: "Custom software products designed for specific business problems.",
    icon: "A",
  },
  {
    title: "Automation",
    text: "Smarter operations through connected tools and repeatable processes.",
    icon: "∞",
  },
] as const;

export const projects = [
  {
    name: "Alawneh Motors",
    sector: "Automotive",
    result:
      "Business website for a car dealership in Irbid — inventory, branches, and direct contact.",
    url: "https://alawneh-motors.onrender.com/",
    tone: "#111827",
    label: "Car dealership site",
  },
  {
    name: "Baladi",
    sector: "Food & Hospitality",
    result:
      "Brand website for a burger and breakfast restaurant — menu, offers, and local presence.",
    url: "https://baladi-site.onrender.com/",
    tone: "#7C2D12",
    label: "Restaurant brand site",
  },
  {
    name: "Dochu",
    sector: "Business Website",
    result: "Company website built for clear presentation and customer inquiry flow.",
    url: "https://dochu-website.onrender.com/",
    tone: "#0F766E",
    label: "Company website",
  },
  {
    name: "Odoo Business System",
    sector: "ERP",
    result:
      "Live Odoo operations demo covering core workflows for sales and company management.",
    url: "https://runbot.odoo.com/runbot/run/134270409",
    tone: "#714B67",
    label: "ERP demo",
  },
  {
    name: "Odoo Operations Demo",
    sector: "ERP",
    result:
      "Odoo system build focused on operational processes and business configuration.",
    url: "https://runbot.odoo.com/runbot/run/134270428",
    tone: "#5B3A54",
    label: "Operations system",
  },
] as const;

export const principles = [
  {
    title: "Precise",
    text: "Clear scope, clean systems, and decisions that reduce complexity.",
  },
  {
    title: "Impact-led",
    text: "We measure success by operational impact — not by features delivered.",
  },
  {
    title: "Product-minded",
    text: "Every engagement is built like a product: usable, scalable, and maintainable.",
  },
] as const;

export const highlights = [
  { value: "Websites", label: "Brand & conversion" },
  { value: "ERP", label: "Odoo & workflows" },
  { value: "Apps", label: "Custom software" },
  { value: "Jordan", label: "Online-first team" },
] as const;
