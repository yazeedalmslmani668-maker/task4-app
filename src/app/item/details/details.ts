import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  private route = inject(ActivatedRoute);

  constructor() {
    const parentId = this.route.parent?.snapshot.paramMap.get('id');
    console.log('Current route param (id):', parentId);
  }
}