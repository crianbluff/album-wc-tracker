import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

// Album Services
import {
  AlbumStoreService,
  AlbumProgressService,
  AlbumViewService,
  AlbumClipboardService,
  AlbumStatsService,
} from '@album-s/index';

// Shared Services
import { AlertsService, AudioService } from '@sh-services/index';

// Interfaces
import { IGroupView, IStickerEvent } from '@interfaces/album.interface';
import { CollectionKey, GroupId, ISlot, ToastCase } from '@models/album.models';

// Pipes
import { FlagmojiPipe } from '@sh-pipes/flag-three-letters-code.pipe';

// Alert Messages
import { COPY_MSG, COUNTER_MSG, SLOT_MSG } from '@sh/alert-msgs';

@Component({
  selector: 'duplicates',
  templateUrl: './duplicates.component.html',
  styleUrls: ['../../album.component.css', './duplicates.component.css'],
})
export class DuplicatesComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  readonly totalProgress$ = this._albumStore.album$.pipe(map(() => this._albumProgress.getTotalProgress()));

  // snapshot fijo al entrar — no se reactualiza con el álbum
  groupViews: IGroupView[] = [];

  get duplicatesString(): string {
    return this._albumClipboard.generateDuplicatesString();
  }
  get hasDuplicates(): boolean {
    return this._albumStats.getAllDuplicates().totalRepeated > 0;
  }
  get totalDuplicates(): number {
    return this._albumStats.getAllDuplicates().totalRepeated;
  }

  constructor(
    private readonly _albumStore: AlbumStoreService,
    private readonly _albumProgress: AlbumProgressService,
    private readonly _albumClipboard: AlbumClipboardService,
    private readonly _albumView: AlbumViewService,
    private readonly _albumStats: AlbumStatsService,
    private readonly _alerts: AlertsService,
    private readonly _flagmoji: FlagmojiPipe,
    private readonly _audio: AudioService
  ) {}

  ngOnInit(): void {
    // toma la snapshot una sola vez al entrar
    this.groupViews = this._albumView.getDuplicatesGroupViews();

    // solo actualiza qty de los slots existentes — no agrega ni quita slots
    this._albumStore.album$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.groupViews.forEach(group => {
        group.progress = this._albumProgress.getGroupProgress(group.id as GroupId) ?? group.progress;

        group.countries?.forEach(country => {
          const updated = this._albumStore.getCollection(country.id as CollectionKey);
          country.progress = this._albumProgress.getProgressById(country.id as CollectionKey);

          country.slots = country.slots.map(slot => {
            const updatedSlot = updated.slots.find(s => s.pos === slot.pos);
            return updatedSlot ?? slot;
          });
        });

        // especiales
        if (group.slots) {
          const updated = this._albumStore.getCollection(group.id as CollectionKey);
          group.slots = group.slots.map(slot => {
            const updatedSlot = updated.slots.find(s => s.pos === slot.pos);
            return updatedSlot ?? slot;
          });
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onAddSticker(evt: IStickerEvent): void {
    const { collectionId, slot } = evt;
    const flag = this._flagmoji.transform(collectionId);
    this._albumStore.addSticker(collectionId, slot.pos);
    this._audio.play('repeated');
    this._alerts.showToast({ icon: 'success', title: SLOT_MSG.toast.repeated(slot.label, flag) });
  }

  onRemoveSticker(evt: IStickerEvent, isLongPress: boolean = false): void {
    const { collectionId, slot } = evt;
    const flag = this._flagmoji.transform(collectionId);
    const isLast = slot.qty === 1;

    if (isLongPress && slot.qty === 0) return;

    if (slot.qty === 0) {
      this._alerts.showInfo({
        icon: 'warning',
        html: SLOT_MSG.removeError.body,
        title: SLOT_MSG.removeError.title(slot.label, flag),
        allowClose: false,
      });
      return;
    }

    if (slot.qty < 3 || isLongPress) {
      this._albumStore.removeSticker(collectionId, slot.pos);
      this._audio.play('remove');
      this._alerts.showToast({
        icon: 'warning',
        title: isLast ? SLOT_MSG.toast.removed(slot.label, flag) : SLOT_MSG.toast.repeatedRemoved(slot.label, flag),
      });
      return;
    }

    this.openCounterModal(collectionId, slot);
  }

  private openCounterModal(collectionId: CollectionKey, slot: ISlot): void {
    let counter = slot.qty;
    const initialQty = slot.qty;
    const flag = this._flagmoji.transform(collectionId);

    const getSubtext = (qty: number): string =>
      [
        { condition: qty === 0, text: COUNTER_MSG.status.noSticker },
        { condition: qty === 1, text: COUNTER_MSG.status.albumCompleted },
        { condition: qty > 1, text: COUNTER_MSG.status.repeated(qty - 1) },
      ].find(x => x.condition)?.text ?? '';

    const TOAST_CASES: ToastCase[] = [
      { condition: d => d > 0, emoji: '📌', message: d => COUNTER_MSG.changes.added(d), type: 'success' },
      { condition: d => d < 0, emoji: '🗑️', message: d => COUNTER_MSG.changes.removed(d), type: 'warning' },
    ];

    const updateCounter = (valueEl: HTMLSpanElement, subtextEl: HTMLParagraphElement, delta: number): void => {
      if (delta < 0 && counter <= 0) return;
      counter += delta;
      valueEl.textContent = counter.toString();
      subtextEl.textContent = getSubtext(counter);
      this._audio.play(delta > 0 ? 'repeated' : 'remove');
    };

    this._alerts
      .showAlert({
        title: COUNTER_MSG.modal.title(flag, slot.label),
        html: COUNTER_MSG.modal.html(counter, getSubtext(counter)),
        icon: 'question',
        allowClose: false,
        opts: {
          width: 'auto',
          didOpen: () => {
            const plusBtn = document.getElementById('plus-counter') as HTMLButtonElement;
            const minusBtn = document.getElementById('minus-counter') as HTMLButtonElement;
            const valueEl = document.getElementById('value-counter') as HTMLSpanElement;
            const subtextEl = document.getElementById('subtext-counter') as HTMLParagraphElement;

            plusBtn.addEventListener('click', () => updateCounter(valueEl, subtextEl, +1));
            minusBtn.addEventListener('click', () => updateCounter(valueEl, subtextEl, -1));
          },
        },
      })
      .then(res => {
        if (!res?.isConfirmed) return;

        if (counter === initialQty) {
          this._alerts.showInfo({
            title: COUNTER_MSG.changes.noChanges.title,
            html: COUNTER_MSG.changes.noChanges.message(slot.label, flag),
            icon: 'warning',
            allowClose: false,
          });
          return;
        }

        this._albumStore.setSticker(collectionId, slot.pos, counter);
        const diff = counter - initialQty;
        const match = TOAST_CASES.find(c => c.condition(diff, counter, initialQty));
        if (!match) return;

        this._alerts.showToast({
          icon: match.type,
          title: COUNTER_MSG.toast.qtyChanged(match.emoji, flag, slot.label, match.message(diff, counter)),
        });
      });
  }

  onCopyDuplicates(): void {
    const duplicates = this._albumClipboard.generateDuplicatesString();
    !duplicates
      ? this._alerts.showInfo({ title: COPY_MSG.repeated.title, icon: 'warning', html: COPY_MSG.repeated.empty })
      : this._alerts.showAlert({
          title: COPY_MSG.repeated.copied,
          html: COPY_MSG.preTag(duplicates),
          confirmText: 'Cerrar',
          opts: {
            showCancelButton: false,
            width: 'auto',
          },
        });
  }

  trackByGroupId(_: number, group: IGroupView): GroupId {
    return group.id;
  }
}
