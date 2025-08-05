export interface AppConfig {
  prod_server_ip: string;
  ports: Record<string, string>;
}

const config: AppConfig = {
  prod_server_ip: import.meta.env.VITE_SERVER_IP || "10.8.20.38",
  ports: {
    auth: import.meta.env.VITE_AUTH_PORT || "9004",
  },
};

export default config;
