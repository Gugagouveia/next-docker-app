import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import PDFDocument from "pdfkit";

const outputDirectory = resolve(process.cwd(), "public", "cv");
const outputPath = resolve(outputDirectory, "gustavo-gouveia-en.pdf");
const colors = {
  accent: "#5A52E8",
  ink: "#202238",
  muted: "#62687A",
  rule: "#E2E4ED",
};

const resume = {
  title: "FULL-STACK SOFTWARE DEVELOPER",
  summary:
    "Software developer experienced in building full-stack web applications, integrating systems, and developing REST APIs. Primary areas of work include React.js, TypeScript, and Node.js, supported by a solid foundation in Java and Spring Boot. Hands-on experience with SQL and NoSQL databases, RabbitMQ messaging, and external services. Experienced in agile Scrum teams, using BPMN to model requirements and processes.",
  competencies: [
    "Requirements analysis & process modeling (BPMN)",
    "REST API architecture & development",
    "Asynchronous integrations & messaging",
    "Quality assurance & automated testing",
  ],
  technologyGroups: [
    ["LANGUAGES & RUNTIMES", "TypeScript, JavaScript, Node.js, Java"],
    ["FRONTEND & MOBILE", "React.js, React Native"],
    ["BACKEND & FRAMEWORKS", "Express, Spring Boot, REST APIs"],
    ["DATA & MESSAGING", "PostgreSQL, MongoDB, Prisma, RabbitMQ"],
    ["DEVOPS & TOOLS", "Docker, Git, Jest, BPMN, Scrum"],
  ],
  experiences: [
    {
      company: "Aramis",
      location: "Recife, PE",
      period: "Oct 2024 – Present",
      role: "Software Developer",
      bullets: [
        {
          label: "Backend & APIs",
          text: "Develop and maintain REST APIs and asynchronous microservices with Node.js, TypeScript, and Express, applying pagination, filtering, and complex business rules.",
        },
        {
          label: "Frontend & Mobile",
          text: "Build responsive, high-performance interfaces with React.js and React Native, integrated with APIs.",
        },
        {
          label: "Messaging & Data",
          text: "Implement asynchronous RabbitMQ queues (consumers and jobs) and persist data with PostgreSQL, Prisma ORM, and MongoDB.",
        },
        {
          label: "Enterprise Integrations",
          text: "Integrate external platforms and big data services, including Databricks, by synchronizing and mapping records across enterprise systems.",
        },
        {
          label: "Quality & DevOps",
          text: "Write automated unit tests with Jest, manage version control with Git, containerize applications with Docker, and work with CI/CD pipelines in a Scrum environment.",
        },
        {
          label: "Process Modeling",
          text: "Gather and analyze requirements, using BPMN to define product workflows.",
        },
      ],
    },
    {
      company: "Devbox",
      location: "Recife, PE",
      period: "Aug 2023 – Jan 2024",
      role: "Software Development Intern",
      bullets: [
        {
          text: "Developed and maintained RESTful APIs with JavaScript and Node.js.",
        },
        {
          text: "Implemented new features and integrated backend services.",
        },
        {
          text: "Supported the company's applications, fixed bugs, and contributed to their ongoing improvement.",
        },
      ],
    },
  ],
  education: [
    {
      degree: "MBA in Software Engineering",
      institution: "UNIFAFIRE",
      period: "Jun 2025 – Dec 2026",
    },
    {
      degree: "Undergraduate Technology Degree in Systems Analysis and Development",
      institution: "Senac Brasil",
      period: "Jan 2022 – Dec 2024",
    },
  ],
};

const links = [
  { label: "gustavogouveia.tech", url: "https://gustavogouveia.tech/" },
  { label: "linkedin.com/in/gustavo-gouveia/", url: "https://www.linkedin.com/in/gustavo-gouveia/" },
  { label: "github.com/Gugagouveia", url: "https://github.com/Gugagouveia" },
];

const page = {
  left: 45,
  right: 550,
  top: 132,
  sidebarWidth: 145,
  mainX: 218,
  mainWidth: 332,
};

