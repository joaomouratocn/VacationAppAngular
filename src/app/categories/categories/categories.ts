import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { filter } from 'rxjs';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  formFields: FormGroup;

  constructor(){
    this.formFields = new FormGroup({
      name: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required)
    })
  }

  save(){
    console.log('Name value: ', this.formFields.value)
    console.log('Is valid: ', this.formFields.valid)

    this.formFields.markAllAsTouched()

    if(this.formFields.valid){
      console.log('valid fields')
    }
  }

  isValidField(name:string):boolean{
    const field = this.formFields.get(name)
    return (field?.invalid && field?.touched) || false
  }
}
