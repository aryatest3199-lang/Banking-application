import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout/layout.component';
import { AllUsersComponent } from './pages/users/all-users/all-users.component';

const routes: Routes = [
  {
    path: '',
    // component: LayoutComponent, // ✅ ALWAYS visible
    children: [
      // 🔐 AUTH
      {
        path: 'auth',
        loadChildren: () => import('./auth/auth-module').then((m) => m.AuthModule),
      },

      // 🏠 MAIN APP
      {
        path: '',
        loadChildren: () => import('./pages/pages-module').then((m) => m.PagesModule),
      },

      // 🔁 Default redirect
      {
        path: '',
        redirectTo: 'auth/login',
        pathMatch: 'full',
      },
      {
        path: 'users',
        component: AllUsersComponent,
      },
    ],
  },

  { path: '**', redirectTo: 'auth/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
