import type { Booking } from "@/domains/bookings";

export type Customer = {
  name: string;
  phone: string | null;
  email: string | null;
};

export type AdminBooking = Booking & { customer: Customer };

export type CustomerStats = {
  total: number; // confirmed bookings, past and future
  upcoming: number;
  cancelled: number;
  lastBookingDate: string | null;
};

export type AdminCustomer = Customer & {
  uid: string;
  createdAt: string | null;
  stats: CustomerStats;
};

export type Block = {
  id: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  endHour: number; // inclusive
  hours: number;
  reason: string;
  createdAt: string | null;
};

export type NewBlock = {
  date: string;
  startHour: number;
  endHour: number;
  reason: string;
};
