import { Routes } from '@angular/router';
import { ButtonDemoComponent } from './button-demo/button-demo.component';
import { ModalDemoComponent } from './modal-demo/modal-demo.component';
import { PaginationDemoComponent } from './pagination-demo/pagination-demo.component';
import { SearchBarDemoComponent } from './searchbar-demo/searchbar-demo.component';
import { FormFieldWrapperDemoComponent } from './formfield-demo/formfield-demo.component';
import { DateFieldDemoComponent } from './datefield-demo/datefield-demo.component';
import { ToastDemoComponent } from './toast-demo/toast-demo.component';
import { DataTableDemoComponent } from './datatable-demo/datatable-demo.component';
import { LoadingDemoComponent } from './loading-demo/loading-demo.component';
import { BadgeDemoComponent } from './badge-demo/badge-demo.component';
import { SelectDemoComponent } from './select-demo/select-demo.component';
import { TextareaDemoComponent } from './textarea-demo/textarea-demo.component';
import { InputDemoComponent } from './input-demo/input-demo.component';
import { DropdownDemoComponent } from './dropdown-demo/dropdown-demo.component';

export const routes: Routes = [
  { path: '', redirectTo: '/button', pathMatch: 'full' },
  { path: 'button', component: ButtonDemoComponent },
  { path: 'modal', component: ModalDemoComponent },
  { path: 'pagination', component: PaginationDemoComponent },
  { path: 'searchbar', component: SearchBarDemoComponent },
  { path: 'formfield', component: FormFieldWrapperDemoComponent },
  { path: 'datefield', component: DateFieldDemoComponent },
  { path: 'toast', component: ToastDemoComponent },
  { path: 'datatable', component: DataTableDemoComponent },
  { path: 'loading', component: LoadingDemoComponent },
  { path: 'badge', component: BadgeDemoComponent },
  { path: 'select', component: SelectDemoComponent },
  { path: 'textarea', component: TextareaDemoComponent },
  { path: 'input', component: InputDemoComponent },
  { path: 'dropdown', component: DropdownDemoComponent },
  { path: '**', redirectTo: '/button' }
];
