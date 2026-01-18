import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {
title = 'Angualr life cyclehooks';
inputVal: string = '';

  constructor() { 
    console.log('Parent Component: Constructor called');
  }
  onbuttonClick(inputEl: HTMLInputElement){
    this.inputVal = inputEl.value;
    console.log(this.inputVal);
  }
}
