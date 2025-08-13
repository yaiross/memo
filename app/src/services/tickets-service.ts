import { APIFilter, Response } from "generics/interfaces/api";
import { API } from "services/utils/api";
import { Ticket, UpdateTicket } from "generics/interfaces/models/ticket";
import qs from "qs";

export async function listTickets(filter?: APIFilter): Promise<Response<Ticket[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`admin/tickets?${queryParams}`);
}

export async function getTicket(ticketId: number): Promise<Response<Ticket>> {
  return await API.get(`admin/tickets/${ticketId}`);
}

export async function updateTicket(workspaceId: number, data: UpdateTicket): Promise<Response<Ticket>> {
  return await API.put(`admin/tickets/${workspaceId}`, data);
}

export async function deleteTicket(workspaceId: number): Promise<Response> {
  return await API.delete(`admin/tickets/${workspaceId}`);
}