import config from "../config";
import axios, { type AxiosInstance } from "axios";
import { serviceInterceptors } from "./interceptors";

export interface ApiConfig {
  service: string;
  headers?: Record<string, string>;
  defaultParams?: Record<string, string | number>;
}

export class ApiClient {
  private axios: AxiosInstance;
  private defaultParams?: Record<string, string | number>;

  constructor({ service, defaultParams, headers }: ApiConfig) {
    this.defaultParams = defaultParams;
    const port = config.ports[service];
    this.axios = axios.create({
      baseURL: `http://${config.prod_server_ip}:${port}`,
      headers,
    });

    const attach = serviceInterceptors[service];
    if (attach) attach(this.axios);
  }

  private createURL(endpoint: string, params?: Record<string, string | number>): string {
    const searchParam = new URLSearchParams({
      ...this.defaultParams,
      ...params,
    } as Record<string, string>);
    return `${endpoint}${searchParam.toString()}`;
  }
  /** GET /resource?params */

  async fetchData<T>(endpoint: string, params?: Record<string, string | number>): Promise<T> {
    const url = this.createURL(endpoint, params);
    const { data } = await this.axios.get<T>(url);
    return data;
  }

  /** GET /resource/:id?params */
  async fetchDataById<T>(endpoint: string, id: string | number | null, params?: Record<string, string | number>): Promise<T> {
    const url = this.createURL(`${endpoint}/${id}`, params);
    const { data } = await this.axios.get<T>(url);
    return data;
  }

  /** DELETE /resource/:id */
  async deleteData<T = void>(endpoint: string, id: string | number): Promise<T> {
    const { data } = await this.axios.delete<T>(`${endpoint}/${id}`);
    return data;
  }

  /** POST /resource  (body = payload) */
  async createData<T, U = T>(endpoint: string, payload: U): Promise<T> {
    const { data } = await this.axios.post<T>(endpoint, payload);
    return data;
  }

  /** PUT /resource/:id  (body = payload) */
  async updateData<T, U = Partial<T>>(endpoint: string, id: string | number | null, payload: U): Promise<T> {
    const { data } = await this.axios.put<T>(`${endpoint}/${id}`, payload);
    return data;
  }
}
