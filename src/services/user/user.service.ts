import { AUTH_KEY } from "../../types/auth";
import { getInitialAuthState } from "../../auth/auth-store";
import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from "@tanstack/react-query";
import { myAssesmentAdminApiClient } from "..";


export const getInitialUserDetails = (): User => ({
  userName: "",
  enabled: true,
  fullName: "",
  email: "",
  phone: "",
  userType: "",
  authority: [],
});

export interface User {
  userName: string;
  enabled: boolean;
  fullName: string;
  email: string;
  phone: string;
  userType: string;
  authority: string[];
}

interface LogoutPayload {
  email: string;
  navigateFunction: () => void;
}

export function useAuth() {
  return useQuery({
    queryKey: AUTH_KEY,
    queryFn: async () => getInitialAuthState(),
    staleTime: Infinity,
    initialData: getInitialAuthState,
  });
}

// New
export function useUserDetails(token: string | null) {
  const options = {
    queryKey: ["userDetails"],
    queryFn: async () => {
      return myAssesmentAdminApiClient.createData<User, { jwtToken: string | null }>("userManagementApis/getUserDetails", { jwtToken: token });
    },
    enabled: !!token,
    placeholderData: getInitialUserDetails,
    onSuccess: (data: User) => {
      localStorage.setItem("role_email", data.email);
    },
    onError: (error: Error) => {
      console.error("Failed to load user details", error);
    },
  } as UseQueryOptions<User, Error, User, ["userDetails"]>;

  return useQuery(options);
}

export const useUserLogout = () => {
  const qc = useQueryClient();
  return useMutation<void, unknown, LogoutPayload>({
    mutationKey: ["userLogout"],
    mutationFn: async ({ email }) => {
      // Only perform GET request to logout
      await myAssesmentAdminApiClient.fetchDataById("logout", email);
    },
    onSuccess: (_data, { navigateFunction }) => {
      //  Cleanup only after successful logout
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      qc.clear();
      //  Redirect to login
      navigateFunction();
    },
    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });
};
