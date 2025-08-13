import { Ticket } from "@/db/models/ticket-model";
import { BaseModel } from "@/generics/classes/base-model";
import { TaskStatuses } from "@/generics/enums/status-enums";
import { NewTicket } from "@/generics/interfaces/models/ticket-interfaces";

export class InsertTicketSchema extends BaseModel<NewTicket> {
  public static userId = Number;
  public static workspaceId = Number;
  public static departmentId = Number;
  public static contactPhone = String;
  public static contactName = String;
  public static description = String;
  public static status = TaskStatuses.OPEN;

  constructor(kwargs: Partial<NewTicket> = {}) {
    super(kwargs);
  }
}

export class TicketSchema extends BaseModel<Ticket> {
  public static id = Number;
  public static userId = Number;
  public static workspaceId = Number;
  public static departmentId = Number;
  public static contactPhone = String;
  public static contactName = String;
  public static description = String;
  public static status = String;
  public static createdAt = Date;

  constructor(kwargs: Partial<Ticket> = {}) {
    super(kwargs);
  }
}