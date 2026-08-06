export type TabStatus = "all" | "pending" | "completed";

type FilterTab = {
  name: string;
  dataTab: TabStatus;
};

export const filterTabs: FilterTab[] = [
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
