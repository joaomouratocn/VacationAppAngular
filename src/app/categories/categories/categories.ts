import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { filter } from 'rxjs';
import { CategoryService } from '../category-service';
import { CategoryModel } from '../category-model';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  formFields: FormGroup;

  constructor(private categoryService:CategoryService){
    this.formFields = new FormGroup({
      name: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required)
    })
  }

  save(){
    this.formFields.markAllAsTouched()

    if(this.formFields.valid){
      this.categoryService.save(this.formFields.value)
      .subscribe({
        next: category => {
          console.log(category)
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
}
