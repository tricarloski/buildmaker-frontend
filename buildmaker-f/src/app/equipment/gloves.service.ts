import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { Glove } from './glove.model';

const MOCK_GLOVES: Glove[] = [

    {
        id: 'mock-glove-a',
        name: 'Guantes de prueba A',
        imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Guante+A',
    },
    {
        id: 'mock-glove-b',
        name: 'Guantes de prueba B',
        imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Guante+B',
    },
];


@Injectable({
    providedIn: 'root',
})
export class GlovesService {
    getGloves(): Observable<Glove[]> {
        return of(MOCK_GLOVES).pipe(delay(500));
    }
}