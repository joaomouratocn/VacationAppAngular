import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CategoryModel } from './category-model';
import { Observable } from 'rxjs';
import { App } from '../app';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private path = 'categories';
  constructor(private httpClient: HttpClient) {}

  save(category: CategoryModel): Observable<CategoryModel> {
    return this.httpClient.post<CategoryModel>(App.BASE_URL + this.path, category);
  }

  getAll(): Observable<CategoryModel[]> {
    return this.httpClient.get<CategoryModel[]>(App.BASE_URL + this.path);
  }
}
