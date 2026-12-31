import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Weapon } from './weapon.model';

const MOCK_WEAPONS: Weapon[] = [
  {
    id: 'mock-one-handed-sword',
    name: 'Iron Sword (una mano, prueba)',
    imageUrl: 'https://placehold.co/160x240/252f35/aab7bb?text=One-Handed',
    twoHanded: false,
  },
  {
    id: 'mock-two-handed-axe',
    name: 'Great Axe (dos manos, prueba)',
    imageUrl: 'https://placehold.co/160x240/252f35/aab7bb?text=Two-Handed',
    twoHanded: true,
  },
  {
    id: 'mock-one-handed-mace',
    name: 'Iron Mace (una mano, prueba)',
    imageUrl: 'https://placehold.co/160x240/252f35/aab7bb?text=One-Handed',
    twoHanded: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class WeaponsService {
  getWeapons(): Observable<Weapon[]> {
    return of(MOCK_WEAPONS).pipe(delay(500));
  }
}