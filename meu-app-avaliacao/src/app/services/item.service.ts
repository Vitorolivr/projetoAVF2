import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, query, onSnapshot } from '@angular/fire/firestore';
import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private firestore = inject(Firestore);
  private storage = inject(Storage);

  getItems(): Observable<Item[]> {
    return new Observable(observer => {
      const itemsRef = collection(this.firestore, 'items');
      const q = query(itemsRef);
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Item[];
        observer.next(items);
      }, (error) => {
        observer.error(error);
      });
      return () => unsubscribe();
    });
  }

  async addItem(item: any, imagemFile?: File): Promise<void> {
    let imagemUrl = '';
    if (imagemFile) {
      imagemUrl = await this.uploadImage(imagemFile);
    }
    await addDoc(collection(this.firestore, 'items'), {
      ...item,
      imagemUrl,
      criadoEm: new Date()
    });
  }

  async updateItem(id: string, item: any, imagemFile?: File): Promise<void> {
    let imagemUrl = item.imagemUrl;
    if (imagemFile) {
      imagemUrl = await this.uploadImage(imagemFile);
    }
    await updateDoc(doc(this.firestore, `items/${id}`), { ...item, imagemUrl });
  }

  async deleteItem(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `items/${id}`));
  }

  private async uploadImage(file: File): Promise<string> {
    const fileName = `${Date.now()}_${file.name}`;
    const fileRef = ref(this.storage, `imagens/${fileName}`);
    await uploadBytes(fileRef, file);
    return await getDownloadURL(fileRef);
  }
}