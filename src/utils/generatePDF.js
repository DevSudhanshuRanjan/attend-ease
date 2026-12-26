import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';

const generatePDF = (subjectList) => {
  const doc = new jsPDF();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('AttendEase', 80, 15);
  doc.setTextColor(0, 0, 0);

  doc.setDrawColor(255, 0, 0);
  doc.line(75, 17, 125, 17);

  const headers = [
    [
      'S.No',
      'Subject Name',
      'Sessions Attended',
      'Sessions Held',
      'Current Percentage',
      'More Sessions Needed',
      'Updated Attended Sessions',
      'Updated Held Sessions',
    ],
  ];

  const data = subjectList.map((subject, index) => {
    let moresessionsneeded =
      3 * parseInt(subject.sessionsHeld) - 4 * parseInt(subject.classesTaken);
    let updatedAttended =
      parseInt(subject.classesTaken) +
      (moresessionsneeded > 0 ? moresessionsneeded : 0);
    let updatedHeld =
      parseInt(subject.sessionsHeld) +
      (moresessionsneeded > 0 ? moresessionsneeded : 0);
    let percentage = (
      (parseInt(subject.classesTaken) / parseInt(subject.sessionsHeld)) *
      100
    ).toFixed(2);

    return [
      `${index + 1}.`,
      subject.subjectName || 'N/A',
      subject.classesTaken !== undefined ? subject.classesTaken : 'N/A',
      subject.sessionsHeld !== undefined ? subject.sessionsHeld : 'N/A',
      percentage !== 'NaN' ? `${percentage}%` : 'N/A',
      moresessionsneeded > 0 ? moresessionsneeded : 0,
      updatedAttended,
      updatedHeld,
    ];
  });

  autoTable(doc, {
    head: headers,
    body: data,
    startY: 25,
    theme: 'grid',
    styles: {
      fontSize: 10,
      cellPadding: 3,
      valign: 'middle',
      halign: 'center',
    },
    headStyles: {
      fillColor: [0, 0, 0],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [240, 240, 240],
    },
  });
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(
    'Note: You have to attend classes regularly to get the results.',
    50,
    pageHeight - 10
  );

  doc.save('Attendance_Summary.pdf');
};

export default generatePDF;
