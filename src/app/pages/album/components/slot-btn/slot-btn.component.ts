import { Component, EventEmitter, Input, Output } from '@angular/core';

// Interfaces
import { IStickerEvent } from '@interfaces/album.interface';
import { CollectionKey, ISlot } from '@models/album.models';

@Component({
  selector: 'slot-btn',
  templateUrl: './slot-btn.component.html',
  styleUrls: ['./slot-btn.component.css'],
})
export class SlotBtnComponent {
  @Input() slot!: ISlot;
  @Input() collectionId!: CollectionKey;
  @Input() slotClass?: string; // 'slot--mex', 'slot--coca_cola', etc

  @Output() addSticker = new EventEmitter<IStickerEvent>();
  @Output() removeSticker = new EventEmitter<IStickerEvent>();
  @Output() longPressRemove = new EventEmitter<IStickerEvent>();

  onAdd(): void {
    this.addSticker.emit({ collectionId: this.collectionId, slot: this.slot });
  }

  onRemove(): void {
    this.removeSticker.emit({ collectionId: this.collectionId, slot: this.slot });
  }

  onLongRemove(): void {
    this.longPressRemove.emit({ collectionId: this.collectionId, slot: this.slot });
  }
}
