import { Routes } from '@angular/router';
import { EditComponent } from './components/game-edit/game-edit.component';

export const routes: Routes = [
  { path: '', redirectTo: '/edit/0', pathMatch: 'full' },
  { path: 'edit/:id', component: EditComponent }
];
