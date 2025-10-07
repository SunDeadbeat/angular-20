import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JsonipConstant } from '../constants';

@Injectable({
  providedIn: 'root'
})
export class JsonipService {
  constructor(private httpClient: HttpClient) { }

  public getIP(): Observable<{ ip: string }> {
    return this.httpClient.get<{ ip: string }>(JsonipConstant.API_IP_URL);
  }

  public getIPv4(): Observable<{ ip: string }> {
    return this.httpClient.get<{ ip: string }>(JsonipConstant.API_IPV4_URL);
  }

  public getIPv6(): Observable<{ ip: string }> {
    return this.httpClient.get<{ ip: string }>(JsonipConstant.API_IPV6_URL);
  }
}
