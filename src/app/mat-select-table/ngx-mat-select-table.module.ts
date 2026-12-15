import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {A11yModule} from '@angular/cdk/a11y';
import {OverlayModule} from '@angular/cdk/overlay';
import {MatSortModule} from '@angular/material/sort';
import {MatTableModule} from '@angular/material/table';
import {MatSelectTableComponent} from './mat-select-table.component';

@NgModule({
  declarations: [MatSelectTableComponent],
  imports: [CommonModule, ReactiveFormsModule, A11yModule, OverlayModule, MatSortModule, MatTableModule],
  exports: [MatSelectTableComponent]
})
export class NgxMatSelectTableModule {}
