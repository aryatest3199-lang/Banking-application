import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TransferRoutingModule } from './transfer-routing-module';
import { TransferComponent } from './transfer/transfer.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [TransferComponent],
  imports: [CommonModule,FormsModule,FormsModule, TransferRoutingModule],
})
export class TransferModule {}
