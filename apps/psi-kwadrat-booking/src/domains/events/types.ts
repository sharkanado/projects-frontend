/** An entry in the Kalendarium (seminar, workshop, ...). */
export type CalendarEvent = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string | null; // HH:MM
  location: string | null;
  description: string | null;
  url: string | null; // https link, usually a Facebook event
  createdAt: string | null;
  updatedAt: string | null;
};

/** What the admin form sends; empty optional fields are sent as "". */
export type EventFormValues = {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  url: string;
};
