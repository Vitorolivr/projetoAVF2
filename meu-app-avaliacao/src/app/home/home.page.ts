import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Item {
  id?: number;
  nome: string;
  descricao: string;
  preco?: number;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage implements OnInit {

  items: Item[] = [];
  newItem: Item = { nome: '', descricao: '', preco: 0 };
  editingId: number | null = null;
  mensagem = '✅ Avaliação Formadora 4 - Ionic + Firebase (Demo)';

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    // Simulando dados (pode vir do Firebase depois)
    this.items = [
      { id: 1, nome: 'Produto Exemplo', descricao: 'Descrição de teste', preco: 29.90 }
    ];
  }

  addOrUpdateItem() {
    if (this.editingId !== null) {
      const index = this.items.findIndex(i => i.id === this.editingId);
      if (index !== -1) this.items[index] = { ...this.newItem, id: this.editingId };
    } else {
      this.newItem.id = Date.now();
      this.items.push({ ...this.newItem });
    }
    this.resetForm();
  }

  editItem(item: Item) {
    this.newItem = { ...item };
    this.editingId = item.id || null;
  }

  deleteItem(id: number) {
    if (confirm('Excluir item?')) {
      this.items = this.items.filter(i => i.id !== id);
    }
  }

  resetForm() {
    this.newItem = { nome: '', descricao: '', preco: 0 };
    this.editingId = null;
  }

  loadFromApi() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        alert(`✅ API REST carregada com sucesso! ${data.length} itens disponíveis.`);
        console.log('Dados da API:', data);
      });
  }
}