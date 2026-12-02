import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  host: {
    '[class.dark-mode]': 'darkMode()'
  },
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy, OnInit {
  protected readonly reducedMotion = signal(false);
  protected readonly darkMode = signal(true);

  private readonly host = inject(ElementRef<HTMLElement>);
  private revealObserver: IntersectionObserver | undefined;

  protected toggleDarkMode(): void {
    this.darkMode.update((enabled) => !enabled);
  }

  ngAfterViewInit(): void {
    if (this.reducedMotion() || !('IntersectionObserver' in window)) return;

    const targets: NodeListOf<HTMLElement> = this.host.nativeElement.querySelectorAll(
      '.hero-content, .quick-item, .section-heading, .service-image-strip figure, .service-card, .work-tile, .insurers-heading, .insurer-tile, .testimonial-card, .about-photo, .about-copy, .safety-intro, .safety-step, .coverage-inner, .contact-copy, .contact-card'
    );
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    this.revealObserver = observer;
    targets.forEach((target) => {
      target.classList.add('scroll-reveal');
      observer.observe(target);
    });
  }

  ngOnInit(): void {
    this.reducedMotion.set(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }
}
