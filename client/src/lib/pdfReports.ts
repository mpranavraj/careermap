import { jsPDF } from 'jspdf';
import type {
  AssessmentResponse,
  CareerMappingResult,
  JobReadinessResult,
} from '../types';

const INK: [number, number, number] = [28, 25, 23];
const MUTED: [number, number, number] = [100, 116, 139];
const TEAL: [number, number, number] = [15, 118, 110];
const BORDER: [number, number, number] = [226, 232, 240];
const BG_SOFT: [number, number, number] = [248, 250, 252];

function addHeader(doc: jsPDF, title: string, rightLabel: string) {
  doc.setFillColor(248, 247, 244);
  doc.rect(0, 0, 210, 20, 'F');
  doc.setDrawColor(...BORDER);
  doc.line(0, 20, 210, 20);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...TEAL);
  doc.text(title, 14, 12.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(rightLabel, 196, 12.5, { align: 'right' });
}

function addFooter(doc: jsPDF, pageNum: number, totalPages: number, label: string) {
  doc.setDrawColor(...BORDER);
  doc.line(14, 283, 196, 283);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text(label, 14, 289);
  doc.text(`Page ${pageNum} of ${totalPages}`, 196, 289, { align: 'right' });
}

// ============================================================================
// PILLAR 1: KNOW YOURSELF (16PERSONALITIES / NERIS) PDF
// ============================================================================
export function downloadKnowYourselfPdf(data: AssessmentResponse) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const { evaluation, profile } = data;

  addHeader(doc, 'NERIS TYPE EXPLORER® · KNOW YOURSELF REPORT', `Report #${data.shareCode}`);

  // Hero block
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(14, 26, 182, 38, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...TEAL);
  doc.text(`ROLE: ${evaluation.role.toUpperCase()}  ·  STRATEGY: ${evaluation.strategy.toUpperCase()}`, 20, 34);

  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text(`${profile.name} (${evaluation.fullCode})`, 20, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  const tagLines = doc.splitTextToSize(profile.tagline, 168);
  doc.text(tagLines, 20, 51);

  // 5 Continuous Trait Bars
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('5-Axis Continuous Trait Profile & Confidence Intervals', 14, 74);

  let y = 80;
  Object.values(evaluation.dimensions).forEach((dim) => {
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, y, 182, 22, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(`${dim.title}: ${dim.dominantPercent}% ${dim.dominantLabel}`, 18, y + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(
      `±${dim.confidenceMargin}% CI · Consistency ${dim.consistencyScore}% · ${dim.intensity}`,
      192,
      y + 6.5,
      { align: 'right' }
    );

    // Bar
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(18, y + 10.5, 174, 3.2, 1.5, 1.5, 'F');
    doc.setFillColor(...TEAL);
    const barW = (dim.dominantPercent / 100) * 174;
    const isLeft = dim.dominantCode === dim.leftCode;
    doc.roundedRect(isLeft ? 18 : 18 + (174 - barW), y + 10.5, barW, 3.2, 1.5, 1.5, 'F');

    doc.setFontSize(7.5);
    doc.text(`${dim.leftLabel} (${dim.leftPercent}%)`, 18, y + 18);
    doc.text(`${dim.rightLabel} (${dim.rightPercent}%)`, 192, y + 18, { align: 'right' });

    y += 25;
  });

  // Big Five OCEAN Box
  if (evaluation.bigFive) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text('Big Five (OCEAN) Equivalent & Psychometric Quality', 14, y + 6);

    const ocean = [
      ['Openness', evaluation.bigFive.openness],
      ['Conscientiousness', evaluation.bigFive.conscientiousness],
      ['Extraversion', evaluation.bigFive.extraversion],
      ['Agreeableness', evaluation.bigFive.agreeableness],
      ['Emotional Stability', evaluation.bigFive.emotionalStability],
    ] as const;

    ocean.forEach(([label, val], idx) => {
      const bx = 14 + idx * 37;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...BORDER);
      doc.roundedRect(bx, y + 10, 34, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(...TEAL);
      doc.text(`${val}%`, bx + 17, y + 19.5, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(...MUTED);
      doc.text(label, bx + 17, y + 26, { align: 'center' });
    });
  }

  addFooter(doc, 1, 2, 'CareerMap · Know Yourself (NERIS Type Explorer®)');

  // PAGE 2: 12 Influential Traits + Career, Growth, Relationships
  doc.addPage();
  addHeader(doc, `NERIS PROFILE: ${profile.name.toUpperCase()} (${evaluation.fullCode})`, `Report #${data.shareCode}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('12 Influential Character Traits', 14, 29);

  evaluation.influentialTraits.forEach((tr, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * 93;
    const ty = 34 + row * 16;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(x, ty, 89, 13.5, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(tr.name, x + 3, ty + 5.5);
    doc.setTextColor(...TEAL);
    doc.text(`${tr.score}%`, x + 86, ty + 5.5, { align: 'right' });

    doc.setFillColor(226, 232, 240);
    doc.rect(x + 3, ty + 8.5, 83, 2, 'F');
    doc.setFillColor(...TEAL);
    doc.rect(x + 3, ty + 8.5, (tr.score / 100) * 83, 2, 'F');
  });

  const secY = 136;
  const boxes = [
    { title: 'Signature Strengths', items: profile.strengths.map((s) => s.title) },
    { title: 'Top Career Paths', items: profile.careers.slice(0, 6) },
    { title: 'What Energizes You', items: profile.energizers },
    { title: 'Relationship Superpowers', items: profile.relationshipSuperpowers },
  ];

  boxes.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * 93;
    const by = secY + row * 68;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(x, by, 89, 62, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...TEAL);
    doc.text(b.title, x + 4, by + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    b.items.slice(0, 6).forEach((item, i) => {
      const lines = doc.splitTextToSize(`• ${item}`, 81);
      doc.text(lines[0], x + 4, by + 14 + i * 7.5);
    });
  });

  addFooter(doc, 2, 2, 'CareerMap · Know Yourself (NERIS Type Explorer®)');
  doc.save(`Know-Yourself-${evaluation.fullCode}-${data.shareCode}.pdf`);
}

// ============================================================================
// PILLAR 2: JOB READINESS SCALE (TRAITFIT 18-TRAIT STEN) PDF
// ============================================================================
export function downloadJobReadinessPdf(r: JobReadinessResult) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const totalPages = 4;

  // PAGE 1: Cover Scorecard (mirroring TraitFit Page 1)
  addHeader(doc, 'TRAITFIT · JOB READINESS SCALE (JRS)', `Report ID: ${r.reportId}`);

  doc.setFillColor(...TEAL);
  doc.roundedRect(14, 25, 68, 6, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('CANDIDATE ASSESSMENT · CAMPUS TO CAREER', 17, 29.2);

  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text(r.candidateName, 14, 41);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(r.institution, 14, 47);

  // Cohort box
  doc.setFillColor(...BG_SOFT);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(138, 25, 58, 30, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...INK);
  doc.text('COHORT METADATA', 142, 30.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text(`Age: ${r.cohort.age}   Gender: ${r.cohort.gender}`, 142, 36);
  doc.text(`Role: ${r.cohort.occupation}`, 142, 41);
  doc.text(`Edu: ${r.cohort.education}`, 142, 46);
  doc.text(`Country: ${r.cohort.country}`, 142, 51);

  // Metadata strip
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text(`ASSESSMENT DATE: ${r.assessedAt}     |     DURATION: ${r.durationMinutes} mins     |     INTEGRITY: ${r.responseIntegrity}`, 14, 63);

  // TraitFit Score Card
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(14, 68, 182, 48, 3, 3, 'FD');

  doc.setDrawColor(...TEAL);
  doc.setLineWidth(1.8);
  doc.circle(34, 90, 14, 'S');
  doc.setLineWidth(0.2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...TEAL);
  doc.text(`${r.traitFitScore.toFixed(2)}`, 34, 90, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text('/ 10 STEN', 34, 95.5, { align: 'center' });

  doc.setFillColor(254, 243, 199);
  doc.roundedRect(55, 74, 44, 6, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(146, 64, 14);
  doc.text(r.overallBand.toUpperCase(), 58, 78.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
  const summaryText = `Overall TraitFit Score is ${r.traitFitScore.toFixed(2)} / 10 (${r.overallPercentile}th percentile of cohort). ${r.signatureStrengths.map((s) => s.name).join(', ')} stand out as signature strengths, while ${r.priorityAreas.map((p) => p.name).join(', ')} represent priority development areas.`;
  doc.text(doc.splitTextToSize(summaryText, 134), 55, 86);

  // 0..10 STEN scale bar
  doc.setFillColor(239, 68, 68);
  doc.rect(20, 107, 68, 2.5, 'F'); // 0-4
  doc.setFillColor(245, 158, 11);
  doc.rect(88, 107, 51, 2.5, 'F'); // 4-7
  doc.setFillColor(16, 185, 129);
  doc.rect(139, 107, 51, 2.5, 'F'); // 7-10
  const markerX = 20 + (r.traitFitScore / 10) * 170;
  doc.setFillColor(...INK);
  doc.circle(markerX, 108.25, 2, 'F');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED);
  doc.text('Limited (0.00 - 3.99)', 20, 113);
  doc.text('Moderate (4.00 - 6.99)', 100, 113);
  doc.text('High (7.00 - 10.00)', 162, 113);

  // Fitness by Category
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);
  doc.text('FITNESS BY CATEGORY', 14, 126);

  r.categoryAverages.forEach((cat, idx) => {
    const cy = 131 + idx * 14;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, cy, 182, 11.5, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(`${cat.category} (${cat.traitCount} traits)`, 18, cy + 7);

    doc.setFillColor(226, 232, 240);
    doc.rect(70, cy + 4.5, 95, 2.5, 'F');
    doc.setFillColor(217, 119, 6);
    doc.rect(70, cy + 4.5, (cat.average / 10) * 95, 2.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.text(`${cat.average.toFixed(2)}`, 192, cy + 6.5, { align: 'right' });
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(cat.band.toUpperCase(), 192, cy + 10, { align: 'right' });
  });

  // Signature Strengths & Priority Areas
  const boxY = 194;
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  doc.roundedRect(14, boxY, 88, 72, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(6, 95, 70);
  doc.text('SIGNATURE STRENGTHS', 18, boxY + 8);
  r.signatureStrengths.forEach((s, i) => {
    const sy = boxY + 16 + i * 18;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(18, sy, 80, 14, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(s.name, 21, sy + 6);
    doc.setTextColor(6, 95, 70);
    doc.text(s.sten.toFixed(2), 95, sy + 6, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text(`${s.percentile}th percentile · ${s.band}`, 21, sy + 11);
  });

  doc.setFillColor(255, 247, 237);
  doc.setDrawColor(254, 215, 170);
  doc.roundedRect(108, boxY, 88, 72, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(154, 52, 18);
  doc.text('PRIORITY DEVELOPMENT AREAS', 112, boxY + 8);
  r.priorityAreas.forEach((p, i) => {
    const py = boxY + 16 + i * 18;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(112, py, 80, 14, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(p.name, 115, py + 6);
    doc.setTextColor(180, 83, 9);
    doc.text(p.sten.toFixed(2), 189, py + 6, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text(`${p.percentile}th percentile · ${p.band}`, 115, py + 11);
  });

  addFooter(doc, 1, totalPages, `TraitFit Job Readiness Scale · ${r.reportId}`);

  // PAGE 2: Profile Signature (Diverging from STEN 5.5) & Band Grouping
  doc.addPage();
  addHeader(doc, '01 · PROFILE SIGNATURE & BAND SUMMARY', `Report ID: ${r.reportId}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Deviation from Cohort Median (STEN 5.50)', 14, 29);

  const sortedTraits = [...r.traits].sort((a, b) => b.sten - a.sten);
  const centerLineX = 128;
  sortedTraits.forEach((t, idx) => {
    const ty = 35 + idx * 8.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...INK);
    doc.text(t.name, 14, ty + 3.5);

    doc.setDrawColor(203, 213, 225);
    doc.line(centerLineX, ty, centerLineX, ty + 6);

    const diff = t.sten - 5.5;
    const width = Math.abs(diff) * 11;
    doc.setFillColor(diff >= 0 ? 15 : 51, diff >= 0 ? 118 : 65, diff >= 0 ? 110 : 85);
    if (diff >= 0) {
      doc.rect(centerLineX, ty + 1, width, 4, 'F');
      doc.text(t.sten.toFixed(2), centerLineX + width + 2, ty + 4);
    } else {
      doc.rect(centerLineX - width, ty + 1, width, 4, 'F');
      doc.text(t.sten.toFixed(2), centerLineX - width - 9, ty + 4);
    }
  });

  // Conflict Style Portfolio
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);
  doc.text('Thomas-Kilmann Conflict Style Portfolio', 14, 194);
  Object.entries(r.conflictPortfolio).forEach(([mode, val], idx) => {
    const my = 200 + idx * 11;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(mode, 14, my + 4);
    doc.setFillColor(226, 232, 240);
    doc.rect(52, my + 1, 115, 3.5, 'F');
    doc.setFillColor(217, 119, 6);
    doc.rect(52, my + 1, (val / 10) * 115, 3.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text(val.toFixed(2), 175, my + 4);
  });

  addFooter(doc, 2, totalPages, `TraitFit Job Readiness Scale · ${r.reportId}`);

  // PAGE 3: Six-Month Development Plan & Category Snapshot
  doc.addPage();
  addHeader(doc, '02 · SIX-MONTH DEVELOPMENT PLAN', `Report ID: ${r.reportId}`);

  const phases = [
    { title: 'Phase 1 · Next 30 Days (Foundations)', items: r.sixMonthPlan.phase1 },
    { title: 'Phase 2 · Months 2 to 3 (Build)', items: r.sixMonthPlan.phase2 },
    { title: 'Phase 3 · Months 4 to 6 (Sustain & Stretch)', items: r.sixMonthPlan.phase3 },
  ];

  phases.forEach((ph, idx) => {
    const px = 14 + idx * 62;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(px, 28, 58, 120, 2, 2, 'FD');
    doc.setFillColor(...TEAL);
    doc.rect(px, 28, 58, 3, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(ph.title, 52), px + 3, 37);

    ph.items.forEach((it, j) => {
      const iy = 49 + j * 31;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...TEAL);
      doc.text(it.trait, px + 3, iy);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...MUTED);
      doc.text(doc.splitTextToSize(it.action, 51), px + 3, iy + 5);
    });
  });

  doc.setFillColor(30, 41, 59);
  doc.roundedRect(14, 158, 182, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('TRACKING PROGRESS', 19, 166);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    doc.splitTextToSize(
      `Retake the Job Readiness Scale after six months. The goal is to move the ${r.bandCounts.low} Low-band traits into the Moderate band and lift your TraitFit Score above ${r.traitFitScore.toFixed(2)}.`,
      170
    ),
    19,
    173
  );

  addFooter(doc, 3, totalPages, `TraitFit Job Readiness Scale · ${r.reportId}`);

  // PAGE 4: Full 18-Trait Score Reference Table
  doc.addPage();
  addHeader(doc, '03 · FULL 18-TRAIT SCORE REFERENCE', `Report ID: ${r.reportId}`);

  doc.setFillColor(30, 41, 59);
  doc.rect(14, 26, 182, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('TRAIT', 18, 32);
  doc.text('CATEGORY', 82, 32);
  doc.text('STEN', 120, 32);
  doc.text('PERCENTILE', 146, 32);
  doc.text('BAND', 176, 32);

  r.traits.forEach((t, idx) => {
    const ry = 35 + idx * 12.5;
    if (idx % 2 === 1) {
      doc.setFillColor(...BG_SOFT);
      doc.rect(14, ry, 182, 12.5, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(t.name, 18, ry + 8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...MUTED);
    doc.text(t.category, 82, ry + 8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...INK);
    doc.text(t.sten.toFixed(2), 120, ry + 8);
    doc.setFont('helvetica', 'normal');
    doc.text(`${t.percentile}th`, 146, ry + 8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(t.band === 'High' ? 6 : t.band === 'Low' ? 185 : 180, t.band === 'High' ? 95 : t.band === 'Low' ? 28 : 83, t.band === 'High' ? 70 : t.band === 'Low' ? 28 : 9);
    doc.text(t.band.toUpperCase(), 176, ry + 8);
  });

  addFooter(doc, 4, totalPages, `TraitFit Job Readiness Scale · ${r.reportId}`);
  doc.save(`Job-Readiness-${r.candidateName.replace(/\s+/g, '-')}-${r.reportId}.pdf`);
}

// ============================================================================
// PILLAR 3: CAREER MAPPING (HIGH5 CERTIFICATE + CLIFTON 34) PDF
// ============================================================================
export function downloadCareerMappingPdf(r: CareerMappingResult) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  // PAGE 1: HIGH5 Strengths Certificate (inspired by HIGH5 PDF)
  doc.setDrawColor(...INK);
  doc.setLineWidth(1.2);
  doc.rect(6, 6, 198, 285);
  doc.setLineWidth(0.2);

  // Gold ribbon top right
  doc.setFillColor(245, 197, 24);
  doc.rect(140, 6, 46, 56, 'F');
  doc.triangle(140, 62, 186, 62, 163, 74, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
  doc.text('STRENGTHS', 163, 24, { align: 'center' });
  doc.text('CERTIFICATE', 163, 29, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Test Date:', 163, 46, { align: 'center' });
  doc.text(r.assessedAt, 163, 51, { align: 'center' });

  // Left Brand & Candidate Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('HIGH', 20, 24);
  doc.setFillColor(245, 197, 24);
  doc.rect(31, 19, 6, 6.5, 'F');
  doc.text('5', 32.8, 24);
  doc.text('TEST  ·  CAREERMAP', 39, 24);

  doc.setFontSize(26);
  doc.text(r.candidateName, 20, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text('has successfully completed the HIGH5 + CliftonStrengths', 20, 58);
  doc.text('Career Mapping assessment with the following top strengths:', 20, 64);

  // Gray lower canvas
  doc.setFillColor(248, 249, 250);
  doc.rect(7, 84, 196, 195, 'F');

  const circleColors: Record<string, [number, number, number]> = {
    Thinking: [56, 189, 248],
    Feeling: [16, 185, 129],
    Motivating: [245, 158, 11],
    Doing: [139, 92, 246],
  };

  r.top5High5.forEach((s, idx) => {
    const sy = 98 + idx * 36;
    const col = circleColors[s.domain] || [56, 189, 248];
    doc.setFillColor(...col);
    doc.circle(26, sy + 2, 4.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(String(s.rank), 26, sy + 3.2, { align: 'center' });

    doc.setFontSize(13);
    doc.setTextColor(...INK);
    doc.text(`${s.name}`, 35, sy + 3.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...TEAL);
    doc.text(`${s.domain.toUpperCase()} DOMAIN · ${s.score}%`, 188, sy + 3.5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81);
    doc.text(doc.splitTextToSize(s.description, 152), 35, sy + 10);
  });

  addFooter(doc, 1, 2, `Certificate ID: ${r.certificateId} · HIGH5 + CliftonStrengths Career Mapping`);

  // PAGE 2: CliftonStrengths 34-Theme & Career Map
  doc.addPage();
  addHeader(doc, 'CLIFTONSTRENGTHS® 4-DOMAIN & CAREER MAPPING', `ID: ${r.certificateId}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('CliftonStrengths 4-Domain Profile', 14, 29);

  Object.entries(r.cliftonDomainProfile).forEach(([dom, val], idx) => {
    const dx = 14 + idx * 46;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(dx, 34, 43, 22, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(...TEAL);
    doc.text(`${val}%`, dx + 21.5, 44, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK);
    doc.text(dom, dx + 21.5, 51, { align: 'center' });
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Top 5 CliftonStrengths Themes', 14, 68);

  r.top5Clifton.forEach((c, idx) => {
    const cy = 73 + idx * 14;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, cy, 182, 11.5, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(`#${c.rank}  ${c.name}`, 18, cy + 7.2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(c.domain, 70, cy + 7.2);
    doc.text(doc.splitTextToSize(c.description, 85)[0], 106, cy + 7.2);
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Top Recommended Career Tracks', 14, 152);

  r.recommendedCareers.forEach((car, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 14 + col * 93;
    const cy = 157 + row * 19;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(cx, cy, 89, 16, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(car.title, cx + 4, cy + 6.5);
    doc.setTextColor(...TEAL);
    doc.text(`${car.fitScore}% Fit`, cx + 85, cy + 6.5, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(car.why, cx + 4, cy + 12);
  });

  // Blind spots & environment
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(14, 238, 182, 36, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text('Ideal Environment & Blind Spots to Watch', 18, 245);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  [...r.idealEnvironment.slice(0, 2), ...r.blindSpots.slice(0, 2)].forEach((line, i) => {
    doc.text(`• ${line}`, 18, 252 + i * 5.5);
  });

  addFooter(doc, 2, 2, `Certificate ID: ${r.certificateId} · HIGH5 + CliftonStrengths Career Mapping`);
  doc.save(`Career-Mapping-${r.candidateName.replace(/\s+/g, '-')}-${r.certificateId}.pdf`);
}
