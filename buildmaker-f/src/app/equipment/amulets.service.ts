import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Amulet } from './amulet.model';

const MOCK_AMULETS: Amulet[] = [
    {
        id: 'mock-jade-amulet',
        name: 'Jade Amulet (prueba)',
        imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Jade+Amulet',
    },
    {
        id: 'mock-amber-amulet',
        name: 'Amber Amulet (prueba)',
        imageUrl: 'https://placehold.co/120x120/252f35/aab7bb?text=Amber+Amulet',
    },
];

@Injectable({
    providedIn: 'root',
})
export class AmuletsService {
    getAmulets(): Observable<Amulet[]> {
        return of(MOCK_AMULETS).pipe(delay(500));
    }
}