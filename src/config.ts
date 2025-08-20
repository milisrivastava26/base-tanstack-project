export interface AppConfig {
  auth_server_ip: string;
  ports: Record<string, string>;
  server_ip: string;
}

const config: AppConfig = {
  auth_server_ip: import.meta.env.VITE_Auth_SERVER_IP || "10.8.20.38",
  server_ip: import.meta.env.VITE_SERVER_IP || "10.8.20.38",
  ports: {
    auth: import.meta.env.VITE_AUTH_PORT || "9005",
    myAssesmentAdmin: import.meta.env.VITE_MYASSESMENTADMIN_PORT || "8762",
  },
};

export default config;

