import { useQuery, useQueryClient } from "@tanstack/react-query";
import { globalQueryKey, initialGlobalStuff, type GlobalStuffState } from "../../types/ui-states";
 
const useGlobalValueStore = () => {
  const queryClient = useQueryClient();
 
  const { data = initialGlobalStuff } = useQuery({
    queryKey: globalQueryKey,
    queryFn: async () => initialGlobalStuff,
  });
 
  const setGlobalValues = (newState: Partial<GlobalStuffState>) => {
    queryClient.setQueryData(globalQueryKey, (old: any = initialGlobalStuff) => ({
      ...old,
      ...newState,
    }));
  };
 
 
  const setGlobalValuesForNested = (newState: Partial<GlobalStuffState>) => {
    queryClient.setQueryData(globalQueryKey, (old: GlobalStuffState = initialGlobalStuff) => {
      const updatedState: GlobalStuffState | any = { ...old };
 
      for (const key in newState) {
        const typedKey = key as keyof GlobalStuffState;
 
        const oldValue = old[typedKey];
        const newValue = newState[typedKey];
 
        if (typeof newValue === "object" && newValue !== null && !Array.isArray(newValue) && typeof oldValue === "object" && oldValue !== null) {
          // Deep merge object fields
          updatedState[typedKey] = {
            ...oldValue,
            ...newValue,
          };
        } else {
          // Direct replace for primitives or new fields
          updatedState[typedKey] = newValue as GlobalStuffState[typeof typedKey];
        }
      }
 
      return updatedState;
    });
  };
 
 
  return {
    ...data,
    setGlobalValues,
    setGlobalValuesForNested,
  };
};
 
export default useGlobalValueStore;
 
 