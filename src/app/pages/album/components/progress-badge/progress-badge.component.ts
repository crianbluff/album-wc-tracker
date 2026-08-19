import { Component, Input } from '@angular/core';

// Interfaces
import { IProgress } from '@interfaces/album.interface';

@Component({
  selector: 'progress-badge',
  templateUrl: './progress-badge.component.html',
  styleUrls: ['./progress-badge.component.css'],
})
export class ProgressBadgeComponent {
  @Input() progress!: IProgress | null;
  @Input() label?: string;
}
