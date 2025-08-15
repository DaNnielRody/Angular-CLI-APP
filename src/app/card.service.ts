import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Card {
  id: number;
  title: string;
  content: string;
}

@Injectable({
  providedIn: 'root',
})
export class CardService {
  private cards: Card[] = [
    {
      id: 1,
      title: 'Primeiro Card',
      content: 'Este é o conteúdo do primeiro card.',
    },
    {
      id: 2,
      title: 'Segundo Card',
      content: 'Este é o conteúdo do segundo card.',
    },
    {
      id: 3,
      title: 'Terceiro Card',
      content: 'Este é o conteúdo do terceiro card.',
    },
  ];

  private cardsSubject = new BehaviorSubject<Card[]>(this.cards);

  getCards(): Observable<Card[]> {
    return this.cardsSubject.asObservable();
  }

  addCard(title: string, content: string): void {
    const newCard: Card = {
      id: this.generateId(),
      title,
      content,
    };
    this.cards.push(newCard);
    this.cardsSubject.next([...this.cards]);
  }

  updateCard(id: number, title: string, content: string): void {
    const index = this.cards.findIndex((card) => card.id === id);
    if (index !== -1) {
      this.cards[index] = { ...this.cards[index], title, content };
      this.cardsSubject.next([...this.cards]);
    }
  }

  deleteCard(id: number): void {
    this.cards = this.cards.filter((card) => card.id !== id);
    this.cardsSubject.next([...this.cards]);
  }

  getCardById(id: number): Card | undefined {
    return this.cards.find((card) => card.id === id);
  }

  private generateId(): number {
    return Math.max(...this.cards.map((card) => card.id), 0) + 1;
  }
}
