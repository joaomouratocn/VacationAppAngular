import { Component } from '@angular/core';
import { PlaceService } from '../../places/place-service';
import { PlaceModel } from '../../places/place-model';
import { CategoryModel } from '../../categories/category-model';
import { CategoryService } from '../../categories/category-service';

@Component({
  selector: 'app-galery',
  standalone: false,
  templateUrl: './galery.html',
  styleUrl: './galery.css',
})
export class Galery {
  name: string = '';
  category: string | null = null;
  categories: CategoryModel[] = [];
  places: PlaceModel[] = [];

  constructor(
    private categoryService: CategoryService,
    private placeService: PlaceService,
  ) {}

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (erro) => console.log(erro),
    });
  }

  search() {
    this.placeService.getAllFiltered(this.name, this.category).subscribe({
      next: (places) => (this.places = places),
      error: (erro) => console.log(erro),
    });
  }

  gettotStart(place: PlaceModel): string {
    return '&#9733'.repeat(place.review || 0) + '&#9734'.repeat(5 - (place.review || 0));
  }
}
