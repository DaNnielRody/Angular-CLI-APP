import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardStatus } from '../card.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() title: string = '';
  @Input() id: number = 0;
  @Input() status: CardStatus = 'Novo';
  @Output() editCard = new EventEmitter<{ id: number; title: string }>();
  @Output() deleteCard = new EventEmitter<number>();
  @Output() changeStatus = new EventEmitter<number>();

  onEdit() {
    this.editCard.emit({ id: this.id, title: this.title });
  }

  onDelete() {
    this.deleteCard.emit(this.id);
  }

  onChangeStatus(event: Event) {
    event.stopPropagation();
    this.changeStatus.emit(this.id);
  }

  getStatusClass(): string {
    return `status-${this.status
      .toLowerCase()
      .replace('ç', 'c')
      .replace('ã', 'a')}`;
  }
}
