import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { PagesComponent } from '../pages/pages/pages.component';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('../pages/dashboard/dashboard-module').then(m => m.DashboardModule)
      },
      {
        path: 'accounts',
        loadChildren: () =>
          import('../pages/accounts/accounts-module').then(m => m.AccountsModule)
      },
      {
        path: 'transfer',
        loadChildren: () =>
          import('../pages/transfer/transfer-module').then(m => m.TransferModule)
      },
      {
        path: 'payments',
        loadChildren: () =>
          import('../pages/payments/payments-module').then(m => m.PaymentsModule)
      }
    ]
  }
];



@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutRoutingModule { }
