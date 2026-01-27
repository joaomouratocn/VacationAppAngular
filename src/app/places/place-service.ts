import { Injectable } from '@angular/core';
import { PlaceModel } from './place-model';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PlaceService {
  private path = 'places';
  constructor(private httpClient: HttpClient) {}

  save(place: PlaceModel): Observable<PlaceModel> {
    return this.httpClient.post<PlaceModel>(environment.apiUrl + this.path, place);
  }

  getAll() {
    return this.httpClient.get<PlaceModel[]>(environment.apiUrl + this.path);
  }

  getAllFiltered(name: string, category: string | null): Observable<PlaceModel[]> {
    let params = new HttpParams();
    if (name) {
      params = params.set('name_like', name);
    }
    if (category && category !== null) {
      params = params.set('category', category);
    }

    return this.httpClient.get<PlaceModel[]>(environment.apiUrl + this.path, { params: params });
  }
}
