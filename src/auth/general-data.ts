import config from "../config";

export const url: string = `http://${config.auth_server_ip}:${config.ports.auth}/oauth2/authorize?client_id=${
  import.meta.env.VITE_AUTH_CLIENT_ID
}&redirect_uri=http://${config.auth_server_ip}:${import.meta.env.VITE_SYSTEM_PORT}/login/oauth2/code/${import.meta.env.VITE_AUTH_CLIENT_ID}&response_type=code&scope=openid`;
