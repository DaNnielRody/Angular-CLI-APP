import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from './card/card.component';
import { CardService, Card, CardStatus } from './card.service';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, CardComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, OnDestroy {
  cards: Card[] = [];
  isEditing = false;
  editingCardId: number | null = null;
  selectedStatus: CardStatus | 'Todos' = 'Todos';
  statusOptions: (CardStatus | 'Todos')[] = [
    'Todos',
    'Novo',
    'Pendente',
    'Concluído',
    'Bloqueado',
  ];

  formData = {
    title: '',
    content: '',
  };

  private subscription = new Subscription();

  constructor(private cardService: CardService) {}

  ngOnInit() {
    this.subscription.add(
      this.cardService.getFilteredCards().subscribe((cards) => {
        this.cards = cards;
      })
    );

    this.subscription.add(
      this.cardService.getStatusFilter().subscribe((filter) => {
        this.selectedStatus = filter;
      })
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onStatusFilterChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const status = target.value as CardStatus | 'Todos';
    this.cardService.setStatusFilter(status);
  }

  onSubmit() {
    if (this.formData.title.trim() && this.formData.content.trim()) {
      if (this.isEditing && this.editingCardId) {
        this.cardService.updateCard(
          this.editingCardId,
          this.formData.title,
          this.formData.content
        );
        this.resetForm();
      } else {
        this.cardService.addCard(this.formData.title, this.formData.content);
        this.resetForm();
      }
    }
  }

  onEditCard(cardData: { id: number; title: string }) {
    const card = this.cardService.getCardById(cardData.id);
    if (card) {
      this.isEditing = true;
      this.editingCardId = card.id;
      this.formData.title = card.title;
      this.formData.content = card.content;
    }
  }

  onDeleteCard(id: number) {
    this.cardService.deleteCard(id);
    if (this.editingCardId === id) {
      this.resetForm();
    }
  }

  onChangeCardStatus(id: number) {
    this.cardService.changeCardStatus(id);
  }

  resetForm() {
    this.isEditing = false;
    this.editingCardId = null;
    this.formData.title = '';
    this.formData.content = '';
  }

  cancelEdit() {
    this.resetForm();
  }
}
