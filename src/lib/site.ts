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
    summary: "Conversion-focused websites that present your company with clarity and speed.",
    points: ["Custom design system", "SEO-ready structure", "WhatsApp & lead capture"],
  },
  {
    slug: "ops-systems",
    name: "Ops Systems",
    summary: "Business workflows and ERP setups that connect sales, inventory, and finance.",
    points: ["Odoo implementation", "Process mapping", "Team training"],
  },
  {
    slug: "custom-apps",
    name: "Custom Applications",
    summary: "Software products built around your operations — not generic templates.",
    points: ["Web apps", "Internal tools", "API integrations"],
  },
  {
    slug: "automation",
    name: "Automation",
    summary: "Reduce manual work with reliable automations across your daily processes.",
    points: ["Workflow automation", "Data sync", "Notification systems"],
  },
] as const;

export const solutions = [
  {
    title: "Websites",
    text: "Digital presence for businesses that need to look credible and convert inquiries.",
  },
  {
    title: "Business Systems",
    text: "ERP and workflow systems that keep operations organized and measurable.",
  },
  {
    title: "Applications",
    text: "Custom software products designed for specific business problems.",
  },
  {
    title: "Automation",
    text: "Smarter operations through connected tools and repeatable processes.",
  },
] as const;

export const projects = [
  {
    name: "Alawneh Motors",
    sector: "Automotive",
    result:
      "Business website for a car dealership in Irbid — inventory presentation, branches, and direct contact.",
    url: "https://alawneh-motors.onrender.com/",
  },
  {
    name: "Baladi",
    sector: "Food & Hospitality",
    result:
      "Brand website for a burger and breakfast restaurant — menu, offers, and local presence in Irbid.",
    url: "https://baladi-site.onrender.com/",
  },
  {
    name: "Dochu",
    sector: "Business Website",
    result: "Company website built for clear presentation and customer inquiry flow.",
    url: "https://dochu-website.onrender.com/",
  },
  {
    name: "Odoo Business System",
    sector: "ERP",
    result:
      "Live Odoo operations demo covering core business workflows for sales and company management.",
    url: "https://runbot.odoo.com/runbot/run/134270409",
  },
  {
    name: "Odoo Operations Demo",
    sector: "ERP",
    result:
      "Second Odoo system build focused on operational processes and business system configuration.",
    url: "https://runbot.odoo.com/runbot/run/134270428",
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
