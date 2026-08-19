import { Component, EventEmitter, Input, Output } from '@angular/core';

// Interfaces
import { IStickerEvent } from '@interfaces/album.interface';
import { CollectionKey, ISlot } from '@models/album.models';

@Component({
  selector: 'slot-grid',
  templateUrl: './slot-grid.component.html',
  styleUrls: ['./slot-grid.component.css'],
})
export class SlotGridComponent {
  @Input() slots!: ISlot[];
  @Input() collectionId!: CollectionKey;
  @Input() slotTypePrefix?: string; // 'slot--' + type o kind

  @Output() addSticker = new EventEmitter<IStickerEvent>();
  @Output() removeSticker = new EventEmitter<IStickerEvent>();
  @Output() longPressRemove = new EventEmitter<IStickerEvent>();

  getSlotClass(slot: ISlot): string {
    return this.slotTypePrefix ? `slot--${this.slotTypePrefix}` : `slot--${slot.type}`;
  }

  trackByIndex(_: number, slot: ISlot): number {
    return slot.pos;
  }
}
