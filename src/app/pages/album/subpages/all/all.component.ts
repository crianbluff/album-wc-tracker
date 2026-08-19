import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { map, scan } from 'rxjs/operators';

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
import { ISoundConfig, ISoundRules } from '@interfaces/sounds.interface';
import { CollectionKey, GroupId, ISlot, ToastCase } from '@models/album.models';

// Pipes
import { FlagmojiPipe } from '@sh-pipes/flag-three-letters-code.pipe';

// Alert Messages
import { COPY_MSG, COUNTER_MSG, SLOT_MSG } from '@sh/alert-msgs';

@Component({
  selector: 'all',
  templateUrl: './all.component.html',
  styleUrls: ['../../album.component.css', './all.component.css'],
})
export class AllComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  readonly totalProgress$ = this._albumStore.album$.pipe(map(() => this._albumProgress.getTotalProgress()));

  readonly groupViews$ = this._albumStore.album$.pipe(
    scan((prevViews: IGroupView[], _) => {
      const newViews = this._albumView.getGroupViews();

      if (!prevViews.length) return newViews;

      newViews.forEach((newGroup, i) => {
        const prev = prevViews[i];
        if (!prev) return;

        prev.progress = newGroup.progress;
        prev.slots = newGroup.slots;

        newGroup.countries?.forEach((newCountry, j) => {
          const prevCountry = prev.countries?.[j];
          if (!prevCountry) return;
          prevCountry.progress = newCountry.progress;
          prevCountry.slots = newCountry.slots;
        });
      });

      return prevViews;
    }, [])
  );

  // getters — solo generan el string, sin alertas
  get missingAndDuplicatesString(): string {
    return this._albumClipboard.generateMissingAndDuplicatesString();
  }
  get ownedString(): string {
    return this._albumClipboard.generateOwnedString();
  }
  get specialMissingAndDuplicatesString(): string {
    return this._albumClipboard.generateSpecialMissingAndDuplicatesString();
  }

  // has
  get hasDuplicates(): boolean {
    return this._albumStats.getAllDuplicates().totalRepeated > 0;
  }
  get hasMissing(): boolean {
    return this._albumStats.getAllMissing().totalMissing > 0;
  }
  get hasSpecialMissing(): boolean {
    return !!this._albumClipboard.generateSpecialMissingString();
  }
  get hasSpecialDuplicates(): boolean {
    return !!this._albumClipboard.generateSpecialDuplicatesString();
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
    let GROUPS: CollectionKey[][] = [
      // ['CAN', 'BIH', 'QAT'],
      // ['BRA', 'MAR'],
      ['USA'],
      // ['ARG', 'AUT', 'ALG', 'JOR'],
      // ['COL'],
    ];

    let GROUPS2: CollectionKey[][] = [
      // ['MEX', 'RSA', 'KOR', 'CZE'],
      ['CAN', 'BIH', 'QAT', 'SUI'],
      ['BRA', 'MAR', 'HAI', 'SCO'],
      ['USA', 'PAR', 'AUS', 'TUR'],
      ['GER', 'CUW', 'CIV', 'ECU'],
      ['NED', 'JPN', 'SWE', 'TUN'],
      ['BEL', 'EGY', 'IRN', 'NZL'],
      ['ESP', 'CPV', 'KSA', 'URU'],
      ['FRA', 'SEN', 'IRQ', 'NOR'],
      ['ARG', 'ALG', 'AUT', 'JOR'],
      ['POR', 'UZB', 'COD', 'COL'],
      ['ENG', 'CRO', 'GHA', 'PAN'],
    ];

    // GROUPS2.forEach(group =>
    //   group.forEach(country => Array.from({ length: 20 }, (_, i) => this._albumStore.addSticker(country, i + 1)))
    // );
    // GROUPS.forEach(group =>
    //   group.forEach(country => Array.from({ length: 20 }, (_, i) => this._albumStore.addSticker(country, i + 1)))
    // );
    // GROUPS2.forEach(group =>
    //   group.forEach(country => Array.from({ length: 20 }, (_, i) => this._albumStore.addSticker(country, i + 1)))
    // );
    // Array.from({ length: 14 }, (_, i) => this._albumStore.addSticker('COCA_COLA', i + 1));
    // Array.from({ length: 20 }, (_, i) => this._albumStore.addSticker('FWC', i + 1));
    // Array.from({ length: 1 }, (_, i) => this._albumStore.addSticker('COCA_COLA', i + 1));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private wasCountryJustCompleted(collectionId: CollectionKey): boolean {
    const progress = this._albumProgress.getProgressById(collectionId);
    return progress.filled === progress.total - 1; // falta 1 → al agregar se completa
  }

  private wasGroupJustCompleted(collectionId: CollectionKey): boolean {
    const collection = this._albumStore.getCollection(collectionId);
    if (collection.kind !== 'country') return false;
    const groupProgress = this._albumProgress.getGroupProgress(collection.groupId as GroupId);
    return groupProgress.filled === groupProgress.total - 1;
  }

  private playAddSound({ kind, slot, countryCompleted, groupCompleted, specialCompleted }: ISoundConfig): void {
    const total = this._albumProgress.getTotalProgress();
    if (total.filled === total.total) {
      this._audio.play('albumComplete');
      return;
    }

    const SOUND_RULES: ISoundRules[] = [
      { condition: specialCompleted && kind === 'fwc', sound: 'fwcComplete' },
      { condition: specialCompleted && kind === 'coca_cola', sound: 'cocaComplete' },
      { condition: groupCompleted, sound: 'groupComplete' },
      { condition: countryCompleted, sound: 'countryComplete' },
      { condition: slot.type === 'logo' || slot.type === 'team' || slot.type === 'legend', sound: 'logoOrTeam' },
      { condition: kind === 'fwc', sound: 'fwc' },
      { condition: kind === 'coca_cola', sound: 'coca' },
      { condition: true, sound: 'sticker' },
    ];

    const match = SOUND_RULES.find(r => r.condition);
    if (match) this._audio.play(match.sound);
  }

  onCopyOwned(): void {
    const owned = this._albumClipboard.generateOwnedString();
    !owned
      ? this._alerts.showInfo({ title: COPY_MSG.summary.title, icon: 'warning', html: COPY_MSG.summary.empty })
      : this._alerts.showAlert({
          title: COPY_MSG.summary.copied,
          html: COPY_MSG.preTag(owned),
          confirmText: 'Cerrar',
          opts: {
            showCancelButton: false,
            width: 'auto',
          },
        });
  }

  onCopyMissingAndDuplicates(): void {
    const missingAndDuplicates = this._albumClipboard.generateMissingAndDuplicatesString();
    const hasData = this.hasMissing || this.hasDuplicates;

    if (!hasData) {
      this._alerts.showInfo({
        icon: 'success',
        title: COPY_MSG.repeatedAndMissing.title,
        html: COPY_MSG.repeatedAndMissing.empty,
      });
      return;
    }

    this._alerts.showAlert({
      title: COPY_MSG.repeatedAndMissing.copied,
      html: COPY_MSG.preTag(missingAndDuplicates),
      confirmText: 'Cerrar',
      opts: {
        showCancelButton: false,
        width: 'auto',
      },
    });
  }

  onCopySpecialMissingAndDuplicates(): void {
    const specialMissingAndDuplicates = this._albumClipboard.generateSpecialMissingAndDuplicatesString();
    const hasSpecialData = this.hasSpecialDuplicates || this.hasSpecialMissing;

    if (!hasSpecialData) {
      this._alerts.showInfo({ title: COPY_MSG.special.title, icon: 'success', html: COPY_MSG.special.empty });
      return;
    }

    this._alerts.showAlert({
      title: COPY_MSG.special.copied,
      html: COPY_MSG.preTag(specialMissingAndDuplicates),
      confirmText: 'Cerrar',
      opts: {
        showCancelButton: false,
        width: 'auto',
      },
    });
  }

  // SLOT INTERACTIONS
  onAddSticker(evt: IStickerEvent): void {
    const { collectionId, slot } = evt;

    const flag = this._flagmoji.transform(collectionId);
    const isFirst = slot.qty === 0;

    const collection = this._albumStore.getCollection(collectionId);
    const kind = collection.kind;

    const countryCompleted = isFirst && this.wasCountryJustCompleted(collectionId);
    const groupCompleted = isFirst && this.wasGroupJustCompleted(collectionId);
    const specialCompleted = isFirst && kind !== 'country' && countryCompleted;

    this._albumStore.addSticker(collectionId, slot.pos);
    isFirst
      ? this.playAddSound({ kind, slot, countryCompleted, groupCompleted, specialCompleted } as ISoundConfig)
      : this._audio.play('repeated');
    this._alerts.showToast({
      icon: 'success',
      title: isFirst ? SLOT_MSG.toast.added(slot.label, flag) : SLOT_MSG.toast.repeated(slot.label, flag),
    });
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

  trackByGroupId(_: number, group: IGroupView): GroupId {
    return group.id;
  }
}
