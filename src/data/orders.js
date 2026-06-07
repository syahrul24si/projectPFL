import customers from "./customers";

const services = [
  "Ganti Oli",
  "Service Rem",
  "Tune Up",
  "Spooring",
  "Ganti Aki",
  "Service AC",
  "Ganti Ban",
];

const statuses = ["Menunggu", "Diproses", "Selesai", "Dibatalkan"];
const payments = ["Cash", "QRIS", "Transfer Bank", "E-Wallet"];

const orders = Array.from({ length: 800 }, (_, index) => {
  const number = index + 1;
  const customer = customers[index % customers.length];
  const price = 75000 + (index % 12) * 25000;

  return {
    id: number,
    orderId: `ORD-${String(number).padStart(3, "0")}`,
    customerName: customer.nama,
    serviceType: services[index % services.length],
    date: `2026-05-${String((index % 28) + 1).padStart(2, "0")}`,
    paymentMethod: payments[index % payments.length],
    promoUsed:
      index % 4 === 0
        ? "Voucher Member"
        : index % 5 === 0
        ? "Promo Service"
        : "-",
    totalPrice: price,
    status: statuses[index % statuses.length],
  };
});

export default orders;