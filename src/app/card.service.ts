import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, combineLatest } from 'rxjs';

export type CardStatus = 'Novo' | 'Pendente' | 'Concluído' | 'Bloqueado';

export interface Card {
  id: number;
  title: string;
  content: string;
  status: CardStatus;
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
      status: 'Novo',
    },
    {
      id: 2,
      title: 'Segundo Card',
      content: 'Este é o conteúdo do segundo card.',
      status: 'Pendente',
    },
    {
      id: 3,
      title: 'Terceiro Card',
      content: 'Este é o conteúdo do terceiro card.',
      status: 'Concluído',
    },
  ];

  private cardsSubject = new BehaviorSubject<Card[]>(this.cards);
  private statusFilterSubject = new BehaviorSubject<CardStatus | 'Todos'>(
    'Todos'
  );

  getCards(): Observable<Card[]> {
    return this.cardsSubject.asObservable();
  }

  getFilteredCards(): Observable<Card[]> {
    return combineLatest([
      this.cardsSubject.asObservable(),
      this.statusFilterSubject.asObservable(),
    ]).pipe(
      map(([cards, filter]) => {
        if (filter === 'Todos') {
          return cards;
        }
        return cards.filter((card) => card.status === filter);
      })
    );
  }

  getStatusFilter(): Observable<CardStatus | 'Todos'> {
    return this.statusFilterSubject.asObservable();
  }

  setStatusFilter(status: CardStatus | 'Todos'): void {
    this.statusFilterSubject.next(status);
  }

  addCard(title: string, content: string): void {
    const newCard: Card = {
      id: this.generateId(),
      title,
      content,
      status: 'Novo',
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

  changeCardStatus(id: number): void {
    const index = this.cards.findIndex((card) => card.id === id);
    if (index !== -1) {
      const currentStatus = this.cards[index].status;
      const nextStatus = this.getNextStatus(currentStatus);
      this.cards[index] = { ...this.cards[index], status: nextStatus };
      this.cardsSubject.next([...this.cards]);
    }
  }

  private getNextStatus(currentStatus: CardStatus): CardStatus {
    const statusOrder: CardStatus[] = [
      'Novo',
      'Pendente',
      'Concluído',
      'Bloqueado',
    ];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    return statusOrder[nextIndex];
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
