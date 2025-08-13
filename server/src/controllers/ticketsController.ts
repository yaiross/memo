import { Request } from 'express';
import { Route } from "@/controllers/utils/route";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { Ticket } from "@/db/models/ticket-model";
import { TicketSchema } from "@/generics/classes/schemas/ticket-schemas";

export const listTickets = Route(async (req: Request) => {
  return await Ticket.list<Ticket>(req.db);
}, TicketSchema);

export const getTicket = Route(async (req: Request) => {
  return req.deps.ticket;
}, TicketSchema);

export const updateTicket = Route(async (req: Request) => {
  const ticket: Ticket = req.deps.ticket;
  return await ticket.update<Ticket>(req.db, req.body);
}, TicketSchema);

export const deleteTicket = Route(async (req: Request) => {
  const ticket: Ticket = req.deps.ticket;
  await ticket.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);