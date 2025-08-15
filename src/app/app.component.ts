import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from './card/card.component';
import { CardService, Card } from './card.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, CardComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  cards: Card[] = [];
  isEditing = false;
  editingCardId: number | null = null;
  
  formData = {
    title: '',
    content: ''
  };

  constructor(private cardService: CardService) {}

  ngOnInit() {
    this.cardService.getCards().subscribe(cards => {
      this.cards = cards;
    });
  }

  onSubmit() {
    if (this.formData.title.trim() && this.formData.content.trim()) {
      if (this.isEditing && this.editingCardId) {
        this.cardService.updateCard(this.editingCardId, this.formData.title, this.formData.content);
        this.resetForm();
      } else {
        this.cardService.addCard(this.formData.title, this.formData.content);
        this.resetForm();
      }
    }
  }

  onEditCard(cardData: {id: number, title: string}) {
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
