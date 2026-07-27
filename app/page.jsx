import { listOpenTickets } from '../lib/tickets.js';
import { assignTicket, resolveTicket } from './actions.js';

export const dynamic = 'force-dynamic';

export default function TicketsPage() {
  const tickets = listOpenTickets();

  return (
    <main>
      <h1>Open fulfilment tickets</h1>

      {tickets.length === 0 ? <p>Queue is clear.</p> : null}

      <ul>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            <h2>
              {ticket.id} <span>{ticket.region}</span>
            </h2>
            <p>{ticket.summary}</p>
            <p>Assignee: {ticket.assignee}</p>

            <form action={resolveTicket}>
              <input type="hidden" name="ticketId" value={ticket.id} />
              <input name="resolutionNote" placeholder="Resolution note" required />
              <button type="submit">Resolve</button>
            </form>

            <form action={assignTicket}>
              <input type="hidden" name="ticketId" value={ticket.id} />
              <input name="assignee" placeholder="Assign to" required />
              <button type="submit">Assign</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
