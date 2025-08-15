import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() title: string = '';
  @Input() id: number = 0;
  @Output() editCard = new EventEmitter<{ id: number; title: string }>();
  @Output() deleteCard = new EventEmitter<number>();

  onEdit() {
    this.editCard.emit({ id: this.id, title: this.title });
  }

  onDelete() {
    this.deleteCard.emit(this.id);
  }
}
