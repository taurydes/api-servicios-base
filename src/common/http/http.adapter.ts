import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import * as fs from 'fs';
import * as https from 'https';
import * as path from 'path';

export class HttpAdapter {
  constructor() {}

  async get<T = any>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return axios.get<T>(url, config);
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return axios.post<T>(url, data, {
      ...config,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  async postWithCertificate<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    const certPath = process.env.CERT_PATH
      ? path.resolve(process.env.CERT_PATH)
      : path.join(
          process.cwd(),
          'auth',
          'certificates',
          'certificate_J303274641_27cb60726875432f.pfx',
        );
    const passphrase = process.env.CERT_PASSPHRASE || '';
    const pfx = fs.readFileSync(certPath);

    const httpsAgent = new https.Agent({
      pfx,
      passphrase,
      rejectUnauthorized: false,
    });

    return axios.post<T>(url, data, { ...config, httpsAgent });
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return axios.put<T>(url, data, config);
  }

  async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return axios.delete<T>(url, config);
  }
}
