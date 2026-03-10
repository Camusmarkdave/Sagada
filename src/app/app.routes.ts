import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { HangingCoffins } from './pages/hanging-coffins/hanging-coffins';
import { SeaClouds } from './pages/sea-clouds/sea-clouds';
import { SumaguingCave } from './pages/sumaguing-cave/sumaguing-cave';
import { BookNow } from './pages/book-now/book-now';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'hanging-coffins', component: HangingCoffins },
  { path: 'sea-of-clouds', component: SeaClouds },
  { path: 'sumaguing-cave', component: SumaguingCave },
  { path: 'book-now', component: BookNow },
  { path: '**', redirectTo: '' }
];