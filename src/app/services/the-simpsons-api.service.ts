import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TheSimpsonsApiConstant } from '../constants';

@Injectable({
  providedIn: 'root'
})
export class TheSimpsonsApiService {
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
  });

  constructor(private httpClient: HttpClient) { }

  public find(params: any): Observable<any> {
    return this.httpClient.get<any>(TheSimpsonsApiConstant.CHARACTER_FIND, { headers: this.headers, params });
  }

  public findOne(id: number): Observable<any> {
    return this.httpClient.get<any>(TheSimpsonsApiConstant.CHARACTER_FIND_ONE(id),  { headers: this.headers });
  }
}