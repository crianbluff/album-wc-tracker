import { Component, EventEmitter, Input, Output } from '@angular/core';

// Interfaces
import { ICountryView, IGroupView, IStickerEvent } from '@interfaces/album.interface';

@Component({
  selector: 'group-details',
  templateUrl: './group-details.component.html',
  styleUrls: ['./group-details.component.css'],
})
export class GroupDetailsComponent {
  @Input() group!: IGroupView;
  @Input() showProgress: boolean = true;

  @Output() addSticker = new EventEmitter<IStickerEvent>();
  @Output() removeSticker = new EventEmitter<IStickerEvent>();
  @Output() longPressRemove = new EventEmitter<IStickerEvent>();

  trackByCountryId(_: number, country: ICountryView): string {
    return country.id;
  }
}
