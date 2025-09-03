import {
  NgFor,
  NgIf,
  NgSwitch,
  NgSwitchCase,
  NgSwitchDefault,
} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchDefault, NgSwitchCase],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.scss',
})
export class DirectivesComponent {
  //types of directives
  shows = true;
  list = [
    {
      name: 'karishma',
      age: 23,
      city: 'nagpur',
    },
    {
      name: 'anshul',
      age: 23,
      city: 'nagpur',
    },
    {
      name: 'kajal',
      age: 23,
      city: 'nagpur',
    },
    {
      name: 'payal',
      age: 23,
      city: 'nagpur',
    },
  ];

  colors = '';
  changecolors(value: string) {
    this.colors = value;
  }
  inputChangecolors(event: Event) {
    this.colors = (event.target as HTMLInputElement).value;
  }
}
