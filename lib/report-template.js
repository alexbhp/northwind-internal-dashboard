import _ from 'lodash';

export const DEFAULT_ROW_TEMPLATE =
  '<%= region %>: <%= open %> open, <%= closed %> closed, <%= slaPct %>% within SLA';

export function summariseByRegion(allTickets) {
  const byRegion = new Map();

  for (const ticket of allTickets) {
    const bucket = byRegion.get(ticket.region) ?? { region: ticket.region, open: 0, closed: 0 };
    bucket[ticket.status === 'closed' ? 'closed' : 'open'] += 1;
    byRegion.set(ticket.region, bucket);
  }

  return [...byRegion.values()].map((bucket) => ({
    ...bucket,
    slaPct: bucket.open + bucket.closed === 0
      ? 100
      : Math.round((bucket.closed / (bucket.open + bucket.closed)) * 100)
  }));
}

export function renderReportRow(row, template = DEFAULT_ROW_TEMPLATE) {
  const compile = _.template(template);

  return compile({
    region: row.region,
    open: row.open,
    closed: row.closed,
    slaPct: row.slaPct
  });
}

export function renderReport(allTickets, template = DEFAULT_ROW_TEMPLATE) {
  return summariseByRegion(allTickets).map((row) => renderReportRow(row, template));
}
