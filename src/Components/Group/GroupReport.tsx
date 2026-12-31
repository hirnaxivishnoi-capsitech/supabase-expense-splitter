import { useEffect, useState } from 'react';
import type { jsPDF as JsPDF } from 'jspdf';
import type { Balance, Expense, ExpenseParticipant, Group, Settlement, User } from '../../types';
import { formatINRForPdf } from '../../services/currency';

interface GroupReportProps {
  group: Group;
  members: User[];
  expenses: Expense[];
  participants: ExpenseParticipant[];
  balances: Balance[];
  settlements: Settlement[];
  totalExpenses: number;
}

async function createGroupPdf({
  group,
  members,
  expenses,
  participants,
  balances,
  settlements,
  totalExpenses,
}: GroupReportProps): Promise<JsPDF> {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - margin) {
      pdf.addPage();
      y = margin;
    }
  };

  const addText = (
    text: string,
    options: { size?: number; color?: [number, number, number]; bold?: boolean; gap?: number } = {},
  ) => {
    const { size = 10, color = [47, 59, 52], bold = false, gap = 2 } = options;
    const lines = pdf.splitTextToSize(text, contentWidth);
    const lineHeight = size * 0.42;
    ensureSpace(lines.length * lineHeight + gap);
    pdf.setFont('helvetica', bold ? 'bold' : 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
    pdf.text(lines, margin, y);
    y += lines.length * lineHeight + gap;
  };

  const addSection = (title: string) => {
    ensureSpace(14);
    y += 3;
    pdf.setFillColor(241, 245, 249);
    pdf.rect(margin, y - 5, contentWidth, 9, 'F');
    pdf.setFillColor(201, 162, 75);
    pdf.rect(margin, y - 5, 1.8, 9, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(15, 23, 42);
    pdf.text(title, margin + 5, y + 1);
    y += 10;
  };

  pdf.setFillColor(15, 23, 42);
  pdf.rect(0, 0, pageWidth, 43, 'F');
  pdf.setFillColor(201, 162, 75);
  pdf.rect(0, 43, pageWidth, 1.8, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(223, 192, 118);
  pdf.text('EKVARO  /  GROUP STATEMENT', margin, 13);
  pdf.setFontSize(22);
  pdf.setTextColor(255, 255, 255);
  pdf.text(pdf.splitTextToSize(group.name, contentWidth), margin, 25);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(203, 213, 225);
  pdf.text(`Generated ${new Date().toLocaleString()}`, margin, 36);
  y = 55;

  addSection('AT A GLANCE');
  addText(`Total spent: ${formatINRForPdf(totalExpenses)}     Expenses: ${expenses.length}     Members: ${members.length}`, {
    size: 11,
    bold: true,
    gap: 4,
  });

  addSection('EXPENSES');
  if (expenses.length === 0) {
    addText('No expenses have been added to this group yet.', { color: [120, 130, 124] });
  } else {
    expenses.forEach((expense) => {
      const payer = members.find((member) => member.id === expense.payer_id);
      const splitDetails = participants
        .filter((participant) => participant.expense_id === expense.id)
        .map((participant) => {
          const member = members.find((candidate) => candidate.id === participant.user_id);
          const memberName = member?.name || member?.email || member?.phone;
          return memberName
            ? `${memberName} ${formatINRForPdf(Number(participant.amount_owed))}`
            : null;
        })
        .filter((split): split is string => Boolean(split));
      ensureSpace(18);
      addText(`${expense.description}  ·  ${formatINRForPdf(Number(expense.amount))}`, { size: 11, bold: true, gap: 1 });
      addText(
        `${expense.date}  ·  Paid by ${payer?.name || payer?.email || payer?.phone || 'Unknown member'}  ·  Split: ${splitDetails.join(', ') || 'No participants listed'}`,
        { size: 8, color: [105, 117, 109], gap: 3 },
      );
      pdf.setDrawColor(232, 236, 232);
      pdf.line(margin, y, pageWidth - margin, y);
      y += 4;
    });
  }

  addSection('MEMBERS');
  if (members.length === 0) {
    addText('No members are listed for this group.', { color: [120, 130, 124] });
  } else {
    members.forEach((member) => {
      const contact = member.email || member.phone || '';
      const label = member.name || contact || 'Member';
      addText(contact && member.name ? `${label}  ·  ${contact}` : label, { size: 9, gap: 1 });
    });
  }

  addSection('BALANCES');
  if (balances.length === 0) {
    addText('Balances will appear once expenses are split.', { color: [120, 130, 124] });
  } else {
    balances.forEach((balance) => {
      addText(`${balance.userName}: ${balance.balance >= 0 ? '+' : ''}${formatINRForPdf(balance.balance)}`, {
        size: 9,
        color: balance.balance >= 0 ? [15, 118, 110] : [185, 28, 28],
      });
    });
  }

  addSection('SUGGESTED SETTLEMENTS');
  if (settlements.length === 0) {
    addText('Everyone is settled up.', { color: [15, 118, 110], bold: true });
  } else {
    settlements.forEach((settlement) => {
      addText(
        `${settlement.fromUserName} pays ${settlement.toUserName}: ${formatINRForPdf(settlement.amount)}`,
        { size: 9 },
      );
    });
  }

  const pages = pdf.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    pdf.setPage(page);
    pdf.setDrawColor(226, 232, 240);
    pdf.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text(group.name, margin, pageHeight - 8);
    pdf.text(`Page ${page} of ${pages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  return pdf;
}

export default function GroupReport(props: GroupReportProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const previewPdf = async () => {
    setError('');
    setGenerating(true);
    try {
      const pdf = await createGroupPdf(props);
      const url = URL.createObjectURL(pdf.output('blob'));
      setPreviewUrl(url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not create the PDF preview.');
    } finally {
      setGenerating(false);
    }
  };

  const downloadPdf = async () => {
    setError('');
    setGenerating(true);
    try {
      const pdf = await createGroupPdf(props);
      const fileName = `${props.group.name.trim().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'group'}-report.pdf`;
      pdf.save(fileName);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not download the PDF report.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <section className="report-toolbar">
        <div>
          <strong>Group report</strong>
          <span>Preview or save expenses, balances, and settlements as a PDF.</span>
        </div>
        <div className="report-actions">
          <button type="button" className="secondary-action" onClick={() => void previewPdf()} disabled={generating}>
            {generating ? 'Preparing…' : 'Preview PDF'}
          </button>
          <button type="button" className="primary-action" onClick={() => void downloadPdf()} disabled={generating}>
            {generating ? 'Preparing…' : '↓ Download PDF'}
          </button>
        </div>
      </section>
      {error && <p className="message-error" role="alert">{error}</p>}
      {previewUrl && (
        <div className="pdf-preview-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setPreviewUrl(null);
        }}>
          <section className="pdf-preview-dialog" role="dialog" aria-modal="true" aria-label="Group report PDF preview">
            <header className="pdf-preview-header">
              <div>
                <strong>PDF preview</strong>
                <span>{props.group.name}</span>
              </div>
              <div className="report-actions">
                <button type="button" className="primary-action" onClick={() => void downloadPdf()} disabled={generating}>
                  {generating ? 'Preparing…' : '↓ Download'}
                </button>
                <button type="button" className="secondary-action" onClick={() => setPreviewUrl(null)} aria-label="Close preview">
                  Close
                </button>
              </div>
            </header>
            <iframe className="pdf-preview-frame" src={previewUrl} title={`${props.group.name} PDF report`} />
          </section>
        </div>
      )}
    </>
  );
}
