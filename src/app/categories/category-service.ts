import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CategoryModel } from './category-model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private path = 'categories';
  constructor(private httpClient: HttpClient) {}

  save(category: CategoryModel): Observable<CategoryModel> {
    return this.httpClient.post<CategoryModel>(environment.apiUrl + this.path, category);
  }

  getAll(): Observable<CategoryModel[]> {
    return this.httpClient.get<CategoryModel[]>(environment.apiUrl + this.path);
  }
}
