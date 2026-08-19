import { Directive, ElementRef, HostListener, Input, OnInit, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[copyClipboard]',
})
export class CopyClipboardDirective implements OnInit, OnDestroy {
  @Input('txt') txt?: string;
  @Input('showBtn') showBtn: boolean = true;

  private btn!: HTMLButtonElement;
  private icon!: HTMLSpanElement;
  private tooltip!: HTMLSpanElement;
  private timeouts: ReturnType<typeof setTimeout>[] = [];

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {}

  ngOnInit(): void {
    if (!this.showBtn) return;
    this.setupHost();
    this.createBtn();
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(t => clearTimeout(t));
    this.btn?.remove();
  }

  // cuando showBtn es false el host mismo escucha el click
  @HostListener('click')
  onHostClick(): void {
    if (this.showBtn) return; // si hay botón el botón lo maneja
    this.copyText();
  }

  // =====================================================
  // SETUP
  // =====================================================
  private setupHost(): void {
    const host = this.el.nativeElement;
    const pos = getComputedStyle(host).position;
    if (pos === 'static') {
      this.renderer.setStyle(host, 'position', 'relative');
    }
  }

  private createBtn(): void {
    this.tooltip = this.renderer.createElement('span');
    this.renderer.addClass(this.tooltip, 'clipboard-tooltip');
    this.renderer.setProperty(this.tooltip, 'textContent', '¡Copiado!');

    this.icon = this.renderer.createElement('span');
    this.renderer.addClass(this.icon, 'clipboard-icon');
    this.renderer.setProperty(this.icon, 'innerHTML', '📋');

    this.btn = this.renderer.createElement('button');
    this.renderer.addClass(this.btn, 'clipboard-btn');
    this.renderer.setAttribute(this.btn, 'title', 'Copiar al portapapeles');
    this.renderer.setAttribute(this.btn, 'type', 'button');
    this.renderer.appendChild(this.btn, this.icon);
    this.renderer.appendChild(this.btn, this.tooltip);
    this.renderer.appendChild(this.el.nativeElement, this.btn);

    this.renderer.listen(this.btn, 'click', (e: Event) => {
      e.stopPropagation();
      this.copyText();
      this.animateBtn();
    });

    this.renderer.listen(this.btn, 'touchend', (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      this.copyText();
      this.animateBtn();
    });
  }

  // =====================================================
  // COPY
  // =====================================================
  private getTextToCopy(): string {
    if (this.txt) return this.stripHtml(this.txt);

    const clone = this.el.nativeElement.cloneNode(true) as HTMLElement;
    clone.querySelector('.clipboard-btn')?.remove();
    return clone.innerText?.trim() ?? '';
  }

  private stripHtml(html: string): string {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.innerText?.trim() ?? '';
  }

  private copyText(): void {
    const text = this.getTextToCopy();
    if (!text) return;

    // navigator.clipboard solo funciona en HTTPS y contextos seguros
    navigator.clipboard && window.isSecureContext
      ? navigator.clipboard
          .writeText(text)
          .then(() => this.animateBtn())
          .catch(() => this.fallbackCopy(text))
      : this.fallbackCopy(text);
  }

  private animateBtn(): void {
    if (!this.btn) return;
    this.selectText();
    this.showSuccess();
  }

  private selectText(): void {
    const host = this.el.nativeElement;
    this.renderer.addClass(host, 'clipboard-selecting');
    const t = setTimeout(() => this.renderer.removeClass(host, 'clipboard-selecting'), 600);
    this.timeouts.push(t);
  }

  private showSuccess(): void {
    this.renderer.addClass(this.btn, 'clipboard-btn--copied');
    this.renderer.setProperty(this.icon, 'innerHTML', '✅');
    const t = setTimeout(() => {
      this.renderer.removeClass(this.btn, 'clipboard-btn--copied');
      this.renderer.setProperty(this.icon, 'innerHTML', '📋');
    }, 2000);
    this.timeouts.push(t);
  }

  private fallbackCopy(text: string): void {
    const textarea = document.createElement('textarea');
    textarea.value = text;

    // necesario para iOS — debe estar visible y en el viewport
    textarea.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      opacity: 0.01;
      font-size: 16px;
      width: 1px;
      height: 1px;
      border: none;
      outline: none;
      box-shadow: none;
      background: transparent;
    `;

    document.body.appendChild(textarea);

    // iOS requiere esto específicamente
    textarea.contentEditable = 'true';
    textarea.readOnly = false;

    const range = document.createRange();
    range.selectNodeContents(textarea);

    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    textarea.setSelectionRange(0, 999999);
    textarea.focus();

    try {
      document.execCommand('copy');
      this.animateBtn();
    } catch {
      if (this.btn) {
        this.renderer.addClass(this.btn, 'clipboard-btn--error');
        const t = setTimeout(() => this.renderer.removeClass(this.btn, 'clipboard-btn--error'), 2000);
        this.timeouts.push(t);
      }
    } finally {
      document.body.removeChild(textarea);
      window.getSelection()?.removeAllRanges();
    }
  }
}
