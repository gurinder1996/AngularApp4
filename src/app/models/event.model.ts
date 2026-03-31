// interface for event data
export interface EventItem {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  startDate: string;
  endDate: string;
  organizerEmail: string;
  attendees: number;
}