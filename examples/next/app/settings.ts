export const appTitle = "Yêu cầu dịch vụ";
export const config = {
  namespace: "service-desk",
  preset: "compact",
  tokens: { radius: 10, unit: 4 },
  initialTheme: { lang: "vi", color: "#0d9394", mode: "system" },
} as const;

export const options = {
  team: [
    { name: "Minh Anh", role: "Hỗ trợ" },
    { name: "Hải Nam", role: "Kỹ thuật" },
  ],
  categories: ["Bảo hành", "Cài đặt"],
  lanes: ["Tiếp nhận", "Xử lý", "Đã bàn giao"],
  laneColors: ["#7946f5", "#e6a615", "#0d9394"],
  colorKey: "support.lanes",
};
