import { members } from "@/features/data";
export type User = {
  id: number;
  name: string;
  job: string;
  role: string;
  email: string;
  plan: string;
  status: string;
  photo?: number;
};
export const roles = ["Admin", "Editor", "Viewer"];
export const plans = ["Enterprise", "Team", "Basic"];
export const statuses = ["Active", "Pending", "Inactive"];
export const emptyUser: User = {
  id: -1,
  name: "",
  email: "",
  job: "",
  role: "Viewer",
  plan: "Basic",
  status: "Active",
};
export const initialUsers: User[] = [
  ...members.map(([name, job]) => [name, job]),
  ["Ngọc Hà", "Product Designer"],
  ["An Nguyễn", "Business Analyst"],
  ["Linh Phạm", "Project Manager"],
  ["Tú Trần", "Technical Lead"],
  ["Sophie Park", "UX Researcher"],
  ["James Lee", "DevOps Engineer"],
  ["Quang Duy", "Sales Manager"],
  ["Mai Lan", "Accountant"],
  ["Giang Lê", "Marketing Lead"],
  ["Alex Blake", "Copywriter"],
].map(([name, job], i) => ({
  id: i,
  name,
  job,
  email: "user" + (101 + i) + "@example.com",
  plan: plans[(i * 2 + 1) % 3],
  role: roles[i % 3],
  status: statuses[[0, 0, 1, 0, 2, 0, 1][i % 7]],
  photo: i < 4 ? i + 1 : undefined,
}));
