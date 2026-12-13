/**
 * Utilities for parked duration and the flat parking fee.
 */

export const DEFAULT_PARKING_FEE = 100;

export const getParkedDurationInfo = (startTime, endTime = null) => {
  if (!startTime) {
    return { totalMinutes: 0, hours: 0, mins: 0, text: '0 mins' };
  }

  const start = new Date(startTime).getTime();
  const end = endTime ? new Date(endTime).getTime() : Date.now();
  const diffMs = Math.max(0, end - start);
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  let text = '';
  if (hours > 0) {
    text = `${hours} hr${hours > 1 ? 's' : ''} ${mins} min${mins !== 1 ? 's' : ''}`;
  } else {
    text = `${mins} min${mins !== 1 ? 's' : ''}`;
  }

  return { totalMinutes, hours, mins, text };
};

// Flat fee: independent of parked duration.
export const calculateBookingCharge = (booking) => {
  if (!booking) return DEFAULT_PARKING_FEE;

  // If already paid with a recorded amount, return that amount
  if (booking.paymentStatus === 'paid' && booking.payment?.amount) {
    return booking.payment.amount;
  }

  const venue = booking.driver?.venue || booking.venue;
  if (venue && typeof venue.parkingFee === 'number' && venue.parkingFee > 0) {
    return venue.parkingFee;
  }
  return DEFAULT_PARKING_FEE;
};
