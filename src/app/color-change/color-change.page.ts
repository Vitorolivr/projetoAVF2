import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-color-change',
  templateUrl: './color-change.page.html',
  styleUrls: ['./color-change.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ColorChangePage {
  red = 120;
  green = 80;
  blue = 200;

  buttonColor = 'rgb(120,80,200)';
  bgColor = 'rgb(40,40,60)';

  changeButtonColor() {
    this.buttonColor = `rgb(${this.red}, ${this.green}, ${this.blue})`;
  }

  changeBackgroundColor() {
    this.bgColor = `rgb(${this.red}, ${this.green}, ${this.blue})`;
  }
}