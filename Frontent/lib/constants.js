export const ORDER_STATUSES = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export const PAYMENT_METHOD = "cod";

export function isValidOrderStatus(status) {
  return ORDER_STATUSES.includes(status);
}

export function statusLabel(status) {
  if (!status) return "";
  return status.charAt(0).toUpperCase() + status.slice(1);
}
