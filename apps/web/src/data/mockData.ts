import { ReservationRecord, RoomStatusSummary, MetricData } from '../types';

export const INITIAL_METRICS: MetricData = {
  occupancyRate: 0,
  occupancyChange: 0,
  adr: 0,
  adrChange: 0,
  revPar: 0,
  revParChange: 0,
  dailyRevenue: 0.0,
  revenueChange: 0,
  inHouseGuests: 0,
  arrivalsToday: 0,
  departuresToday: 0,
};

export const INITIAL_ROOM_STATUS: RoomStatusSummary = {
  occupied: 0,
  vacantClean: 110,
  vacantDirty: 0,
  inspected: 0,
  outOfOrder: 0,
  totalRooms: 110,
};

// Clean state - all dummy reservations cleared
export const INITIAL_RESERVATIONS: ReservationRecord[] = [];

export const OUTLET_PERFORMANCE = [
  { name: 'The Spice Pavilion (Fine Dining)', revenue: 0, orders: 0, growth: '0%' },
  { name: 'The Palm Court & Cafe', revenue: 0, orders: 0, growth: '0%' },
  { name: 'In-Room Dining (Room Service)', revenue: 0, orders: 0, growth: '0%' },
  { name: 'Lagoon Poolside Cafe', revenue: 0, orders: 0, growth: '0%' },
];

export const REVENUE_TREND_DATA = [
  { day: 'Mon', revenue: 0, occupancy: 0 },
  { day: 'Tue', revenue: 0, occupancy: 0 },
  { day: 'Wed', revenue: 0, occupancy: 0 },
  { day: 'Thu', revenue: 0, occupancy: 0 },
  { day: 'Fri', revenue: 0, occupancy: 0 },
  { day: 'Sat', revenue: 0, occupancy: 0 },
  { day: 'Sun (Today)', revenue: 0, occupancy: 0 },
];
