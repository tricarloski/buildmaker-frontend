import { computed, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BootsService } from './equipment/boots.service';
import type { Boot } from './equipment/boot.model';
import { GlovesService } from './equipment/gloves.service';
import type { Glove } from './equipment/glove.model';
import { BeltsService } from './equipment/belts.service';
import type { Belt } from './equipment/belt.model';
import { RingsService } from './equipment/rings.service';
import type { Ring } from './equipment/ring.model';
import { AmuletsService } from './equipment/amulets.service';
import type { Amulet } from './equipment/amulet.model';
import { BodyArmoursService } from './equipment/body-armours.service';
import type { BodyArmour } from './equipment/body-armour.model';
import { HelmetsService } from './equipment/helmets.service';
import type { Helmet } from './equipment/helmet.model';
import { WeaponsService } from './equipment/weapons.service';
import type { Weapon } from './equipment/weapon.model';



@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly bootsService = inject(BootsService);
  private readonly glovesService = inject(GlovesService);
  private readonly beltsService = inject(BeltsService);
  private readonly ringsService = inject(RingsService);
  private readonly amuletsService = inject(AmuletsService);
  private readonly bodyArmoursService = inject(BodyArmoursService);
  private readonly heltmetsService = inject(HelmetsService);
  private readonly weaponsService = inject(WeaponsService);

  constructor() {
    this.bootsService.getBoots().subscribe(boots => {
      this.boots.set(boots);
    });

    this.glovesService.getGloves().subscribe(gloves => {
      this.gloves.set(gloves);
    });

    this.beltsService.getBelts().subscribe(belts => {
      this.belts.set(belts);
    })

    this.ringsService.getRings().subscribe(rings => {
      this.rings.set(rings);
    })

    this.amuletsService.getAmulets().subscribe(amulets => {
      this.amulets.set(amulets);
    })
    this.bodyArmoursService.getBodyArmours().subscribe(bodyArmours => {
      this.bodyArmours.set(bodyArmours);
    });

    this.heltmetsService.getHelmets().subscribe(helmets => {
      this.helmets.set(helmets);
    })

    this.weaponsService.getWeapons().subscribe(weapons => {
      this.weapons.set(weapons);
    });

  }
  protected readonly title = signal('buildmaker-f');
  protected readonly boots = signal<Boot[]>([]);
  protected readonly gloves = signal<Glove[]>([]);
  protected readonly belts = signal<Belt[]>([]);
  protected readonly rings = signal<Ring[]>([]);
  protected readonly amulets = signal<Amulet[]>([]);
  protected readonly bodyArmours = signal<BodyArmour[]>([]);
  protected readonly helmets = signal<Helmet[]>([]);
  protected readonly weapons = signal<Weapon[]>([]);

  protected readonly bootSearch = signal('');
  protected readonly selectedBoot = signal('');
  protected readonly gloveSearch = signal('');
  protected readonly selectedGlove = signal('');
  protected readonly beltSearch = signal('');
  protected readonly selectedBelt = signal('');
  protected readonly ringSearch = signal('');
  protected readonly selectedRing = signal('');
  protected readonly ring1Search = signal('');
  protected readonly selectedRing1 = signal('');
  protected readonly ring2Search = signal('');
  protected readonly selectedRing2 = signal('');
  protected readonly amuletSearch = signal('');
  protected readonly selectedAmulet = signal('');
  protected readonly bodyArmourSearch = signal('');
  protected readonly selectedBodyArmour = signal('');
  protected readonly helmetSearch = signal('');
  protected readonly selectedHelmet = signal('');
  protected readonly primaryWeaponSearch = signal('');
  protected readonly selectedPrimaryWeapon = signal('');
  protected readonly secondaryWeaponSearch = signal('');
  protected readonly selectedSecondaryWeapon = signal('');


  protected onBootSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.bootSearch.set(input.value);

    const boot = this.boots().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedBoot.set(boot?.id ?? '');
  }

  protected onGloveSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.gloveSearch.set(input.value);

    const glove = this.gloves().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedGlove.set(glove?.id ?? '');
  }

  protected onBeltSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.beltSearch.set(input.value);

    const belt = this.belts().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedBelt.set(belt?.id ?? '');
  }

  protected onRing1SearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.ring1Search.set(input.value);

    const ring = this.rings().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedRing1.set(ring?.id ?? '');
  }

  protected onRing2SearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.ring2Search.set(input.value);

    const ring = this.rings().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedRing2.set(ring?.id ?? '');
  }

  protected onAmuletSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.amuletSearch.set(input.value);

    const amulet = this.amulets().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedAmulet.set(amulet?.id ?? '');
  }

  protected onBodyArmourSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.bodyArmourSearch.set(input.value);

    const bodyArmour = this.bodyArmours().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedBodyArmour.set(bodyArmour?.id ?? '');
  }

  protected onHelmetSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.helmetSearch.set(input.value);

    const helmet = this.helmets().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedHelmet.set(helmet?.id ?? '');
  }

  protected onPrimaryWeaponSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.primaryWeaponSearch.set(input.value);

    const weapon = this.weapons().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedPrimaryWeapon.set(weapon?.id ?? '');

    if (weapon?.twoHanded) {
      this.secondaryWeaponSearch.set('');
      this.selectedSecondaryWeapon.set('');
    }
  }

  protected onSecondaryWeaponSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.secondaryWeaponSearch.set(input.value);

    const weapon = this.weapons().find(
      item => !item.twoHanded && item.name.toLowerCase() === search
    );

    this.selectedSecondaryWeapon.set(weapon?.id ?? '');
  }




  protected readonly selectedBootItem = computed(() =>
    this.boots().find(boot => boot.id === this.selectedBoot())
  );

  protected readonly selectedGloveItem = computed(() =>
    this.gloves().find(glove => glove.id === this.selectedGlove())
  );

  protected readonly selectedBeltItem = computed(() =>
    this.belts().find(belt => belt.id === this.selectedBelt())
  );

  protected readonly selectedRing1Item = computed(() =>
    this.rings().find(ring => ring.id === this.selectedRing1())
  );

  protected readonly selectedRing2Item = computed(() =>
    this.rings().find(ring => ring.id === this.selectedRing2())
  );

  protected readonly selectedAmuletItem = computed(() =>
    this.amulets().find(amulet => amulet.id === this.selectedAmulet())
  );

  protected readonly selectedBodyArmourItem = computed(() =>
    this.bodyArmours().find(bodyArmour => bodyArmour.id === this.selectedBodyArmour())
  );

  protected readonly selectedHelmetItem = computed(() =>
    this.helmets().find(helmet => helmet.id === this.selectedHelmet())
  );

  protected readonly selectedPrimaryWeaponItem = computed(() =>
    this.weapons().find(weapon => weapon.id === this.selectedPrimaryWeapon())
  );

  protected readonly selectedSecondaryWeaponItem = computed(() =>
    this.weapons().find(weapon => weapon.id === this.selectedSecondaryWeapon())
  );

  protected readonly isPrimaryWeaponTwoHanded = computed(() =>
    this.selectedPrimaryWeaponItem()?.twoHanded ?? false
  );
}
