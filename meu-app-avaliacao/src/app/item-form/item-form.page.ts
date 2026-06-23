import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ItemService } from '../services/item.service';
import { Item } from '../models/item.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-item-form',
  templateUrl: './item-form.page.html',
  styleUrls: ['./item-form.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ItemFormPage implements OnInit {

  private itemService = inject(ItemService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);
  private loadingCtrl = inject(LoadingController);

  item: Item = { nome: '', descricao: '', preco: 0 };
  editingId: string | null = null;
  selectedFile: File | null = null;
  previewUrl: string | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = id;
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);
    }
  }

  async saveItem() {
    if (!this.item.nome || !this.item.descricao) {
      this.showToast('Nome e descrição são obrigatórios!', 'danger');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Salvando...' });
    await loading.present();

    try {
      if (this.editingId) {
        await this.itemService.updateItem(this.editingId, this.item, this.selectedFile || undefined);
      } else {
        await this.itemService.addItem(this.item, this.selectedFile || undefined);
      }

      this.showToast('Item cadastrado com sucesso!', 'success');
      this.router.navigate(['/home']);

    } catch (error: any) {
      console.error('❌ Erro ao salvar:', error);
      this.showToast('Erro ao salvar item: ' + (error.message || ''), 'danger');
    } finally {
      await loading.dismiss();
    }
  }

  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color
    });
    await toast.present();
  }
}