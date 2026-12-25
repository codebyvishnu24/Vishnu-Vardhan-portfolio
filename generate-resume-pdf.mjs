/**
 * Generates a clean, valid, ATS-friendly single-page PDF resume at
 * `public/Vishnu_Vardhan_P_Resume.pdf` using only pure Node.js (zero deps).
 * Contains strictly verified details and real EXPENSO.AI repo facts.
 * Excludes Spotify Clone and phone number per user instruction.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, 'public');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Vishnu_Vardhan_P_Resume.pdf');

function pdfEscape(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

const cmds = [];
const pageW = 612;
const marginL = 52;
const rightX = pageW - 52;
let y = 744;

const drawText = (text, x, yPos, font = 'F1', size = 10, color = '0.12 0.13 0.16') => {
  cmds.push(`${color} rg`);
  cmds.push(`BT /${font} ${size} Tf ${x} ${yPos} Td (${pdfEscape(text)}) Tj ET`);
};

const drawLine = (yPos, color = '0.82 0.84 0.88', width = 0.7) => {
  cmds.push(`${width} w ${color} RG ${marginL} ${yPos} m ${rightX} ${yPos} l S`);
};

const sectionHeading = (title) => {
  y -= 15;
  drawText(title.toUpperCase(), marginL, y, 'F2', 9.1, '0.10 0.42 0.78');
  y -= 4.5;
  drawLine(y, '0.10 0.42 0.78', 0.85);
  y -= 13;
};

const wrapText = (text, maxChars = 96) => {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length <= maxChars) {
      line = (line + ' ' + w).trim();
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
};

const paragraph = (text, font = 'F1', size = 9.2, color = '0.22 0.24 0.28', maxChars = 96, lead = 12.8) => {
  for (const ln of wrapText(text, maxChars)) {
    drawText(ln, marginL, y, font, size, color);
    y -= lead;
  }
};

const bullet = (text) => {
  const lines = wrapText(text, 91);
  lines.forEach((ln, idx) => {
    drawText(idx === 0 ? `-  ${ln}` : `   ${ln}`, marginL + 6, y, 'F1', 9.0, '0.22 0.24 0.28');
    y -= 12.2;
  });
};

// Top accent bar
cmds.push('0.05 0.06 0.08 rg 0 778 612 14 re f');

// Header
drawText('VISHNU VARDHAN P', marginL, y, 'F2', 20, '0.07 0.08 0.10');
y -= 15;
drawText('AI/ML Student  |  Aspiring AI Engineer  |  Building Intelligent Applications', marginL, y, 'F2', 9.8, '0.10 0.42 0.78');
y -= 13.5;
drawText(
  'Chennai, Tamil Nadu, India  |  vishnu24prabhu@gmail.com',
  marginL,
  y,
  'F1',
  8.9,
  '0.35 0.37 0.42'
);
y -= 11.5;
drawText(
  'GitHub: github.com/codebyvishnu24  |  LinkedIn: linkedin.com/in/vishnu-vardhan-028769395',
  marginL,
  y,
  'F1',
  8.9,
  '0.35 0.37 0.42'
);
y -= 8;
drawLine(y, '0.82 0.84 0.88', 0.8);

// Career Objective
sectionHeading('Career Objective');
paragraph(
  'Motivated second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vels University, Chennai (CGPA: 8.5). Interested in AI, machine learning, software development, and building practical, full-stack applications. Seeking an AI/ML or software engineering internship to contribute to real-world projects.'
);

// Education
sectionHeading('Education');
drawText('B.Tech CSE - Artificial Intelligence and Machine Learning', marginL, y, 'F2', 9.9, '0.08 0.09 0.12');
y -= 13;
drawText('Vels University, Chennai', marginL, y, 'F2', 9.2, '0.28 0.30 0.35');
drawText('2025 - 2029 (Expected)  |  Second Year  |  CGPA: 8.5', rightX - 230, y, 'F1', 9.0, '0.35 0.37 0.42');
y -= 8;

// Technical Skills
sectionHeading('Technical Skills');
drawText('Languages:', marginL, y, 'F2', 9.1, '0.08 0.09 0.12');
drawText('Python, C++, TypeScript, JavaScript, HTML, CSS', marginL + 118, y, 'F1', 9.1, '0.22 0.24 0.28');
y -= 12.8;
drawText('Frontend & UI:', marginL, y, 'F2', 9.1, '0.08 0.09 0.12');
drawText('React, Vite, Tailwind CSS, Framer Motion, Recharts, React Router', marginL + 118, y, 'F1', 9.1, '0.22 0.24 0.28');
y -= 12.8;
drawText('Backend & PWA:', marginL, y, 'F2', 9.1, '0.08 0.09 0.12');
drawText('Supabase (Auth, Edge Functions), PostgreSQL (RLS), Zod, jsPDF, PWA / Service Worker', marginL + 118, y, 'F1', 9.1, '0.22 0.24 0.28');
y -= 12.8;
drawText('Tools & Testing:', marginL, y, 'F2', 9.1, '0.08 0.09 0.12');
drawText('GitHub, VS Code, Vercel, Vitest', marginL + 118, y, 'F1', 9.1, '0.22 0.24 0.28');
y -= 8;

// Projects
sectionHeading('Projects');

drawText('EXPENSO AI  -  Full-Stack AI-Powered Expense Tracker (PWA)', marginL, y, 'F2', 9.9, '0.08 0.09 0.12');
drawText('Personal Project', rightX - 74, y, 'F1', 8.8, '0.35 0.37 0.42');
y -= 12.5;
drawText('Live Demo: https://expenso-ai-eight.vercel.app  |  GitHub: github.com/codebyvishnu24/EXPENSO.AI', marginL, y, 'F1', 8.3, '0.10 0.42 0.78');
y -= 12.5;
bullet('Built Dashboard & Analytics with 5 live KPI cards, 6 Recharts visualizations, timeframe filters, Month A vs B comparison, and 25%+ anomaly detection.');
bullet('Implemented INR income/expense ledger with Zod validation, keyword-based auto-category suggestions, search, filters, and sorting.');
bullet('Added monthly & category budgets with 75%/90%/100%+ alerts, PostgreSQL unique constraints, and Row-Level Security (RLS) across 5 tables.');
bullet('Deployed JWT-protected Supabase Edge Function AI Financial Assistant (Gemini / OpenAI) over server-verified financial context.');
bullet('Shipped CSV (UTF-8 BOM) & jsPDF PDF exports, installable PWA with offline sync queue, and 14/14 passing Vitest tests.');
y -= 6;

drawText('AI STUDY AGENT  -  AI-Based Study Assistant (Study Buddy AI)', marginL, y, 'F2', 9.9, '0.08 0.09 0.12');
drawText('Team Project  |  UI/UX Designer', rightX - 135, y, 'F1', 8.8, '0.35 0.37 0.42');
y -= 12.5;
drawText('Live Demo: https://ai.studio/apps/0869b2ca-8b17-4b98-abfc-df453e4c5521?fullscreenApplet=true', marginL, y, 'F1', 8.1, '0.10 0.42 0.78');
y -= 11;
drawText('GitHub: https://github.com/samdani2007/study-buddy-ai', marginL, y, 'F1', 8.3, '0.10 0.42 0.78');
y -= 12.5;
bullet('Collaborative team project designed to support student learning through an AI-based assistant.');
bullet('Role: UI/UX Designer focused on user experience flows, clean interface design, and visual clarity.');
bullet('Continuously refining interaction states based on team feedback.');
y -= 7;

// Soft Skills
sectionHeading('Soft Skills');
paragraph('Problem-Solving  |  Teamwork  |  Communication  |  Adaptability  |  Quick Learning', 'F1', 9.1);

// Career Interests
sectionHeading('Career Interests');
paragraph('Artificial Intelligence  |  Machine Learning  |  AI Product Development  |  Software Engineering', 'F1', 9.1);

// Declaration
sectionHeading('Declaration');
paragraph('I hereby declare that the information provided above is true and accurate to the best of my knowledge.', 'F1', 8.9);

// Footer
drawLine(50, '0.88 0.89 0.92', 0.6);
drawText(
  'Vishnu Vardhan P  |  vishnu24prabhu@gmail.com  |  Chennai, India',
  marginL,
  36,
  'F1',
  8,
  '0.50 0.52 0.56'
);

const stream = cmds.join('\n');
const streamBytes = Buffer.byteLength(stream, 'utf8');

const objects = [
  '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
  '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
  '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
  `4 0 obj\n<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream\nendobj\n`,
  '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj;
}

const xrefOffset = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.writeFileSync(outPath, pdf, 'utf8');
console.log('Generated:', outPath, `(${fs.statSync(outPath).size} bytes)`);
