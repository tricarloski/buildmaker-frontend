import { computed, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BootsService } from './boots.service';
import type { Boot } from './boot.model';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly bootsService = inject(BootsService);

  constructor() {
    this.bootsService.getBoots().subscribe(boots => {
      this.boots.set(boots);
    });
  }
  protected readonly title = signal('buildmaker-f');
  protected readonly boots = signal<Boot[]>([]);
  protected readonly bootSearch = signal('');
  protected readonly selectedBoot = signal('');
  protected onBootSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const search = input.value.trim().toLowerCase();

    this.bootSearch.set(input.value);

    const boot = this.boots().find(
      item => item.name.toLowerCase() === search
    );

    this.selectedBoot.set(boot?.id ?? '');
  }
  protected readonly selectedBootItem = computed(() =>
    this.boots().find(boot => boot.id === this.selectedBoot())
  );
}
