import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  constructor(private firestore: Firestore) { }

  getItems(): Observable<Item[]> {
    const itemsRef = collection(this.firestore, 'items');
    return collectionData(itemsRef, { idField: 'id' }) as Observable<Item[]>;
  }

  addItem(item: Item) {
    const itemsRef = collection(this.firestore, 'items');
    return addDoc(itemsRef, item);
  }

  updateItem(id: string, item: Partial<Item>) {
    const itemRef = doc(this.firestore, `items/${id}`);
    return updateDoc(itemRef, item);
  }

  deleteItem(id: string) {
    const itemRef = doc(this.firestore, `items/${id}`);
    return deleteDoc(itemRef);
  }
}