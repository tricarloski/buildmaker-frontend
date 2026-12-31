import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Ring } from './ring.model';


const MOCK_RINGS: Ring[] = [
    {
        id: 'mock-iron-ring',
        name: 'Iron Ring (prueba)',
        imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Iron+Ring',
    },
    {
        id: 'mock-two-stone-ring',
        name: 'Two-Stone Ring (prueba)',
        imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Two-Stone',
    },
    {
        id: 'mock-sapphire-ring',
        name: 'Sapphire Ring (prueba)',
        imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Sapphire',
    },
];

@Injectable({
    providedIn: 'root',
})
export class RingsService {
    getRings(): Observable<Ring[]> {
        return of(MOCK_RINGS).pipe(delay(500))
    }
}