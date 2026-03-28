import { Routes } from '@angular/router';
import { ApodList } from './pages/apod-list/apod-list';
import { ApodDetail } from './pages/apod-detail/apod-detail';

export const routes: Routes = [
  {
    path: '',
    component: ApodList
  },
  {
    path: 'detalle/:date',
    component: ApodDetail
  },
  {
    path: '**',
    redirectTo: ''
  }
];