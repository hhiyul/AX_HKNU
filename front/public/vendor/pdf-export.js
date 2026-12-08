/* Local PDF generation. jsPDF (MIT), Nanum Gothic (SIL OFL), bundled in vendor/. */
(function (root) {
  'use strict';
  function fileName(title) {
    const clean = String(title || '').trim().replace(/\.pdf$/i, '')
      .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, '_')
      .replace(/[. ]+$/g, '').trim().slice(0, 120);
    return (clean || '산출물') + '.pdf';
  }
  function cleanText(value) {
    return String(value || '').replace(/\r\n?/g, '\n')
      .replace(/\t/g, '    ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  }
  function buildDocument(title, body) {
    if (!root.jspdf?.jsPDF || !root.AX_PDF_FONT) throw new Error('PDF 파일을 준비하지 못했어요. 새로고침 후 다시 시도해 주세요.');
    const pdf = new root.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
    pdf.addFileToVFS('NanumGothic.ttf', root.AX_PDF_FONT);
    pdf.addFont('NanumGothic.ttf', 'Korean', 'normal');
    pdf.setFont('Korean', 'normal');
    const documentTitle = cleanText(title).trim() || '산출물';
    pdf.setProperties({ title: documentTitle, creator: 'AX STUDIO' });
    const width = 170, left = 20, bottom = 273;
    let y = 25;
    pdf.setFontSize(10); pdf.setTextColor(112, 121, 140);
    pdf.text('AX STUDIO / DOCUMENT', left, y);
    y += 14;
    pdf.setFontSize(21); pdf.setTextColor(32, 37, 48);
    for (const line of pdf.splitTextToSize(documentTitle, width)) {
      if (y > bottom - 10) { pdf.addPage(); y = 25; }
      pdf.text(line, left, y); y += 10;
    }
    y += 4; pdf.setDrawColor(222, 226, 235); pdf.line(left, y, 190, y); y += 12;
    pdf.setFontSize(11); pdf.setTextColor(45, 49, 58);
    const lineHeight = 6.4;
    for (const paragraph of cleanText(body).split('\n')) {
      if (!paragraph.trim()) { y = Math.min(y + 4, bottom + 1); continue; }
      for (const line of pdf.splitTextToSize(paragraph, width)) {
        if (y > bottom) { pdf.addPage(); y = 25; }
        pdf.text(line, left, y); y += lineHeight;
      }
    }
    const pages = pdf.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      pdf.setPage(i); pdf.setFontSize(9); pdf.setTextColor(135, 142, 154);
      pdf.text(`${i} / ${pages}`, 190, 286, { align: 'right' });
    }
    return pdf;
  }
  async function downloadDocument(title, body) {
    const pdf = buildDocument(title, body);
    await pdf.save(fileName(title), { returnPromise: true });
  }
  root.AXPDF = { fileName, buildDocument, downloadDocument };
})(typeof window !== 'undefined' ? window : globalThis);