const measureText = (document, text, width, font, fontSize, options = {}) => {
  document.font(font).fontSize(fontSize);
  return document.heightOfString(text, { width, ...options });
};

const drawText = (document, text, x, y, width, font, fontSize, color, options = {}) => {
  document.font(font).fontSize(fontSize).fillColor(color);
  const height = document.heightOfString(text, { width, ...options });
  document.text(text, x, y, { width, ...options });
  return y + height;
};

const drawSectionHeading = (document, label, x, y, width) => {
  document.font("Helvetica-Bold").fontSize(8).fillColor(colors.accent);
  const height = document.heightOfString(label, { width, characterSpacing: 0.8 });
  document.text(label, x, y, { width, characterSpacing: 0.8 });
  const ruleY = y + height + 5;
  document.moveTo(x, ruleY).lineTo(x + width, ruleY).strokeColor(colors.rule).lineWidth(0.65).stroke();
  return ruleY + 9;
};

const drawContact = (document, label, value, url, x, y, width) => {
  y = drawText(document, label, x, y, width, "Helvetica-Bold", 6.5, colors.muted, { characterSpacing: 0.65 });
  const valueY = y + 2;
  document.font("Helvetica").fontSize(7.6).fillColor(url ? colors.accent : colors.ink);
  const valueHeight = document.heightOfString(value, { width });
  document.text(value, x, valueY, { width, ...(url ? { link: url } : {}) });
  return valueY + valueHeight + 7;
};

const drawSidebarItem = (document, text, x, y, width) => {
  const textWidth = width - 10;
  const height = measureText(document, text, textWidth, "Helvetica", 7.3, { lineGap: 1.1 });
  document.circle(x + 2, y + 4, 1.25).fillColor(colors.accent).fill();
  drawText(document, text, x + 10, y, textWidth, "Helvetica", 7.3, colors.ink, { lineGap: 1.1 });
  return y + height + 5;
};

const drawTechnologyGroup = (document, [label, technologies], x, y, width) => {
  y = drawText(document, label, x, y, width, "Helvetica-Bold", 6.3, colors.muted, { characterSpacing: 0.45 });
  const technologyY = y + 2;
  y = drawText(document, technologies, x, technologyY, width, "Helvetica", 7.5, colors.ink, { lineGap: 1 });
  return y + 6;
};

const drawExperienceBullet = (document, bullet, x, y, width) => {
  const textX = x + 10;
  const textWidth = width - 10;
  const plainText = bullet.label ? `${bullet.label}: ${bullet.text}` : bullet.text;
  const textHeight = measureText(document, plainText, textWidth, "Helvetica", 7.7, { lineGap: 1.2 });
  document.circle(x + 2, y + 4, 1.3).fillColor(colors.accent).fill();
  drawText(document, plainText, textX, y, textWidth, "Helvetica", 7.7, colors.ink, { lineGap: 1.2 });
  return y + textHeight + 4;
};

const drawExperience = (document, experience, x, y, width) => {
  document.font("Helvetica-Bold").fontSize(9).fillColor(colors.ink).text(experience.company, x, y);
  document.font("Helvetica").fontSize(7.3).fillColor(colors.muted)
    .text(`${experience.location}  ·  ${experience.period}`, x, y + 1, { width, align: "right" });
  y += 14;
  y = drawText(document, experience.role, x, y, width, "Helvetica", 7.7, colors.accent);
  y += 5;
  experience.bullets.forEach((bullet) => {
    y = drawExperienceBullet(document, bullet, x, y, width);
  });
  return y + 8;
};

const drawEducation = (document, entry, x, y, width) => {
  y = drawText(document, entry.degree, x, y, width, "Helvetica-Bold", 7.7, colors.ink, { lineGap: 1 });
  y = drawText(document, `${entry.institution}  ·  ${entry.period}`, x, y + 2, width, "Helvetica", 7.1, colors.muted);
  return y + 8;
};

await mkdir(outputDirectory, { recursive: true });

