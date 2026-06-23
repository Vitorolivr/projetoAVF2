import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'item-form',
    loadComponent: () => import('./item-form/item-form.page').then(m => m.ItemFormPage)
  },
  {
    path: 'item-form/:id',
    loadComponent: () => import('./item-form/item-form.page').then(m => m.ItemFormPage)
  },
  {
    path: 'item-detail/:id',
    loadComponent: () => import('./item-detail/item-detail.page').then(m => m.ItemDetailPage)
  }
];