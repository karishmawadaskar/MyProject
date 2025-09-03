import { Component, computed, Input, input, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.scss',
})
export class SignalsComponent {
  x = signal(10);
  y = signal(20);
  z = computed(() => this.x() + this.y());

  add() {
    console.log(this.z());
  }

  update() {
    this.x.set(100);
  }

  @Input() user: string = '';
}
