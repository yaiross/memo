import * as Controller from '@/controllers/ticketsController';
import * as Deps from '@/routes/dependencies/dependencies';
import { Router } from 'express';

const ticketsRouter = Router();

ticketsRouter.get('', Controller.listTickets);
ticketsRouter.get('/:ticketId', Deps.depTicket, Controller.getTicket);
ticketsRouter.put('/:ticketId', Deps.depTicket, Controller.updateTicket);
ticketsRouter.delete('/:ticketId', Deps.depTicket, Controller.deleteTicket);

export default ticketsRouter;