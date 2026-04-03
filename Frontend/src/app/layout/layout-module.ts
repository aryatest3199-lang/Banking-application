import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { LayoutComponent } from './layout/layout.component';
import { RouterModule } from '@angular/router';
import { LayoutRoutingModule } from './layout-routing.module';

@NgModule({
  declarations: [HeaderComponent, SidebarComponent, FooterComponent, LayoutComponent],
  imports: [CommonModule, RouterModule, LayoutRoutingModule],
  exports: [HeaderComponent, SidebarComponent, FooterComponent, LayoutComponent],
})
export class LayoutModule {}
