import { Injectable } from "@angular/core";
import { Observable, delay, of } from "rxjs";
import type { BodyArmour } from "./body-armour.model";

const MOCK_BODY_ARMOURS: BodyArmour[] = [
    {
        id: 'mock-plate-vest',
        name: 'Plate Vest (prueba)',
        imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Plate+Vest',
    },
    {
        id: 'mock-chainmail-vest',
        name: 'Chainmail Vest (prueba)',
        imageUrl: 'https://placehold.co/160x160/252f35/aab7bb?text=Chainmail',
    },
];

@Injectable({
    providedIn: 'root',
})

export class BodyArmoursService {
    getBodyArmours(): Observable<BodyArmour[]> {
        return of(MOCK_BODY_ARMOURS).pipe(delay(500));
    }
}