import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Apod } from '../model/apod.model';
import { ApodQuery } from '../model/apod-query.model';

@Injectable({
  providedIn: 'root'
})
export class ApodService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.nasa.gov/planetary/apod';

  // Sustituye este valor por tu API Key real del examen
  private readonly apiKey = 'JTxUphsFmlsmXs43bIhAzrBfosuEMzJHRocHUUnb';

  getApods(filters: ApodQuery): Observable<Apod | Apod[]> {
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('thumbs', String(filters.thumbs ?? true));

    if (filters.date) {
      params = params.set('date', filters.date);
    }

    if (filters.start_date) {
      params = params.set('start_date', filters.start_date);
    }

    if (filters.end_date) {
      params = params.set('end_date', filters.end_date);
    }

    if (filters.count !== undefined && filters.count !== null) {
      params = params.set('count', filters.count.toString());
    }

    return this.http.get<Apod | Apod[]>(this.baseUrl, { params });
  }

  getApodByDate(date: string): Observable<Apod> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('date', date)
      .set('thumbs', 'true');

    return this.http.get<Apod>(this.baseUrl, { params });
  }
}