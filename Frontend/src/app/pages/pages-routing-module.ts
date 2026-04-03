import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { PagesComponent } from './pages/pages.component';
import { LayoutComponent } from '../layout/layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent, // ✅ THIS ENABLES HEADER + SIDEBAR
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadChildren: () => import('../auth/auth-module').then((m) => m.AuthModule),
      },
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard-module').then((m) => m.DashboardModule),
      },
      {
        path: 'accounts',
        loadChildren: () => import('./accounts/accounts-module').then((m) => m.AccountsModule),
      },
      {
        path: 'transfer',
        loadChildren: () => import('./transfer/transfer-module').then((m) => m.TransferModule),
      },
      {
        path: 'payments',
        loadChildren: () => import('./payments/payments-module').then((m) => m.PaymentsModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
