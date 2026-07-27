const tickets = new Map([
  ['TCK-4411', { id: 'TCK-4411', region: 'US-Central', summary: 'Pallet short shipped to DFW hub', status: 'open', assignee: 'unassigned' }],
  ['TCK-4418', { id: 'TCK-4418', region: 'US-West', summary: 'Carrier scan gap on route 22', status: 'open', assignee: 'r.okafor' }],
  ['TCK-4423', { id: 'TCK-4423', region: 'EU-North', summary: 'Duplicate ASN from Rotterdam DC', status: 'open', assignee: 'unassigned' }],
  ['TCK-4402', { id: 'TCK-4402', region: 'US-Central', summary: 'Reprint labels for damaged cartons', status: 'closed', assignee: 'm.alvarez' }]
]);

export function listOpenTickets() {
  return [...tickets.values()].filter((ticket) => ticket.status === 'open');
}

export function listAllTickets() {
  return [...tickets.values()];
}

export function closeTicket(id, resolutionNote) {
  const ticket = tickets.get(id);

  if (!ticket) {
    return null;
  }

  const updated = { ...ticket, status: 'closed', resolutionNote };
  tickets.set(id, updated);

  return updated;
}

export function reassignTicket(id, assignee) {
  const ticket = tickets.get(id);

  if (!ticket) {
    return null;
  }

  const updated = { ...ticket, assignee };
  tickets.set(id, updated);

  return updated;
}
