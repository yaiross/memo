import * as StringHelpers from 'utils/string-helpers';
import * as TicketsService from 'services/tickets-service';
import { MouseEvent, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from 'utils/string-helpers';
import Table from 'components/general/Table/Table';
import { Ticket } from "generics/interfaces/models/ticket";
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableIdentifier } from 'components/general/Table/utils/interfaces';
import StatusSelector from "components/general/StatusSelector/StatusSelector";
import { TableName } from "generics/enums/tableName-enums";

function TicketsTable() {
  const navigate = useNavigate();

  const tableIdentifier: TableIdentifier = {
    workspaceId: TableName.TICKETS,
    departmentId: TableName.TICKETS,
    tableName: TableName.TICKETS,
  };

  const columns: TableColumn[] = [
    {
      name: 'ticketId',
      title: 'מספר פנייה',
      render: (ticket: Ticket): ReactNode => {
        return ticket.id;
      }
    },
    {
      name: 'userId',
      title: 'מספר אישי',
      render: (ticket: Ticket): ReactNode => {
        return ticket.userId;
      }
    },
    {
      name: 'createdAt',
      title: 'תאריך פתיחה',
      render: (ticket: Ticket): string => {
        return formatDate(ticket.createdAt);
      }
    },
    {
      name: 'workspaceId',
      title: 'מספר סביבה',
      render: (ticket: Ticket): number => {
        return ticket.workspaceId;
      }
    },
    {
      name: 'departmentId',
      title: 'מספר תחום',
      render: (ticket: Ticket): number => {
        return ticket.departmentId;;
      }
    },
    {
      name: 'description',
      title: 'פירוט',
      render: (ticket: Ticket): ReactNode => {
        return StringHelpers.ellipsis(ticket.description, 200, 3);
      }
    },
    {
      name: 'status',
      title: 'סטטוס',
      render: (ticket: Ticket): ReactNode => {
        return <StatusSelector value={ticket.status} edit={false} />;
      }
    }
  ];

  const api = (filter: APIFilter): Promise<Response<Ticket[]>> => {
    return TicketsService.listTickets(filter);
  };

  const handleTableClick = (_: MouseEvent, ticket: Ticket): void => {
    navigate(`/admin/tickets/${ticket.id}`);
  };

  return (
    <Table
      identifier={tableIdentifier}
      api={api}
      maxHeight={800}
      columns={columns}
      onClick={handleTableClick}
    />
  );
}

export default TicketsTable;