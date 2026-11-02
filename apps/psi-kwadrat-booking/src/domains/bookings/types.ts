export type BookingStatus = "confirmed" | "cancelled";

export type Booking = {
  id: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  endHour: number; // inclusive: endHour 12 means the booking ends at 13:00
  hours: number;
  priceTotal: number;
  status: BookingStatus;
  createdAt: string | null;
  cancelledAt: string | null;
  cancelledBy: "customer" | "admin" | null;
};

export type NewBooking = {
  date: string;
  startHour: number;
  endHour: number;
};

export type Availability = {
  from: string;
  to: string;
  taken: Record<string, number[]>;
};
