import { Component, EventEmitter, Input, Output } from '@angular/core';

// Interfaces
import { ICountryView, IStickerEvent } from '@interfaces/album.interface';

@Component({
  selector: 'country-details',
  templateUrl: './country-details.component.html',
  styleUrls: ['./country-details.component.css'],
})
export class CountryDetailsComponent {
  @Input() country!: ICountryView;
  @Input() showProgress: boolean = true;

  @Output() addSticker = new EventEmitter<IStickerEvent>();
  @Output() removeSticker = new EventEmitter<IStickerEvent>();
  @Output() longPressRemove = new EventEmitter<IStickerEvent>();
}