const document = new PDFDocument({
  size: "A4",
  margins: { top: 40, right: 45, bottom: 32, left: 45 },
  info: {
    Title: "Gustavo Gouveia — Full-stack Software Developer",
    Author: "Gustavo Gouveia",
    Subject: "Professional CV",
  },
});
const output = createWriteStream(outputPath);
let pageCount = 1;
document.on("pageAdded", () => { pageCount += 1; });
document.pipe(output);

document.font("Helvetica-Bold").fontSize(24).fillColor(colors.ink).text("GUSTAVO GOUVEIA", page.left, 40);
document.font("Helvetica-Bold").fontSize(9).fillColor(colors.accent)
  .text(resume.title, page.left, 73, { characterSpacing: 0.6 });
document.font("Helvetica").fontSize(8).fillColor(colors.muted)
  .text("Recife, PE  ·  Brazil", page.left, 92);
document.moveTo(page.left, 116).lineTo(page.right, 116).strokeColor(colors.rule).lineWidth(0.8).stroke();
document.moveTo(204, page.top).lineTo(204, 790).strokeColor(colors.rule).lineWidth(0.65).stroke();

let sidebarY = drawSectionHeading(document, "CONTACT", page.left, page.top, page.sidebarWidth);
sidebarY = drawContact(document, "PHONE", "(81) 98650-3252", null, page.left, sidebarY, page.sidebarWidth);
sidebarY = drawContact(document, "EMAIL", "gustavo_agj@outlook.com", "mailto:gustavo_agj@outlook.com", page.left, sidebarY, page.sidebarWidth);
sidebarY = drawContact(document, "PORTFOLIO", links[0].label, links[0].url, page.left, sidebarY, page.sidebarWidth);
sidebarY = drawContact(document, "LINKEDIN", links[1].label, links[1].url, page.left, sidebarY, page.sidebarWidth);
sidebarY = drawContact(document, "GITHUB", links[2].label, links[2].url, page.left, sidebarY, page.sidebarWidth);

sidebarY += 5;
sidebarY = drawSectionHeading(document, "CORE COMPETENCIES", page.left, sidebarY, page.sidebarWidth);
resume.competencies.forEach((competency) => {
  sidebarY = drawSidebarItem(document, competency, page.left, sidebarY, page.sidebarWidth);
});

sidebarY += 3;
sidebarY = drawSectionHeading(document, "TECHNICAL SKILLS", page.left, sidebarY, page.sidebarWidth);
resume.technologyGroups.forEach((group) => {
  sidebarY = drawTechnologyGroup(document, group, page.left, sidebarY, page.sidebarWidth);
});

sidebarY += 2;
sidebarY = drawSectionHeading(document, "EDUCATION", page.left, sidebarY, page.sidebarWidth);
resume.education.forEach((entry) => {
  sidebarY = drawEducation(document, entry, page.left, sidebarY, page.sidebarWidth);
});

let mainY = drawSectionHeading(document, "PROFESSIONAL SUMMARY", page.mainX, page.top, page.mainWidth);
mainY = drawText(document, resume.summary, page.mainX, mainY, page.mainWidth, "Helvetica", 8.2, colors.ink, { lineGap: 2 });
mainY += 13;
mainY = drawSectionHeading(document, "PROFESSIONAL EXPERIENCE", page.mainX, mainY, page.mainWidth);
resume.experiences.forEach((experience) => {
  mainY = drawExperience(document, experience, page.mainX, mainY, page.mainWidth);
});

document.moveTo(page.left, 792).lineTo(page.right, 792).strokeColor(colors.rule).lineWidth(0.6).stroke();
document.font("Helvetica").fontSize(6.7).fillColor(colors.muted)
  .text("Gustavo Gouveia  ·  Professional Résumé", page.left, 800);
document.font("Helvetica").fontSize(6.7).fillColor(colors.muted)
  .text("Page 1 of 1", page.left, 800, { width: page.right - page.left, align: "right" });

document.end();
await new Promise((resolvePromise, rejectPromise) => {
  output.once("finish", resolvePromise);
  output.once("error", rejectPromise);
  document.once("error", rejectPromise);
});

if (pageCount !== 1) {
  throw new Error(`The English CV must fit on one page; generated ${pageCount} pages.`);
}

console.log(`Generated ${outputPath}`);
