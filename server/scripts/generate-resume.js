import PDFDocument from 'pdfkit';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(__dirname, '../public/Saud-Sardar-Resume.pdf');
const photoPath = path.resolve(__dirname, '../assets/saud-sardar-resume-photo.jpg');

fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const colors = {
  navy: '#14263D',
  gold: '#B49A69',
  charcoal: '#252A30',
  muted: '#5B626B',
  light: '#E0DDD5',
  ivory: '#F7F6F2',
  pale: '#DDE2E8',
};

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 56, bottom: 58, left: 54, right: 54 },
  bufferPages: true,
  info: {
    Title: 'Saud Sardar - Resume',
    Author: 'Saud Sardar',
    Subject: 'Senior Business Development and Operations Executive',
    Keywords:
      'Business Development, Operations, Sales, Healthcare, EdTech, Manufacturing, Hyderabad',
  },
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const M = 54;
const pageWidth = doc.page.width;
const contentWidth = pageWidth - M * 2;
const bottomLimit = () => doc.page.height - 64;

function setY(y) {
  doc.x = M;
  doc.y = y;
}

function ensureSpace(needed) {
  if (doc.y + needed > bottomLimit()) {
    doc.addPage();
    setY(60);
  }
}

function sectionTitle(title) {
  ensureSpace(44);
  const y = doc.y + 2;
  doc
    .font('Helvetica-Bold')
    .fontSize(8.4)
    .fillColor(colors.gold)
    .text(title.toUpperCase(), M, y, { characterSpacing: 1.4, lineBreak: false });
  doc
    .moveTo(M, y + 14)
    .lineTo(M + contentWidth, y + 14)
    .strokeColor(colors.light)
    .lineWidth(0.8)
    .stroke();
  setY(y + 26);
}

function paragraph(text, options = {}) {
  const { size = 10, color = colors.charcoal, font = 'Helvetica', lineGap = 3 } = options;
  doc.font(font).fontSize(size).fillColor(color);
  const height = doc.heightOfString(text, { width: contentWidth, lineGap });
  ensureSpace(height + 4);
  doc.text(text, M, doc.y, { width: contentWidth, lineGap });
  setY(doc.y + 5);
}

function bullets(items) {
  items.forEach((item) => {
    doc.font('Helvetica').fontSize(9.8);
    const height = doc.heightOfString(item, { width: contentWidth - 13, lineGap: 3 });
    ensureSpace(height + 6);
    const y = doc.y;
    doc.circle(M + 2.4, y + 4.7, 1.5).fill(colors.gold);
    doc
      .font('Helvetica')
      .fontSize(9.8)
      .fillColor(colors.charcoal)
      .text(item, M + 13, y, { width: contentWidth - 13, lineGap: 3 });
    setY(doc.y + 3.5);
  });
}

const roles = [
  {
    company: 'Eugenix Hair Science Pvt. Ltd.',
    title: 'Senior Business Development and Operations Executive',
    dates: 'February 2024 – Present',
    bullets: [
      'I lead end-to-end patient consultations and explain hair transplant procedures, expectations, risks and pre- and post-operative care guidelines.',
      'I manage package negotiations and conversions while balancing patient satisfaction with organizational revenue goals.',
      'I act as the primary point of contact for patient queries before and after procedures, building trust and long-term engagement.',
      'I coordinate across departments to align clinical requirements, patient needs and management systems.',
    ],
  },
  {
    company: 'upGrad',
    title: 'Senior Business Development Executive',
    dates: 'October 2022 – November 2023',
    location: 'Delhi NCR and Hyderabad',
    bullets: [
      'I consulted working professionals across Engineering, Medical, Commerce and other fields to understand their academic profiles and career needs.',
      "I conducted video consultations and recommended suitable programs based on each prospect's background and goals.",
      'I followed up with prospects, resolved product doubts, negotiated fee structures and closed deals.',
    ],
  },
  {
    company: "BYJU'S Oman",
    pageBreakBefore: true,
    spacingAfter: 15,
    title: 'Business Development Executive',
    dates: 'November 2020 – September 2022',
    location: 'Muscat, Oman · MENA region',
    bullets: [
      'I worked on-site in Muscat, Oman, driving business development for the MENA region.',
      'I cold-called assigned leads and generated prospects; consulted parents of K–12 learners from India, Pakistan, Bangladesh, Oman, Saudi Arabia, Qatar and Kuwait.',
      "I understood students' academic requirements, conducted video consultations, recommended the right solution, negotiated fees and closed deals.",
    ],
  },
  {
    company: 'Toppr Technologies',
    spacingAfter: 15,
    title: 'Business Development Executive',
    dates: 'August 2019 – September 2020',
    summary: 'I worked in business development at Toppr Technologies, an online learning platform.',
  },
  {
    company: 'Pluga Pumps Motors',
    spacingAfter: 15,
    title: 'Sales Executive',
    dates: 'March 2018 – June 2019',
    location: 'Mumbai (Konkan division) and Jabalpur (Mahakaushal region)',
    bullets: [
      'I appointed new dealers, managed existing dealer relationships and developed sales channels across the Konkan division of Maharashtra and the Mahakaushal region of Madhya Pradesh.',
      'I ensured existing dealer buffer stock and carried out market research and market development.',
      'I sold vertical submersible pumps (V-3 to V-8, 0.5–75 hp), horizontal and vertical openwell pumps, monoblocks, minimonoblocks, oil-filled pumps and solar pump sets.',
    ],
  },
  {
    company: 'Sofcon India Pvt. Ltd.',
    spacingAfter: 15,
    title: 'Maintenance Engineer',
    dates: 'September 2012 – May 2016',
    bullets: [
      'I maintained VFDs and AC drives used to control the RPM of motors.',
      'I maintained PLC devices.',
    ],
  },
];

