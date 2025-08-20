import type { User } from "../services/user/user.service";

export type UIState = {
  isCreatePost: boolean;
};

export type GlobalStuffState = {
  userDetails: User | null ;
}

export const uiQueryKey = ["ui", "visibility"] as const;

export const globalQueryKey = ["ui", "global-stuff"] as const;

export const initialUIState: UIState = {
  isCreatePost: false,
};

export const initialGlobalStuff: GlobalStuffState = {
  userDetails: null,
};
