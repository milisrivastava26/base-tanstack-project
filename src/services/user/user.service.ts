import { AUTH_KEY } from "../../types/auth";
import { getInitialAuthState } from "../../auth/auth-store";
import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from "@tanstack/react-query";
import { authApiClient } from "..";


export const getInitialUserDetails = (): responseType => ({
  fullName: "",
  email: "",
  countryCode: "",
  phone: "",
  userType: "",
  authority: [],
});

export interface responseType {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  userType: string;
  authority: Array<string>;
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
      return authApiClient.createData<responseType, { jwtToken: string | null }>("user/getUserDetails", { jwtToken: token });
    },
    enabled: !!token,
    placeholderData: getInitialUserDetails,
    onSuccess: (data: responseType) => {
      localStorage.setItem("role_email", data.email);
    },
    onError: (error: Error) => {
      console.error("Failed to load user details", error);
    },
  } as UseQueryOptions<responseType, Error, responseType, ["userDetails"]>;

  return useQuery(options);
}

export const useUserLogout = () => {
  const qc = useQueryClient();
  return useMutation<void, unknown, LogoutPayload>({
    mutationKey: ["userLogout"],
    mutationFn: async ({ email }) => {
      // Only perform GET request to logout
      await authApiClient.fetchDataById("logout", email);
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
