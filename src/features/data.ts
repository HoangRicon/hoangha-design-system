import type { Tone } from "@/ui";
export type Product = [string, string, string, string, Tone, string?];
export const sales: Product[] = [
  ["Oneplus Nord", "Oneplus", "$98,348", "mobile", "danger"],
  ["Smart Band 4", "Xiaomi", "$15,459", "time-five", "primary"],
  ["Surface Pro X", "Microsoft", "$4,589", "log-out", "info"],
  ["iPhone 13", "Apple", "$84,345", "mobile-alt", "success"],
  ["Bluetooth Earphone", "Beats", "$10,748", "headphone", "warning"],
];
export const volume: Product[] = [
  ["ENVY Laptop", "HP", "12.4k", "laptop", "secondary", "+12.4%"],
  ["Apple", "iMac Pro", "74.9k", "desktop", "warning", "-8.5%"],
  ["Smart Watch", "Fitbit", "4.4k", "time", "danger", "+17.6%"],
  ["Oneplus Nord", "Oneplus", "12.34k", "mobile", "success", "+13.9%"],
  ["Pixel 4a", "Google", "8.65k", "mobile-alt", "primary", "-11.8%"],
];
export const countries = [
  ["US", "United states of america", "$8,656k", "25.8%", "894k"],
  ["BR", "Brazil", "$2,415k", "-6.2%", "645k"],
  ["IN", "India", "$865k", "12.4%", "148k"],
  ["AU", "Australia", "$745k", "-11.9%", "86k"],
  ["BE", "Belgium", "$45k", "16.2%", "42k"],
  ["CN", "China", "$12k", "14.8%", "8k"],
];
export const members = [
  ["Dean Hogan", "IOS developer", "ZIPPER", 87, 135],
  ["Hilda Rice", "Laravel developer", "BRANDI", 340, 420],
  ["Andrew O'Brien", "React developer", "PAYERS", 50, 82],
  ["Eleanor Price", "Angular developer", "CITIBANK", 98, 260],
  ["Carl Oliver", "VueJs developer", "AVIATOR", 12, 25],
] as const;
export const invoices = [
  ["Henry Barnes", "jok@puc.co.uk", "459.65", "Paid"],
  ["Herman Holland", "sami@lelo.com", "93.81", "Pending"],
  ["Hallie Warner", "initus@odemi.com", "934.34", "Pending"],
  ["John Davidson", "tum@upkesja.gov", "794.97", "Paid"],
  ["Cora Schmidt", "wipare@tin.com", "19.49", "Paid"],
  ["Betty Ross", "nur@kaomor.edu", "636.27", "Failed"],
].map(([name, email, amount, status], i) => ({
  id: i + 101,
  name,
  email,
  amount,
  status,
}));
export const avatar = (i: number) =>
  "/images/avatars/" + ((i % 4) + 1) + ".png";
