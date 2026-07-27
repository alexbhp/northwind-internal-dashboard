import test from 'node:test';
import assert from 'node:assert/strict';

import { listAllTickets, listOpenTickets, closeTicket } from '../lib/tickets.js';
import { DEFAULT_ROW_TEMPLATE, renderReport, renderReportRow, summariseByRegion } from '../lib/report-template.js';

test('summarise groups tickets by region and computes sla percentage', () => {
  const summary = summariseByRegion([
    { region: 'US-Central', status: 'open' },
    { region: 'US-Central', status: 'closed' },
    { region: 'EU-North', status: 'open' }
  ]);

  const central = summary.find((row) => row.region === 'US-Central');
  const north = summary.find((row) => row.region === 'EU-North');

  assert.deepEqual(central, { region: 'US-Central', open: 1, closed: 1, slaPct: 50 });
  assert.deepEqual(north, { region: 'EU-North', open: 1, closed: 0, slaPct: 0 });
});

test('report row renders through the default template', () => {
  const row = renderReportRow({ region: 'US-West', open: 2, closed: 8, slaPct: 80 });

  assert.equal(row, 'US-West: 2 open, 8 closed, 80% within SLA');
});

test('report row renders through a saved compact template', () => {
  const row = renderReportRow(
    { region: 'US-West', open: 2, closed: 8, slaPct: 80 },
    '<%= region %> <%= open %>/<%= closed %>'
  );

  assert.equal(row, 'US-West 2/8');
});

test('report covers every region present in the ticket store', () => {
  const rows = renderReport(listAllTickets(), DEFAULT_ROW_TEMPLATE);
  const regions = new Set(listAllTickets().map((ticket) => ticket.region));

  assert.equal(rows.length, regions.size);
});

test('closing a ticket removes it from the open queue', () => {
  const before = listOpenTickets().length;
  const closed = closeTicket('TCK-4411', 'Pallet recount confirmed by DFW hub');

  assert.equal(closed.status, 'closed');
  assert.equal(closed.resolutionNote, 'Pallet recount confirmed by DFW hub');
  assert.equal(listOpenTickets().length, before - 1);
});
