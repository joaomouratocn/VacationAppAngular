import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoryModel } from '../../categories/category-model';
import { CategoryService } from '../../categories/category-service';
import { PlaceService } from '../place-service';

@Component({
  selector: 'app-place',
  standalone: false,
  templateUrl: './place.html',
  styleUrl: './place.css',
})
export class Place {
  formFields:FormGroup;
  categories: CategoryModel[] = []

  constructor(private categoryService:CategoryService, private placeService:PlaceService){
    this.formFields = new FormGroup({
      name: new FormControl('', Validators.required),
      category: new FormControl(null, Validators.required),
      location: new FormControl('', Validators.required),
      urlPhoto: new FormControl('', Validators.required),
      review: new FormControl(0, Validators.required)
    })
  }

  ngOnInit(){
    this.categoryService.getAll().subscribe({
      next: categories => this.categories = categories,
      error: erro => console.log(erro)
    })
  }

  save(){
    this.formFields.markAllAsTouched()
    if(this.formFields.valid){
      this.placeService.save(this.formFields.value).subscribe({
        next:placeModel => {
          console.log(placeModel)
          this.formFields.reset()
        },
        error: erro => console.log(erro)
      })
    }
  }

  isValidField(name:string):boolean{
    const field = this.formFields.get(name)
    return (field?.invalid && field?.touched) || false
  }

  isValidFieldNumber(name:string):boolean{
    const field = this.formFields.get(name)
    return (field?.value === 0 && field?.touched) || false
  }
}
