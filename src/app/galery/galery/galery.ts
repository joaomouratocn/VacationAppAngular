import { Component } from '@angular/core';
import { PlaceService } from '../../places/place-service';
import { PlaceModel } from '../../places/place-model';
import { CategoryModel } from '../../categories/category-model';
import { CategoryService } from '../../categories/category-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-galery',
  standalone: false,
  templateUrl: './galery.html',
  styleUrl: './galery.css',
})
export class Galery {
  formFields = new FormGroup({
    searchTerm: new FormControl('', Validators.required),
    category: new FormControl(null, Validators.required),
  });
  categories: CategoryModel[] = [];
  places: PlaceModel[] = [];

  constructor(
    private categoryService: CategoryService,
    private placeService: PlaceService,
  ) {}

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (categories) => (this.categories = categories),
      error: (erro) => console.log(erro),
    });
    this.placeService.getAll().subscribe({
      next: (places) => (this.places = places),
      error: (erro) => console.log(erro),
    });
  }

  search() {}
}
