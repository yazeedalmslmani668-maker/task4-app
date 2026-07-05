import { Component, Input } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-item',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './item.html',
  styleUrl: './item.css'
})
export class Item {
  @Input() id!: string;
}