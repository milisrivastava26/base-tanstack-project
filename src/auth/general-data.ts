import config from "../config";

export const url: string = `http://${config.prod_server_ip}:9004/oauth2/authorize?client_id=${
  import.meta.env.VITE_AUTH_CLIENT_ID
}&redirect_uri=http://${config.prod_server_ip}:${import.meta.env.VITE_SYSTEM_PORT}/login/oauth2/code/alumni&response_type=code&scope=openid`;
