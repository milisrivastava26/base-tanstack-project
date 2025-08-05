export type UIState = {
  isCreatePost: boolean;

};

export type GlobalStuffState = {
  selectedId: string | null | number;
  activeTab: string;
};

export const uiQueryKey = ["ui", "visibility"] as const;

export const globalQueryKey = ["ui", "global-stuff"] as const;

export const initialUIState: UIState = {
  isCreatePost: false,
  
};

export const initialGlobalStuff: GlobalStuffState = {
  selectedId: null,
  activeTab: "home",
};
