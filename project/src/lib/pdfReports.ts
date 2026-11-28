import { jsPDF } from 'jspdf';
import type {
  AssessmentResponse,
  CareerMappingResult,
  JobReadinessResult,
} from './psychometricTypes';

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
  doc.setFontSize(9.5);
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
// PILLAR 1: KNOW YOURSELF (6-PAGE EXECUTIVE DOSSIER)
// ============================================================================
export function downloadKnowYourselfPdf(data: AssessmentResponse) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const { evaluation, profile } = data;
  const totalPages = 6;
  const footerLabel = `CareerMapÂ® Â· Know Yourself Dossier Â· #${data.shareCode}`;

  // PAGE 1: Executive Identity & 5-Axis Spectrums
  addHeader(doc, 'CAREERMAPÂ® Â· KNOW YOURSELF DOSSIER', `Report #${data.shareCode}`);

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(14, 26, 182, 46, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...TEAL);
  doc.text(`ROLE: ${evaluation.role.toUpperCase()}  Â·  STRATEGY: ${evaluation.strategy.toUpperCase()}`, 20, 34);

  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text(`${profile.name} (${evaluation.fullCode})`, 20, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(doc.splitTextToSize(profile.tagline, 168), 20, 51);
  doc.setFontSize(8.5);
  doc.text(doc.splitTextToSize(profile.overview[0] || '', 168), 20, 61);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('5-Axis Continuous Trait Spectrums (with 95% Confidence Bands)', 14, 82);

  let y = 88;
  Object.values(evaluation.dimensions).forEach((dim) => {
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, y, 182, 34, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(`${dim.title}: ${dim.dominantPercent}% ${dim.dominantLabel}`, 18, y + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...MUTED);
    doc.text(
      `Â±${dim.confidenceMargin}% CI Â· Consistency ${dim.consistencyScore}% Â· ${dim.intensity}`,
      192,
      y + 6.5,
      { align: 'right' }
    );

    doc.setFillColor(226, 232, 240);
    doc.roundedRect(18, y + 10.5, 174, 3, 1.5, 1.5, 'F');
    doc.setFillColor(...TEAL);
    const barW = (dim.dominantPercent / 100) * 174;
    const isLeft = dim.dominantCode === dim.leftCode;
    doc.roundedRect(isLeft ? 18 : 18 + (174 - barW), y + 10.5, barW, 3, 1.5, 1.5, 'F');

    doc.setFontSize(7.5);
    doc.text(`${dim.leftLabel} (${dim.leftPercent}%)`, 18, y + 18);
    doc.text(`${dim.rightLabel} (${dim.rightPercent}%)`, 192, y + 18, { align: 'right' });

    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text(doc.splitTextToSize(dim.explanation, 174).slice(0, 2), 18, y + 24);

    y += 37;
  });

  addFooter(doc, 1, totalPages, footerLabel);

  // PAGE 2: 15 Sub-Facets + Big Five OCEAN + Psychometric Reliability
  doc.addPage();
  addHeader(doc, '02 Â· SUB-FACETS, FIVE-FACTOR PROJECTION & RELIABILITY', `Report #${data.shareCode}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('15 Behavioral Sub-Facets Across All 5 Dimensions', 14, 30);

  let fy = 36;
  Object.values(evaluation.dimensions).forEach((dim) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, fy, 182, 28, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...TEAL);
    doc.text(`${dim.title} (${dim.bigFiveEquivalent})`, 18, fy + 6.5);

    (dim.facets || []).forEach((f, idx) => {
      const fx = 18 + idx * 59;
      doc.setFillColor(...BG_SOFT);
      doc.roundedRect(fx, fy + 10, 56, 14, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...INK);
      doc.text(f.name, fx + 3, fy + 15.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...TEAL);
      doc.text(f.label, fx + 3, fy + 21);
    });
    fy += 32;
  });

  if (evaluation.bigFive && evaluation.psychometrics) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text('Five-Factor (OCEAN) Projection & Psychometric Audit', 14, 204);

    const ocean = [
      ['Openness', evaluation.bigFive.openness],
      ['Conscientiousness', evaluation.bigFive.conscientiousness],
      ['Extraversion', evaluation.bigFive.extraversion],
      ['Agreeableness', evaluation.bigFive.agreeableness],
      ['Emotional Stability', evaluation.bigFive.emotionalStability],
    ] as const;

    ocean.forEach(([label, val], idx) => {
      const bx = 14 + idx * 37;
      doc.setFillColor(...BG_SOFT);
      doc.setDrawColor(...BORDER);
      doc.roundedRect(bx, 209, 34, 22, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...TEAL);
      doc.text(`${val}%`, bx + 17, 219.5, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(...MUTED);
      doc.text(label, bx + 17, 227, { align: 'center' });
    });

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, 237, 182, 30, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(
      `Internal Consistency: ${evaluation.psychometrics.overallConsistency}%  Â·  Style: ${evaluation.psychometrics.responseStyle}`,
      18,
      245
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(doc.splitTextToSize(evaluation.psychometrics.reliabilityNote, 174), 18, 252);
  }

  addFooter(doc, 2, totalPages, footerLabel);

  // PAGE 3: 12 Behavioral Drivers
  doc.addPage();
  addHeader(doc, '03 Â· 12 INFLUENTIAL BEHAVIORAL DRIVERS', `Report #${data.shareCode}`);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Your Personal Trait Scores vs. Archetype Baseline', 14, 30);

  evaluation.influentialTraits.forEach((tr, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * 93;
    const ty = 36 + row * 38;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(x, ty, 89, 34, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(tr.name, x + 4, ty + 7);
    doc.setTextColor(...TEAL);
    doc.text(`${tr.score}%`, x + 85, ty + 7, { align: 'right' });

    doc.setFillColor(226, 232, 240);
    doc.rect(x + 4, ty + 10.5, 81, 2.5, 'F');
    doc.setFillColor(...TEAL);
    doc.rect(x + 4, ty + 10.5, (tr.score / 100) * 81, 2.5, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(`Type Baseline: ${tr.typeAverage}%`, x + 4, ty + 18);
    doc.text(doc.splitTextToSize(tr.description, 81), x + 4, ty + 23.5);
  });

  addFooter(doc, 3, totalPages, footerLabel);

  // PAGE 4: Career Architecture
  doc.addPage();
  addHeader(doc, '04 Â· CAREER ARCHITECTURE & WORKPLACE HABITS', `Report #${data.shareCode}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('10 High-Alignment Career Paths', 14, 30);

  profile.careers.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 14 + col * 93;
    const cy = 35 + row * 11;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(cx, cy, 89, 8.5, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(`${idx + 1}. ${c}`, cx + 4, cy + 5.8);
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Signature Strengths & Priority Blind Spots', 14, 98);

  profile.strengths.forEach((s, i) => {
    const sy = 104 + i * 26;
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(167, 243, 208);
    doc.roundedRect(14, sy, 89, 23, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(6, 95, 70);
    doc.text(s.title, 17, sy + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(s.description, 82), 17, sy + 12);
  });

  profile.weaknesses.forEach((w, i) => {
    const wy = 104 + i * 26;
    doc.setFillColor(255, 247, 237);
    doc.setDrawColor(254, 215, 170);
    doc.roundedRect(107, wy, 89, 23, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(154, 52, 18);
    doc.text(w.title, 110, wy + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(w.description, 82), 110, wy + 12);
  });

  addFooter(doc, 4, totalPages, footerLabel);

  // PAGE 5: Personal Growth, Energizers, Drainers & Identity Nuance
  doc.addPage();
  addHeader(doc, '05 Â· PERSONAL GROWTH & IDENTITY NUANCE (-A vs -T)', `Report #${data.shareCode}`);

  const listPanels = [
    { title: 'What Energizes You', items: profile.energizers, x: 14, y: 28 },
    { title: 'What Drains You', items: profile.drainers, x: 107, y: 28 },
  ];
  listPanels.forEach((p) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(p.x, p.y, 89, 76, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...TEAL);
    doc.text(p.title, p.x + 5, p.y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    p.items.forEach((it, idx) => {
      doc.text(doc.splitTextToSize(`â€¢ ${it}`, 79), p.x + 5, p.y + 16 + idx * 9.5);
    });
  });

  if (profile.identityVariants) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text('Assertive (-A) vs. Turbulent (-T) Expression', 14, 118);

    [profile.identityVariants.assertive, profile.identityVariants.turbulent].forEach((v, idx) => {
      const vx = 14 + idx * 93;
      doc.setFillColor(...BG_SOFT);
      doc.setDrawColor(...BORDER);
      doc.roundedRect(vx, 124, 89, 140, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...TEAL);
      doc.text(`${v.code} Â· ${v.label}`, vx + 5, 133);
      doc.setFontSize(8.5);
      doc.setTextColor(...INK);
      doc.text(doc.splitTextToSize(v.headline, 79), vx + 5, 140);

      const blocks = [
        ['Mindset', v.coreMindset],
        ['Under Stress', v.stressResponse],
        ['Career Style', v.careerStyle],
        ['Relationships', v.relationshipStyle],
        ['Watch Out', v.keyRisk],
        ['Growth Tip', v.growthTip],
      ];
      let by = 152;
      blocks.forEach(([lbl, txt]) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(...INK);
        doc.text(`${lbl}:`, vx + 5, by);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...MUTED);
        const lines = doc.splitTextToSize(txt, 79);
        doc.text(lines, vx + 5, by + 4);
        by += 4 + lines.length * 3.8 + 3;
      });
    });
  }

  addFooter(doc, 5, totalPages, footerLabel);

  // PAGE 6: Relationships & Deep Archetype Essays
  doc.addPage();
  addHeader(doc, '06 Â· RELATIONSHIPS & ARCHETYPE SYNTHESIS', `Report #${data.shareCode}`);

  const relPanels = [
    { title: 'Relationship Superpowers', items: profile.relationshipSuperpowers, x: 14 },
    { title: 'Relationship Pitfalls', items: profile.relationshipPitfalls, x: 107 },
  ];
  relPanels.forEach((p) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(p.x, 28, 89, 76, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...TEAL);
    doc.text(p.title, p.x + 5, 36);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    p.items.forEach((it, idx) => {
      doc.text(doc.splitTextToSize(`â€¢ ${it}`, 79), p.x + 5, 44 + idx * 9.5);
    });
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Core Behavioral Synthesis', 14, 118);

  let py = 125;
  profile.sections.slice(0, 4).forEach((sec) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...TEAL);
    doc.text(`${sec.title} â€” ${sec.subtitle}`, 14, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    const lines = doc.splitTextToSize(sec.paragraphs[0] || '', 182);
    doc.text(lines, 14, py + 5);
    py += 8 + lines.length * 4 + 4;
  });

  addFooter(doc, 6, totalPages, footerLabel);
  doc.save(`Know-Yourself-${evaluation.fullCode}-${data.shareCode}.pdf`);
}

// ============================================================================
// PILLAR 2: JOB READINESS SCALE (11-PAGE EMPLOYER-READY PSYCHOMETRIC RESUME)
// ============================================================================
export function downloadJobReadinessPdf(r: JobReadinessResult) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const totalPages = 11;
  const footerLabel = `CareerMapÂ® Â· Employer-Ready Job Readiness Dossier Â· ${r.reportId}`;

  // PAGE 1: Executive Scorecard
  addHeader(doc, 'CAREERMAPÂ® Â· JOB READINESS SCALE (JRS)', `Report ID: ${r.reportId}`);

  doc.setFillColor(...TEAL);
  doc.roundedRect(14, 25, 74, 6, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('CANDIDATE ASSESSMENT Â· CAMPUS TO CAREER', 17, 29.2);

  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text(r.candidateName, 14, 41);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(r.institution, 14, 47);

  doc.setFillColor(...BG_SOFT);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(138, 25, 58, 30, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...INK);
  doc.text('CANDIDATE COHORT', 142, 30.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...MUTED);
  doc.text(`Age: ${r.cohort.age}   Gender: ${r.cohort.gender}`, 142, 36);
  doc.text(`Role: ${r.cohort.occupation}`, 142, 41);
  doc.text(`Edu: ${r.cohort.education}`, 142, 46);
  doc.text(`Country: ${r.cohort.country}`, 142, 51);

  doc.setFontSize(8);
  doc.text(`ASSESSMENT DATE: ${r.assessedAt}     |     DURATION: ${r.durationMinutes} mins     |     INTEGRITY: ${r.responseIntegrity}`, 14, 63);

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
  doc.roundedRect(55, 74, 46, 6, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(146, 64, 14);
  doc.text(r.overallBand.toUpperCase(), 58, 78.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
  const summaryText = `Overall Readiness Score is ${r.traitFitScore.toFixed(2)} / 10 (${r.overallPercentile}th percentile of cohort). ${r.signatureStrengths.map((s) => s.name).join(', ')} stand out as signature assets, while ${r.priorityAreas.map((p) => p.name).join(', ')} represent priority development areas.`;
  doc.text(doc.splitTextToSize(summaryText, 134), 55, 86);

  doc.setFillColor(239, 68, 68);
  doc.rect(20, 107, 68, 2.5, 'F');
  doc.setFillColor(245, 158, 11);
  doc.rect(88, 107, 51, 2.5, 'F');
  doc.setFillColor(16, 185, 129);
  doc.rect(139, 107, 51, 2.5, 'F');
  doc.setFillColor(...INK);
  doc.circle(20 + (r.traitFitScore / 10) * 170, 108.25, 2, 'F');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED);
  doc.text('Limited (0.00 - 3.99)', 20, 113);
  doc.text('Moderate (4.00 - 6.99)', 100, 113);
  doc.text('High (7.00 - 10.00)', 162, 113);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);
  doc.text('READINESS BY CATEGORY', 14, 126);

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
    doc.text(`${s.percentile}th percentile Â· ${s.band}`, 21, sy + 11);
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
    doc.text(`${p.percentile}th percentile Â· ${p.band}`, 115, py + 11);
  });

  addFooter(doc, 1, totalPages, footerLabel);

  // PAGE 2: Profile Signature & Band Grouping
  doc.addPage();
  addHeader(doc, '01 Â· PROFILE SIGNATURE & BAND GROUPING', `Report ID: ${r.reportId}`);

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

  // Band Columns
  const bandCols = [
    { title: `HIGH BAND (${r.bandCounts.high})`, items: r.traits.filter((t) => t.band === 'High'), x: 14, fill: [236, 253, 245] as [number, number, number] },
    { title: `MODERATE BAND (${r.bandCounts.moderate})`, items: r.traits.filter((t) => t.band === 'Moderate'), x: 76, fill: [255, 251, 235] as [number, number, number] },
    { title: `LOW BAND (${r.bandCounts.low})`, items: r.traits.filter((t) => t.band === 'Low'), x: 138, fill: [254, 242, 242] as [number, number, number] },
  ];
  bandCols.forEach((col) => {
    doc.setFillColor(...col.fill);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(col.x, 192, 58, 82, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(col.title, col.x + 3, 199);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    col.items.slice(0, 11).forEach((it, idx) => {
      doc.text(`${it.name} (${it.sten.toFixed(1)})`, col.x + 3, 206 + idx * 5.8);
    });
  });

  addFooter(doc, 2, totalPages, footerLabel);

  // PAGES 3â€“8: ALL 18 TRAITS IN FULL DETAIL (3 traits per page)
  for (let p = 0; p < 6; p++) {
    doc.addPage();
    const pageNum = 3 + p;
    addHeader(doc, `02 Â· DETAILED TRAIT EVIDENCE (${p * 3 + 1}â€“${p * 3 + 3} OF 18)`, `Report ID: ${r.reportId}`);

    const slice = r.traits.slice(p * 3, p * 3 + 3);
    slice.forEach((t, idx) => {
      const ty = 26 + idx * 84;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...BORDER);
      doc.roundedRect(14, ty, 182, 79, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...INK);
      doc.text(t.name, 19, ty + 8);

      doc.setFontSize(7.5);
      doc.setTextColor(...MUTED);
      doc.text(`${t.category.toUpperCase()} Â· ${t.percentile}th percentile Â· ${t.band.toUpperCase()} BAND`, 19, ty + 13.5);

      doc.setFontSize(15);
      doc.setTextColor(...TEAL);
      doc.text(t.sten.toFixed(2), 191, ty + 10, { align: 'right' });

      // Spectrum bar
      doc.setFillColor(226, 232, 240);
      doc.rect(19, ty + 17, 172, 2.8, 'F');
      doc.setFillColor(t.band === 'High' ? 15 : t.band === 'Low' ? 220 : 217, t.band === 'High' ? 118 : t.band === 'Low' ? 38 : 119, t.band === 'High' ? 110 : t.band === 'Low' ? 38 : 6);
      doc.rect(19, ty + 17, (t.sten / 10) * 172, 2.8, 'F');

      // Analysis box
      doc.setFillColor(51, 65, 85);
      doc.roundedRect(19, ty + 22, 172, 15, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(255, 255, 255);
      doc.text(doc.splitTextToSize(t.analysis, 164), 22, ty + 27);

      // Behaviours & Development Plan
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...INK);
      doc.text('LIKELY OBSERVABLE BEHAVIOURS', 19, ty + 43);
      doc.text(`DEVELOPMENT PLAN Â· ${t.planType}`, 107, ty + 43);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...MUTED);
      t.behaviours.slice(0, 3).forEach((b, bi) => {
        doc.text(doc.splitTextToSize(`â€¢ ${b}`, 82), 19, ty + 48.5 + bi * 9.5);
      });
      t.actions.slice(0, 3).forEach((a, ai) => {
        doc.text(doc.splitTextToSize(`â€¢ ${a}`, 82), 107, ty + 48.5 + ai * 9.5);
      });
    });

    addFooter(doc, pageNum, totalPages, footerLabel);
  }

  // PAGE 9: Conflict Style Portfolio & Category Snapshot
  doc.addPage();
  addHeader(doc, '03 Â· CONFLICT STYLE PORTFOLIO & CATEGORY SNAPSHOT', `Report ID: ${r.reportId}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Five-Mode Conflict Resolution Portfolio', 14, 30);

  Object.entries(r.conflictPortfolio).forEach(([mode, val], idx) => {
    const my = 38 + idx * 14;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, my, 182, 11, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(mode, 18, my + 7);
    doc.setFillColor(226, 232, 240);
    doc.rect(58, my + 4.2, 110, 2.8, 'F');
    doc.setFillColor(217, 119, 6);
    doc.rect(58, my + 4.2, (val / 10) * 110, 2.8, 'F');
    doc.text(val.toFixed(2), 192, my + 7, { align: 'right' });
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Category Snapshot Summary', 14, 122);

  r.categoryAverages.forEach((cat, idx) => {
    const cy = 128 + idx * 24;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, cy, 182, 20, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(`${cat.category} â€” Avg STEN ${cat.average.toFixed(2)} (${cat.band})`, 18, cy + 7.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(
      `Highest Trait: ${cat.highestTrait.name} (${cat.highestTrait.sten.toFixed(2)})   |   Lowest Trait: ${cat.lowestTrait.name} (${cat.lowestTrait.sten.toFixed(2)})`,
      18,
      cy + 14.5
    );
  });

  addFooter(doc, 9, totalPages, footerLabel);

  // PAGE 10: Six-Month Development Plan
  doc.addPage();
  addHeader(doc, '04 Â· SIX-MONTH DEVELOPMENT ROADMAP', `Report ID: ${r.reportId}`);

  const phases = [
    { title: 'Phase 1 Â· Next 30 Days (Foundations)', items: r.sixMonthPlan.phase1 },
    { title: 'Phase 2 Â· Months 2 to 3 (Build)', items: r.sixMonthPlan.phase2 },
    { title: 'Phase 3 Â· Months 4 to 6 (Sustain & Stretch)', items: r.sixMonthPlan.phase3 },
  ];
  phases.forEach((ph, idx) => {
    const px = 14 + idx * 62;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(px, 28, 58, 125, 2, 2, 'FD');
    doc.setFillColor(...TEAL);
    doc.rect(px, 28, 58, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(ph.title, 52), px + 3, 37);

    ph.items.forEach((it, j) => {
      const iy = 50 + j * 32;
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
  doc.roundedRect(14, 165, 182, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('TRACKING PROGRESS', 19, 173);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    doc.splitTextToSize(
      `Retake the Job Readiness Scale after six months. Target moving the ${r.bandCounts.low} Low-band traits into the Moderate band and lifting your TraitFit Score above ${r.traitFitScore.toFixed(2)}.`,
      170
    ),
    19,
    180
  );

  addFooter(doc, 10, totalPages, footerLabel);

  // PAGE 11: Full 18-Trait Score Reference Table
  doc.addPage();
  addHeader(doc, '05 Â· FULL 18-TRAIT SCORE REFERENCE TABLE', `Report ID: ${r.reportId}`);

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

  addFooter(doc, 11, totalPages, footerLabel);
  doc.save(`Job-Readiness-${r.candidateName.replace(/\s+/g, '-')}-${r.reportId}.pdf`);
}

// ============================================================================
// PILLAR 3: CAREER MAPPING (6-PAGE STRENGTHS DNA & ROLE MAPPING DOSSIER)
// ============================================================================
export function downloadCareerMappingPdf(r: CareerMappingResult) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const totalPages = 6;
  const footerLabel = `CareerMapÂ® Â· Strengths DNA & Role Mapping Â· ${r.certificateId}`;

  // PAGE 1: Strengths DNA Certificate
  doc.setDrawColor(...INK);
  doc.setLineWidth(1.2);
  doc.rect(6, 6, 198, 285);
  doc.setLineWidth(0.2);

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
  doc.text('Date:', 163, 46, { align: 'center' });
  doc.text(r.assessedAt, 163, 51, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('CAREERMAPÂ®  Â·  STRENGTHS DNA', 20, 24);

  doc.setFontSize(26);
  doc.text(r.candidateName, 20, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text('has completed the 60-item Strengths DNA & Role Mapping', 20, 58);
  doc.text('Inventory with the following Top 5 Signature Talent Drivers:', 20, 64);

  doc.setFillColor(248, 249, 250);
  doc.rect(7, 84, 196, 195, 'F');

  const circleColors: Record<string, [number, number, number]> = {
    Cognition: [56, 189, 248],
    Connection: [16, 185, 129],
    Influence: [245, 158, 11],
    Execution: [139, 92, 246],
  };

  r.top5Drivers.forEach((s, idx) => {
    const sy = 98 + idx * 36;
    const col = circleColors[s.quadrant] || [56, 189, 248];
    doc.setFillColor(...col);
    doc.circle(26, sy + 2, 4.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(String(s.rank), 26, sy + 3.2, { align: 'center' });

    doc.setFontSize(13);
    doc.setTextColor(...INK);
    doc.text(s.name, 35, sy + 3.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...TEAL);
    doc.text(`${s.quadrant.toUpperCase()} QUADRANT Â· ${s.score}%`, 188, sy + 3.5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81);
    doc.text(doc.splitTextToSize(s.description, 152), 35, sy + 10);
  });

  addFooter(doc, 1, totalPages, footerLabel);

  // PAGE 2: 4-Quadrant Energy & 4 Work-Domain Role DNA
  doc.addPage();
  addHeader(doc, '02 Â· 4-QUADRANT ENERGY & WORK-DOMAIN DNA', `ID: ${r.certificateId}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Talent Quadrant Profile (20 Core Drivers)', 14, 30);

  Object.entries(r.quadrantProfile).forEach(([q, val], idx) => {
    const qx = 14 + idx * 46;
    doc.setFillColor(...BG_SOFT);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(qx, 36, 43, 24, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(...TEAL);
    doc.text(`${val}%`, qx + 21.5, 47, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(q, qx + 21.5, 55, { align: 'center' });
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('4 Work-Domain Role Profile (34 Competencies)', 14, 74);

  Object.entries(r.roleDomainProfile).forEach(([dom, val], idx) => {
    const dy = 80 + idx * 16;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, dy, 182, 13, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(dom, 18, dy + 8);
    doc.setFillColor(226, 232, 240);
    doc.rect(65, dy + 5, 105, 3, 'F');
    doc.setFillColor(...TEAL);
    doc.rect(65, dy + 5, (val / 100) * 105, 3, 'F');
    doc.text(`${val}%`, 192, dy + 8, { align: 'right' });
  });

  doc.setFillColor(...BG_SOFT);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(14, 152, 182, 30, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  doc.text(`Operating Archetype: ${r.archetypeStyle} Â· Consistency ${r.consistencyScore}%`, 19, 162);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(
    doc.splitTextToSize(
      r.archetypeStyle === 'Domain Specialist'
        ? 'Your top strengths cluster tightly within 1â€“2 quadrants, giving you deep specialist leverage in focused environments.'
        : 'Your top strengths span 3+ quadrants, making you a versatile multi-domain integrator across strategy, people, and execution.',
      170
    ),
    19,
    170
  );

  addFooter(doc, 2, totalPages, footerLabel);

  // PAGE 3: All 20 Core Talent Drivers Ranked
  doc.addPage();
  addHeader(doc, '03 Â· ALL 20 CORE TALENT DRIVERS RANKED', `ID: ${r.certificateId}`);

  r.all20Drivers.forEach((d, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * 93;
    const y = 26 + row * 24;
    doc.setFillColor(idx < 5 ? 236 : 255, idx < 5 ? 253 : 255, idx < 5 ? 245 : 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(x, y, 89, 21, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(`#${d.rank} ${d.name}`, x + 3, y + 6);
    doc.setTextColor(...TEAL);
    doc.text(`${d.score}%`, x + 86, y + 6, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text(`${d.quadrant} Â· ${doc.splitTextToSize(d.description, 80)[0]}`, x + 3, y + 12.5);
  });

  addFooter(doc, 3, totalPages, footerLabel);

  // PAGE 4: Full 34 Role-Competency Sequence
  doc.addPage();
  addHeader(doc, '04 Â· FULL 34 ROLE-COMPETENCY SEQUENCE', `ID: ${r.certificateId}`);

  r.all34Competencies.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 14 + col * 93;
    const y = 26 + row * 14.5;
    doc.setFillColor(idx < 10 ? 248 : 255, idx < 10 ? 250 : 255, idx < 10 ? 252 : 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(x, y, 89, 12, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(`#${c.rank} ${c.name}`, x + 3, y + 5.2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text(`${c.domain} Â· ${c.score}%`, x + 3, y + 9.5);
  });

  addFooter(doc, 4, totalPages, footerLabel);

  // PAGE 5: Role Mapping & Career Tracks
  doc.addPage();
  addHeader(doc, '05 Â· HIGH-ALIGNMENT CAREER & ROLE MAPPING', `ID: ${r.certificateId}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('Top 8 Target Roles (With Day-to-Day Fit & Interview Pitch)', 14, 29);

  r.recommendedCareers.forEach((car, idx) => {
    const cy = 34 + idx * 30;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, cy, 182, 27, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(`${idx + 1}. ${car.title}`, 18, cy + 6.5);
    doc.setTextColor(...TEAL);
    doc.text(`${car.fitScore}% Fit Â· ${car.family}`, 192, cy + 6.5, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(doc.splitTextToSize(`${car.why}. Day-to-day: ${car.dayToDay}`, 174), 18, cy + 12.5);
    doc.setTextColor(51, 65, 85);
    doc.text(doc.splitTextToSize(`Pitch: ${car.interviewPitch}`, 174), 18, cy + 22);
  });

  addFooter(doc, 5, totalPages, footerLabel);

  // PAGE 6: Environment, Team Pairing & Blind Spots
  doc.addPage();
  addHeader(doc, '06 Â· WORK ENVIRONMENT, TEAM PAIRING & BLIND SPOTS', `ID: ${r.certificateId}`);

  const playbooks = [
    { title: 'Ideal Work Environment', items: r.idealEnvironment, y: 28 },
    { title: 'Complementary Team Pairing', items: r.teamPairing, y: 98 },
    { title: 'Blind Spots & Overuse Risks', items: r.blindSpots, y: 168 },
  ];

  playbooks.forEach((pb) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(14, pb.y, 182, 60, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...TEAL);
    doc.text(pb.title, 19, pb.y + 9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    pb.items.forEach((it, i) => {
      doc.text(doc.splitTextToSize(`â€¢ ${it}`, 170), 19, pb.y + 18 + i * 12);
    });
  });

  addFooter(doc, 6, totalPages, footerLabel);
  doc.save(`Career-Mapping-${r.candidateName.replace(/\s+/g, '-')}-${r.certificateId}.pdf`);
}

