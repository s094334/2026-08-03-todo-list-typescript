export type TabStatus = "all" | "pending" | "completed";

type filterTab = {
  name: string;
  dataTab: TabStatus;
};

export const filterTabs: filterTab[] = [
  {
    name: "全部",
    dataTab: "all",
  },
  {
    name: "進行中",
    dataTab: "pending",
  },
  {
    name: "已完成",
    dataTab: "completed",
  },
];
