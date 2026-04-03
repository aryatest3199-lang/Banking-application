import { animate, group, query, style, transition, trigger } from '@angular/animations';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
  animations: [
    trigger('routeAnimations', [

      transition('login => register', [
        query(':enter, :leave', style({
          position: 'absolute',
          width: '100%'
        }), { optional: true }),

        group([
          query(':leave', [
            animate('400ms ease',
              style({ transform: 'translateX(-100%)', opacity: 0 })
            )
          ], { optional: true }),

          query(':enter', [
            style({ transform: 'translateX(100%)', opacity: 0 }),
            animate('400ms ease',
              style({ transform: 'translateX(0)', opacity: 1 })
            )
          ], { optional: true })
        ])
      ]),

      transition('register => login', [
        query(':enter, :leave', style({
          position: 'absolute',
          width: '100%'
        }), { optional: true }),

        group([
          query(':leave', [
            animate('400ms ease',
              style({ transform: 'translateX(100%)', opacity: 0 })
            )
          ], { optional: true }),

          query(':enter', [
            style({ transform: 'translateX(-100%)', opacity: 0 }),
            animate('400ms ease',
              style({ transform: 'translateX(0)', opacity: 1 })
            )
          ], { optional: true })
        ])
      ])

    ])
  ]
})
export class AppComponent {
  testValue: string = '';
  protected readonly title = signal('banking-app');
   prepareRoute(outlet: any) {
    return outlet?.activatedRouteData?.['animation'];
  }
}
