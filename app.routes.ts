import { Routes } from '@angular/router';
import { CensusListComponent } from './components/census-lis/census-lis';
import { AddCensusComponent } from './components/add-census/add-census';
import { EditCensusComponent } from './components/edit-census/edit-census';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'census-list' },
  { path: 'census-list', component: CensusListComponent },
  { path: 'add-census', component: AddCensusComponent },
  { path: 'edit-census/:id', component: EditCensusComponent }
];