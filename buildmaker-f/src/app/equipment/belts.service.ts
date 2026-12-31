import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Belt } from './belt.model';

const MOCK_BELTS: Belt[] = [
    {
        id: 'mock-leather-belt',
        name: 'Leather Belt (prueba)',
        imageUrl: 'https://placehold.co/160x80/252f35/aab7bb?text=Leather+Belt',
    },
    {
        id: 'mock-heavy-belt',
        name: 'Heavy Belt (prueba)',
        imageUrl: 'https://placehold.co/160x80/252f35/aab7bb?text=Heavy+Belt',
    },
];

@Injectable({
    providedIn: 'root',
})
export class BeltsService {
    getBelts(): Observable<Belt[]> {
        return of(MOCK_BELTS).pipe(delay(500));
    }
}