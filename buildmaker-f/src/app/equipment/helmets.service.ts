import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Helmet } from './helmet.model';

const MOCK_HELMETS: Helmet[] = [
  {
    id: 'mock-iron-helmet',
    name: 'Iron Helmet (prueba)',
    imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Iron+Helmet',
  },
  {
    id: 'mock-leather-cap',
    name: 'Leather Cap (prueba)',
    imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Leather+Cap',
  },
];

@Injectable({
  providedIn: 'root',
})
export class HelmetsService {
  getHelmets(): Observable<Helmet[]> {
    return of(MOCK_HELMETS).pipe(delay(500));
  }
}