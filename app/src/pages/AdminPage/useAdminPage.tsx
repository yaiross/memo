import * as TicketsService from 'services/tickets-service';
import * as WorkspacesService from 'services/workspaces-service';
import useAPI from "hooks/useAPI";
import { useCallback } from "react";
import { STATUS_COLORS } from "generics/maps/status-maps";

function useAdminPage() {
  const { response: { data: workspaces = [] } } = useAPI(() => WorkspacesService.listWorkspaces());
  const { response: { data: tickets = [] } } = useAPI(() => TicketsService.listTickets());

  const ticketStatusPieOptions: Record<string, any> = {
    animation: true,
    plugins:
    {
      legend: { display: true, position: "bottom" }
    }
  };

  const workspacesOverTimeBarOptions: Record<string, any> = {
    animation: false,
    scales: {
      x: {
        title: { display: true, text: 'תאריך יצירה' },
        ticks: { precision: 0 }
      },
      y: {
        title: { display: true, text: 'מספר סביבות' },
        suggestedMax: 5,
        ticks: { precision: 0 }
      }
    },
    plugins: { legend: { display: false } }
  };

  const getTicketStatusPieData = useCallback((): any => {
    const data: Record<string, any> = {};
    if (tickets) {
      tickets.forEach((division: any): void => {
        if (data[division.status]) {
          data[division.status]++;
        }
        else {
          data[division.status] = 1;
        }
      });
    }
    const dataConfig: Record<string, any> = {
      labels: Object.keys(data),
      datasets: [
        {
          data: Object.values(data),
          backgroundColor: Object.keys(data).map((status: string) => STATUS_COLORS[status]),
          hoverOffset: 3,
          tooltipTemplate: "<%= label %>"
        }
      ]
    };
    return dataConfig;
  }, [tickets]);

  const getWorkspacesOverTimeBarData = useCallback((): any => {
    const data: Record<string, any> = {};
    if (workspaces) {
      workspaces.forEach((division: any): void => {
        const date = new Date(division.createdAt);
        const DateMonthAndYear = String(date.getMonth()) + "-" + String(date.getFullYear());
        if (data[DateMonthAndYear]) {
          data[DateMonthAndYear]++;
        }
        else {
          data[DateMonthAndYear] = 1;
        }
      });
    }

    const dataConfig = {
      labels: Object.keys(data),
      datasets: [
        {
          data: Object.values(data),
          backgroundColor: 'rgba(48, 109, 194,0.5)',
          borderColor: 'rgba(48, 109, 194,1)',
          borderWidth: 1,
          minBarThickness: 10,
          maxBarThickness: 30,
        }
      ]
    };
    return dataConfig;
  }, [workspaces]);

  return {
    workspaces,
    ticketStatusPieOptions,
    workspacesOverTimeBarOptions,
    getTicketStatusPieData,
    getWorkspacesOverTimeBarData
  };
}

export default useAdminPage;