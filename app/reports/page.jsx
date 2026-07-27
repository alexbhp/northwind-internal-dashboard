import { listAllTickets } from '../../lib/tickets.js';
import { DEFAULT_ROW_TEMPLATE, renderReport } from '../../lib/report-template.js';

export const dynamic = 'force-dynamic';

const SAVED_REPORTS = {
  standard: DEFAULT_ROW_TEMPLATE,
  compact: '<%= region %> <%= open %>/<%= closed %>',
  sla: 'SLA <%= region %>: <%= slaPct %>%'
};

export default function ReportsPage({ searchParams }) {
  const adHocTemplate = searchParams?.template;
  const savedReport = SAVED_REPORTS[searchParams?.view] ?? SAVED_REPORTS.standard;
  const rows = renderReport(listAllTickets(), adHocTemplate ?? savedReport);

  return (
    <main>
      <h1>Regional ticket report</h1>
      <ul>
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </main>
  );
}
