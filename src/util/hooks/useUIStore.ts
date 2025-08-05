import { useQuery, useQueryClient } from "@tanstack/react-query";
import { initialUIState, uiQueryKey, type UIState } from "../../types/ui-states";

const useUIStore = () => {
  const queryClient = useQueryClient();

  // here initilaizing the data what we expect kind of return
  const { data = initialUIState } = useQuery<UIState>({
    queryKey: uiQueryKey,
    queryFn: async () => initialUIState,
  });


  const setVisibility = (newState: Partial<UIState>) => {
    queryClient.setQueryData(uiQueryKey, (old: any = initialUIState) => ({
      ...old,
      ...newState,
    }));
  };

  const toggleVisibility = (key: keyof UIState) => {
    setVisibility({ [key]: !data[key] });
  };

  return {
    ...data,
    setVisibility,
    toggleVisibility,
  };
};

export default useUIStore;
