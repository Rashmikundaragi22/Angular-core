import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  title: string='Demo world';
  @Input() message: string = '';

  constructor() { 
    console.log('Child Component: Constructor called');
    console.log(this.title);
    console.log(this.message);
  }

}
