import { Routes } from '@angular/router';
import { SignalsComponent } from './signals/signals.component';
import { LoginComponent } from './login/login.component';
import { StatementsComponent } from './statements/statements.component';
import { AboutComponent } from './about/about.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  // normal route
  // {path:'signals',component:SignalsComponent}

  //lazy loading with routes
  {
    path: 'signals',
    loadComponent: () =>
      import('./signals/signals.component').then((c) => c.SignalsComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.component').then((c) => c.LoginComponent),
  },

  {
    path: 'statements',
    loadComponent: () =>
      import('./statements/statements.component').then(
        (c) => c.StatementsComponent
      ),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about.component').then((c) => c.AboutComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then((c) => c.HomeComponent),
  },
  {
    path: '**',
    component: PageNotFoundComponent,
  },
];
