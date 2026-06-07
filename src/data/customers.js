const firstNames = [
  "Andi", "Budi", "Citra", "Dewi", "Eko", "Farhan", "Gita", "Hendra", "Indah", "Joko",
  "Karin", "Lukman", "Maya", "Nanda", "Putri", "Rizky", "Sari", "Tono", "Vina", "Yoga",
];

const lastNames = [
  "Saputra", "Santoso", "Lestari", "Anggraini", "Prasetyo", "Akbar", "Permata", "Wijaya",
  "Ramadhan", "Maulana", "Putra", "Fauzi", "Hermawan", "Susilo", "Nugraha", "Firmansyah",
];

const cities = ["Pekanbaru", "Dumai", "Siak", "Bengkalis", "Kampar", "Jakarta", "Bandung", "Medan"];

const vehicles = [
  "Honda Beat", "Yamaha NMAX", "Honda Vario", "Toyota Avanza",
  "Suzuki Ertiga", "Toyota Rush", "Mitsubishi Xpander", "Daihatsu Terios",
];

const memberships = ["Bronze", "Silver", "Gold", "Platinum"];
const sources = ["Instagram", "TikTok", "Referral", "Walk-in", "Google Maps", "WhatsApp"];
const payments = ["Cash", "QRIS", "Transfer Bank", "E-Wallet"];
const interactions = ["Chat CS", "Komplain", "Feedback", "Tiket Bantuan", "Catatan Admin"];
const services = ["Ganti Oli", "Service Rem", "Tune Up", "Spooring", "Ganti Aki"];

const customers = Array.from({ length: 800 }, (_, index) => {
  const number = index + 1;
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[index % lastNames.length];
  const fullName = `${firstName} ${lastName}`;
  const city = cities[index % cities.length];

  return {
    id: number,
    customerId: `PL-${String(number).padStart(3, "0")}`,
    nama: fullName,
    username: `${firstName.toLowerCase()}${number}`,
    alamat: city,
    telepon: `08${String(1200000000 + number).slice(0, 10)}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${number}@gmail.com`,
    kendaraan: vehicles[index % vehicles.length],
    membership: memberships[index % memberships.length],
    lastService: services[index % services.length],
    totalTransaksi: 2 + (index % 25),
    metodePembayaran: payments[index % payments.length],
    lastInteraction: interactions[index % interactions.length],
    komplain: index % 6,
    referralCode: `REF${String(number).padStart(4, "0")}`,
    sumberCustomer: sources[index % sources.length],
    statusPromo: index % 3 === 0 ? "Promo" : "Normal",
    status: index % 9 === 0 ? "Nonaktif" : "Aktif",
  };
});

export default customers;