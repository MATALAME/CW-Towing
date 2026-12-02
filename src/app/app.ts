import { Component, OnDestroy, OnInit, signal } from '@angular/core';

interface Manufacturer {
  name: string;
  logo: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  protected readonly makeGroups: Manufacturer[][] = [
    [
      { name: 'Jaguar', logo: '/assets/cw-towing/Jaguar-logo.jpg' },
      { name: 'Jeep', logo: '/assets/cw-towing/Jeep-logo.jpg' },
      { name: 'Mercedes-Benz', logo: '/assets/cw-towing/Mercedes-Benz-logo.jpg' }
    ],
    [
      { name: 'Volvo', logo: '/assets/cw-towing/Volvo-logo.jpg' },
      { name: 'Ford', logo: '/assets/cw-towing/ford-logo.jpg' },
      { name: 'Honda', logo: '/assets/cw-towing/honda-logo.jpg' }
    ]
  ];

  protected readonly activeMakeGroup = signal(0);
  protected readonly reducedMotion = signal(false);

  private carouselTimer: number | undefined;

  ngOnInit(): void {
    this.reducedMotion.set(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (this.reducedMotion()) return;

    this.carouselTimer = window.setInterval(() => {
      this.activeMakeGroup.update((current) => (current === 0 ? 1 : 0));
    }, 3200);
  }

  ngOnDestroy(): void {
    if (this.carouselTimer !== undefined) window.clearInterval(this.carouselTimer);
  }
}
