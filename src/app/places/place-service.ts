import { Injectable } from '@angular/core';
import { PlaceModel } from './place-model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { App } from '../app';

@Injectable({
  providedIn: 'root',
})
export class PlaceService {
  private path = 'places'
  constructor(private httpClient:HttpClient){}

  save(place:PlaceModel):Observable<PlaceModel>{
    return this.httpClient.post<PlaceModel>(App.BASE_URL + this.path, place)
  }

  getAll(){
    return this.httpClient.get<PlaceModel[]>(App.BASE_URL + this.path)
  }
}