function measureRole(role) {
  let height = 0;

  doc.font('Times-Bold').fontSize(13.8);
  height += doc.heightOfString(role.company, { width: contentWidth - 118, lineGap: 1 });
  height += 1.5;

  doc.font('Helvetica-Bold').fontSize(9.8);
  height += doc.heightOfString(role.title, { width: contentWidth, lineGap: 1 });

  if (role.location) {
    height += 1.5;
    doc.font('Helvetica-Oblique').fontSize(8.8);
    height += doc.heightOfString(role.location, { width: contentWidth, lineGap: 1 });
  }

  height += 5;

  if (role.summary) {
    doc.font('Helvetica').fontSize(9.8);
    height += doc.heightOfString(role.summary, { width: contentWidth, lineGap: 3 }) + 4;
  }

  if (role.bullets?.length) {
    doc.font('Helvetica').fontSize(9.8);
    role.bullets.forEach((bullet) => {
      height += doc.heightOfString(bullet, { width: contentWidth - 13, lineGap: 3 }) + 3.5;
    });
  }

  return height + (role.spacingAfter ?? 12);
}

function addRole(role) {
  if (role.pageBreakBefore) {
    doc.addPage();
    setY(60);
    sectionTitle('Professional Experience (continued)');
  }

  const estimated = measureRole(role);
  const availableOnFreshPage = doc.page.height - 124;

  if (estimated < availableOnFreshPage && doc.y + estimated > bottomLimit()) {
    doc.addPage();
    setY(60);
  }

  ensureSpace(56);

  const startY = doc.y;
  doc
    .font('Times-Bold')
    .fontSize(13.8)
    .fillColor(colors.navy)
    .text(role.company, M, startY, { width: contentWidth - 118, lineGap: 1 });
  const afterCompany = doc.y;

  doc
    .font('Helvetica-Bold')
    .fontSize(8)
    .fillColor(colors.muted)
    .text(role.dates.toUpperCase(), M, startY + 2.5, {
      width: contentWidth,
      align: 'right',
      characterSpacing: 0.4,
      lineBreak: false,
    });

  setY(afterCompany + 1);
  doc
    .font('Helvetica-Bold')
    .fontSize(9.8)
    .fillColor(colors.gold)
    .text(role.title, M, doc.y, { width: contentWidth, lineGap: 1 });

  if (role.location) {
    setY(doc.y + 2);
    doc
      .font('Helvetica-Oblique')
      .fontSize(8.8)
      .fillColor(colors.muted)
      .text(role.location, M, doc.y, { width: contentWidth, lineGap: 1 });
  }

  setY(doc.y + 6);

  if (role.summary) {
    doc
      .font('Helvetica')
      .fontSize(9.8)
      .fillColor(colors.charcoal)
      .text(role.summary, M, doc.y, { width: contentWidth, lineGap: 3 });
    setY(doc.y + 4);
  }

  if (role.bullets?.length) {
    bullets(role.bullets);
  }

  setY(doc.y + (role.spacingAfter ?? 12));
}

function addEducationRow(qualification, year, institution, detail) {
  ensureSpace(52);
  const y = doc.y;

  doc
    .font('Times-Bold')
    .fontSize(21)
    .fillColor(colors.gold)
    .text(year, M, y, { width: 58, lineBreak: false });

  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(colors.navy)
    .text(qualification, M + 62, y + 1, { width: contentWidth - 62 });
  setY(Math.max(doc.y + 2, y + 17));

  if (institution) {
    doc
      .font('Helvetica')
      .fontSize(9.6)
      .fillColor(colors.charcoal)
      .text(institution, M + 62, doc.y, { width: contentWidth - 62 });
    setY(doc.y + 2);
  }

  if (detail) {
    doc
      .font('Helvetica-Oblique')
      .fontSize(9)
      .fillColor(colors.muted)
      .text(detail, M + 62, doc.y, { width: contentWidth - 62 });
    setY(doc.y + 2);
  }

  const rowBottom = Math.max(doc.y + 2, y + 33);
  doc
    .moveTo(M + 62, rowBottom + 3)
    .lineTo(M + contentWidth, rowBottom + 3)
    .strokeColor(colors.light)
    .lineWidth(0.55)
    .stroke();
  setY(rowBottom + 10);
}

