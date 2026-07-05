import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  private route = inject(ActivatedRoute);

  listParam = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('list')))
  );
  enableParam = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('enable')))
  );
}