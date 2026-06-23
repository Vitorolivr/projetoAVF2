import { Component, OnInit, inject, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { ItemService } from '../services/item.service';
import { Item } from '../models/item.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {

  private injector = inject(EnvironmentInjector);
  private itemService = inject(ItemService);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);

  items: Item[] = [];
  isLoading = false;

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    runInInjectionContext(this.injector, () => {
      this.itemService.getItems().subscribe({
        next: (data) => {
          this.items = data;
        },
        error: (err) => {
          console.error('Erro ao carregar itens:', err);
        }
      });
    });
  }

  editItem(item: Item) {
    this.router.navigate(['/item-form', item.id]);
  }

  deleteItem(id: string) {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      this.itemService.deleteItem(id).then(() => {
        this.showToast('Item excluído com sucesso!', 'success');
      }).catch(err => {
        console.error(err);
        this.showToast('Erro ao excluir', 'danger');
      });
    }
  }

  goToNewItem() {
    this.router.navigate(['/item-form']);
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color
    });
    await toast.present();
  }

  loadFromApi() {
    this.isLoading = true;
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(() => this.showToast('API REST carregada (demo)', 'primary'))
      .catch(() => this.showToast('Erro na API', 'danger'))
      .finally(() => this.isLoading = false);
  }
}