import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Boot } from './boot.model';

const MOCK_BOOTS: Boot[] = [
  {
    id: 'mock-iron-greaves',
    name: 'Iron Greaves (prueba)',
    imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Iron+Greaves',
  },
  {
    id: 'mock-two-toned-a',
    name: 'Two-toned Boots (variante A, prueba)',
    imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Variante+A',
  },
  {
    id: 'mock-two-toned-b',
    name: 'Two-toned Boots (variante B, prueba)',
    imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Variante+B',
  },
  {
    id: 'mock-two-toner-c',
    name: 'Two-toned Boots (variante C, prueba)',
    imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Variante+C',
  },

];

@Injectable({
  providedIn: 'root',
})
export class BootsService {
  getBoots(): Observable<Boot[]> {
    return of(MOCK_BOOTS).pipe(delay(500));
  }
}