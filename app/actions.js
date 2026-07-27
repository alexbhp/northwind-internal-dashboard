'use server';

import { revalidatePath } from 'next/cache';

import { closeTicket, reassignTicket } from '../lib/tickets.js';

export async function resolveTicket(formData) {
  const ticketId = formData.get('ticketId');
  const resolutionNote = formData.get('resolutionNote');

  if (!ticketId) {
    return { ok: false, error: 'missing_ticket_id' };
  }

  const ticket = closeTicket(String(ticketId), String(resolutionNote ?? ''));
  revalidatePath('/');

  return { ok: true, ticket };
}

export async function assignTicket(formData) {
  const ticketId = formData.get('ticketId');
  const assignee = formData.get('assignee');

  if (!ticketId || !assignee) {
    return { ok: false, error: 'missing_assignment_fields' };
  }

  const ticket = reassignTicket(String(ticketId), String(assignee));
  revalidatePath('/');

  return { ok: true, ticket };
}
