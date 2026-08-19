import { Directive, EventEmitter, HostListener, Input, Output, OnDestroy } from '@angular/core';

@Directive({
  selector: '[longPress]',
})
export class LongPressDirective implements OnDestroy {
  @Input('longPress') activationDelay: number = 1000;
  @Output() longPressAdd = new EventEmitter<void>();
  @Output() longPressRemove = new EventEmitter<void>();
  @Output() contextMenuRemove = new EventEmitter<void>();

  private holdTimeout!: ReturnType<typeof setTimeout>;
  private holdInterval!: ReturnType<typeof setInterval>;
  private pressing = false;
  private isMobile = false;
  private touchActive = false;

  constructor() {
    this.isMobile =
      /Android|iPhone|iPad|iPod|Touch/i.test(navigator.userAgent) ||
      navigator.maxTouchPoints > 1 ||
      'ontouchstart' in window;
  }

  // =====================================================
  // MOUSE — desktop
  // =====================================================
  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    if (this.isMobile || this.touchActive) return; // ← bloquea si viene de touch
    this.pressing = false;

    if (event.button === 0) {
      this.holdTimeout = setTimeout(() => {
        this.pressing = true;
        this.longPressAdd.emit();
        this.holdInterval = setInterval(() => {
          this.longPressAdd.emit();
        }, 250);
      }, this.activationDelay);
    }

    if (event.button === 2) {
      this.holdTimeout = setTimeout(() => {
        this.pressing = true;
        this.longPressRemove.emit();
        this.holdInterval = setInterval(() => {
          this.longPressRemove.emit();
        }, 250);
      }, this.activationDelay);
    }
  }

  @HostListener('mouseup')
  @HostListener('mouseleave')
  onMouseUp() {
    this.clear();
  }

  // =====================================================
  // TOUCH — móvil / tablet
  // =====================================================
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    this.touchActive = true;
    if (!this.isMobile) return;
    this.pressing = false;

    this.holdTimeout = setTimeout(() => {
      this.pressing = true;
      this.contextMenuRemove.emit(); // ← mismo output que click derecho rápido
    }, this.activationDelay);
  }

  @HostListener('touchend')
  onTouchEnd() {
    this.clear();
    // resetea después de un tick para que mousedown lo vea
    setTimeout(() => (this.touchActive = false), 300);
  }

  // =====================================================
  // CLICK — evita disparo después del long press
  // =====================================================
  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    if (this.pressing) {
      event.stopPropagation();
      event.preventDefault();
      this.pressing = false;
    }
  }

  // =====================================================
  // CONTEXT MENU — separa click derecho rápido de long press
  // =====================================================
  @HostListener('contextmenu', ['$event'])
  onContextMenu(event: MouseEvent) {
    event.preventDefault();
    // solo emite si NO fue long press
    !this.pressing && this.contextMenuRemove.emit();
    this.pressing = false;
  }

  // =====================================================
  // CLEANUP
  // =====================================================
  private clear() {
    clearTimeout(this.holdTimeout);
    clearInterval(this.holdInterval);
  }

  ngOnDestroy() {
    this.clear();
  }
}
