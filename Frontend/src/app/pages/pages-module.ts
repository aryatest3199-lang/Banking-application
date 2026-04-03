import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing-module';
import { PagesComponent } from './pages/pages.component';
import { LayoutModule } from '../layout/layout-module';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AllUsersComponent } from './users/all-users/all-users.component';

@NgModule({
  declarations: [PagesComponent, AllUsersComponent],
  imports: [CommonModule, PagesRoutingModule, RouterModule, LayoutModule, FormsModule],
})
export class PagesModule {}