// Header band and portrait
doc.rect(0, 0, pageWidth, 162).fill(colors.navy);
doc.rect(0, 158, pageWidth, 4).fill(colors.gold);

const photo = { x: pageWidth - M - 88, y: 24, width: 88, height: 108 };
doc.image(photoPath, photo.x, photo.y, {
  cover: [photo.width - 4, photo.height - 4],
  align: 'center',
  valign: 'center',
});
doc
  .rect(photo.x - 2, photo.y - 2, photo.width, photo.height)
  .lineWidth(1.5)
  .strokeColor(colors.gold)
  .stroke();

doc
  .font('Times-Bold')
  .fontSize(31)
  .fillColor(colors.ivory)
  .text('SAUD SARDAR', M, 36, { width: contentWidth - 112, characterSpacing: 1.2 });

doc
  .font('Helvetica')
  .fontSize(10.6)
  .fillColor(colors.gold)
  .text('Senior Business Development and Operations Executive', M, 77, {
    width: contentWidth - 112,
    characterSpacing: 0.2,
  });

doc
  .font('Helvetica')
  .fontSize(8.2)
  .fillColor(colors.pale)
  .text('Hyderabad, India   •   +91 9121025270', M, 110, {
    width: contentWidth - 112,
    lineBreak: false,
  })
  .text('saud.sardar20689@gmail.com   •   English, Hindi', M, 125, {
    width: contentWidth - 112,
    lineBreak: false,
  });

doc
  .font('Helvetica')
  .fontSize(8.2)
  .fillColor(colors.pale)
  .text('LinkedIn', M, 140, {
    width: contentWidth - 112,
    lineBreak: false,
    link: 'https://www.linkedin.com/in/saud-sardar-15a15a53/',
  });

setY(195);

// Profile summary
sectionTitle('Profile Summary');
paragraph(
  'I am a business development and operations professional with 10+ years of experience across healthcare, EdTech and manufacturing. My strengths include patient consultation, sales strategy, B2B and B2C sales, channel and distributor management, package and fee negotiation, and client relationship management. I hold an MBA/PGDM in Marketing and Operations Management and bring a customer-centric approach and strong cross-functional coordination.'
);

// Core skills
sectionTitle('Core Skills');
paragraph(
  'Business Development  ·  B2B Sales  ·  B2C Sales  ·  Direct Sales  ·  Channel Sales  ·  Distributor Sales  ·  Dealer Management  ·  Presales  ·  Marketing  ·  Direct Marketing  ·  Concept Selling  ·  Inside Sales  ·  Retail Channel Sales  ·  Negotiation  ·  Client Relationship Management  ·  Channel Management  ·  Operations Management  ·  Market Research  ·  Competitive Monitoring  ·  Promotional Activities'
);

// Experience
sectionTitle('Professional Experience');
roles.forEach(addRole);

// Education
sectionTitle('Education');
addEducationRow(
  'MBA/PGDM',
  '2018',
  'Prestige Institute of Management and Research, Indore',
  'Marketing and Operations Management'
);
addEducationRow('B.Tech/B.E.', '2012', 'Samrat Ashok Technology Institution, Vidisha');
addEducationRow('12th', '2008');
addEducationRow('10th', '2005');

// Footers
const range = doc.bufferedPageRange();
for (let index = 0; index < range.count; index += 1) {
  doc.switchToPage(range.start + index);
  const pageHeight = doc.page.height;
  const originalBottomMargin = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;

  doc
    .moveTo(M, pageHeight - 44)
    .lineTo(M + contentWidth, pageHeight - 44)
    .strokeColor(colors.light)
    .lineWidth(0.7)
    .stroke();

  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(colors.muted)
    .text('Saud Sardar  ·  Senior Business Development and Operations Executive', M, pageHeight - 33, {
      width: contentWidth - 70,
      lineBreak: false,
    });

  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(colors.muted)
    .text(`${index + 1} / ${range.count}`, M, pageHeight - 33, {
      width: contentWidth,
      align: 'right',
      lineBreak: false,
    });

  doc.page.margins.bottom = originalBottomMargin;
}

doc.end();

await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});

const stats = fs.statSync(outputPath);
console.log(`[resume] Generated ${path.relative(process.cwd(), outputPath)} (${stats.size} bytes)`);
