import { Component, OnInit, OnDestroy } from '@angular/core';

// Services
import { AlbumStoreService } from '@album-s/index';
import { AlertsService } from '@sh-services/alerts.service';

// Libraries
import * as QRCode from 'qrcode';
import jsQR from 'jsqr';

interface QRPayload {
  r: Record<number, number[]>;
  m: Record<number, number[]>;
}

interface ITradePayload {
  give: Record<number, number[]>;
  receive: Record<number, number[]>;
}

interface ITradeItem {
  collectionId: string;
  pos: number;
  label: string;
  flag: string;
  checked: boolean;
}

@Component({
  selector: 'qr',
  templateUrl: './qr.component.html',
  styleUrls: ['./qr.component.css'],
})
export class QRComponent implements OnInit, OnDestroy {
  qrDataUrl = '';
  tradeQrUrl = '';
  scanning = false;
  showTrade = false;

  canGiveItems: ITradeItem[] = [];
  canReceiveItems: ITradeItem[] = [];
  private stream: MediaStream | null = null;

  constructor(
    private _albumStore: AlbumStoreService,
    private _alerts: AlertsService
  ) {}

  ngOnInit(): void {
    this.generateQR();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  // =====================================================
  // GENERAR QR PROPIO
  // =====================================================
  async generateQR(): Promise<void> {
    const data = this._albumStore.getQRData();
    try {
      this.qrDataUrl = await QRCode.toDataURL(data, {
        width: 300,
        margin: 2,
        color: { dark: '#ffffff', light: '#000000' },
      });
    } catch (err) {
      this._alerts.showInfo({ icon: 'warning', title: 'Error generando QR' });
    }
  }

  // =====================================================
  // ESCANEAR — CÁMARA
  // =====================================================
  async startCamera(): Promise<void> {
    this.scanning = true;
    this.showTrade = false;
    this.tradeQrUrl = '';

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const video = document.getElementById('qr-video') as HTMLVideoElement;
      video.srcObject = this.stream;
      video.oncanplay = () => this.scanFrame(video);
      video.play();
    } catch (err: any) {
      this.scanning = false;
      const msg: Record<string, string> = {
        NotAllowedError: 'Permiso de cámara denegado',
        NotFoundError: 'No se encontró cámara',
        NotReadableError: 'La cámara está siendo usada por otra app',
        OverconstrainedError: 'La cámara trasera no está disponible',
      };
      this._alerts.showInfo({
        icon: 'warning',
        title: 'No se pudo acceder a la cámara',
        html: msg[err.name] ?? err.message,
      });
    }
  }

  private scanFrame(video: HTMLVideoElement): void {
    if (!this.scanning) return;
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      requestAnimationFrame(() => this.scanFrame(video));
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')!.drawImage(video, 0, 0);

    const imageData = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
      this.onScanResult(code.data);
      return;
    }

    requestAnimationFrame(() => this.scanFrame(video));
  }

  stopCamera(): void {
    this.scanning = false;
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
  }

  // =====================================================
  // ESCANEAR — IMAGEN
  // =====================================================
  onFileChange(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext('2d')!.drawImage(img, 0, 0);

      const imageData = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);

      code
        ? this.onScanResult(code.data)
        : this._alerts.showInfo({ icon: 'warning', title: 'No se detectó ningún QR' });
    };
    img.src = URL.createObjectURL(file);
  }

  // =====================================================
  // PROCESAR RESULTADO
  // =====================================================
  private onScanResult(raw: string): void {
    this.stopCamera();

    try {
      const decoded = this._albumStore.decodeQRData(raw);

      // es QR de intercambio
      if ((decoded as any).t) {
        this.applyTradeFromQR((decoded as any).t as ITradePayload);
        return;
      }

      // es QR de álbum — muestra checkboxes
      this.buildTradeItems(decoded as QRPayload);
      this.showTrade = true;
    } catch {
      this._alerts.showInfo({ icon: 'warning', title: 'QR inválido' });
    }
  }

  // =====================================================
  // CONSTRUIR CHECKBOXES
  // =====================================================
  private buildTradeItems(other: QRPayload): void {
    const myAlbum = this._albumStore.album;
    this.canGiveItems = [];
    this.canReceiveItems = [];

    myAlbum.forEach((collection, collectionId) => {
      const idx = this._albumStore.COLLECTION_INDEX.indexOf(collectionId as string);
      if (idx === -1) return;

      const flag = this.getFlagClass(collectionId as string);

      // lo que yo le puedo dar — mis repetidos que a él le faltan
      const myRepeated = collection.slots.filter(s => s.qty > 1).map(s => s.pos);
      const otherMissing = other.m[idx] ?? [];
      myRepeated
        .filter(pos => otherMissing.includes(pos))
        .forEach(pos => {
          const slot = collection.slots.find(s => s.pos === pos);
          this.canGiveItems.push({
            collectionId: collectionId as string,
            pos,
            label: slot?.label ?? String(pos),
            flag,
            checked: false,
          });
        });

      // lo que él me puede dar — sus repetidos que a mí me faltan
      const otherRepeated = other.r[idx] ?? [];
      const myMissing = collection.slots.filter(s => s.qty === 0).map(s => s.pos);
      otherRepeated
        .filter(pos => myMissing.includes(pos))
        .forEach(pos => {
          const slot = collection.slots.find(s => s.pos === pos);
          this.canReceiveItems.push({
            collectionId: collectionId as string,
            pos,
            label: slot?.label ?? String(pos),
            flag,
            checked: false,
          });
        });
    });
  }

  private getFlagClass(collectionId: string): string {
    const map: Record<string, string> = {
      MEX: 'mx',
      RSA: 'za',
      KOR: 'kr',
      CZE: 'cz',
      CAN: 'ca',
      BIH: 'ba',
      QAT: 'qa',
      SUI: 'ch',
      BRA: 'br',
      MAR: 'ma',
      HAI: 'ht',
      SCO: 'gb-sct',
      USA: 'us',
      PAR: 'py',
      AUS: 'au',
      TUR: 'tr',
      GER: 'de',
      CUW: 'cw',
      CIV: 'ci',
      ECU: 'ec',
      NED: 'nl',
      JPN: 'jp',
      SWE: 'se',
      TUN: 'tn',
      BEL: 'be',
      EGY: 'eg',
      IRN: 'ir',
      NZL: 'nz',
      ESP: 'es',
      CPV: 'cv',
      KSA: 'sa',
      URU: 'uy',
      FRA: 'fr',
      SEN: 'sn',
      IRQ: 'iq',
      NOR: 'no',
      ARG: 'ar',
      ALG: 'dz',
      AUT: 'at',
      JOR: 'jo',
      POR: 'pt',
      COD: 'cd',
      UZB: 'uz',
      COL: 'co',
      ENG: 'gb-eng',
      CRO: 'hr',
      GHA: 'gh',
      PAN: 'pa',
      FWC: 'eu',
      COCA_COLA: 'cefta',
    };
    return `fi fi-${map[collectionId] ?? ''}`;
  }

  // =====================================================
  // FINALIZAR INTERCAMBIO
  // =====================================================
  async finalizeTrade(): Promise<void> {
    const give: Record<number, number[]> = {};
    const receive: Record<number, number[]> = {};

    // construye payload con los marcados
    this.canGiveItems
      .filter(i => i.checked)
      .forEach(item => {
        const idx = this._albumStore.COLLECTION_INDEX.indexOf(item.collectionId);
        if (idx === -1) return;
        give[idx] = [...(give[idx] ?? []), item.pos];
      });

    this.canReceiveItems
      .filter(i => i.checked)
      .forEach(item => {
        const idx = this._albumStore.COLLECTION_INDEX.indexOf(item.collectionId);
        if (idx === -1) return;
        receive[idx] = [...(receive[idx] ?? []), item.pos];
      });

    // aplica cambios en mi álbum
    this._albumStore.applyTrade({ give, receive });

    // genera QR para el otro — invertido
    const tradeData = this._albumStore.getTradeQRData({ give: receive, receive: give });

    try {
      this.tradeQrUrl = await QRCode.toDataURL(tradeData, {
        width: 300,
        margin: 2,
        color: { dark: '#ffffff', light: '#000000' },
      });
      this.showTrade = false;
      this._alerts.showInfo({
        icon: 'success',
        title: '✅ Intercambio aplicado',
        html: 'Muéstrale el nuevo QR al otro usuario para actualizar su álbum',
      });
    } catch {
      this._alerts.showInfo({ icon: 'warning', title: 'Error generando QR de intercambio' });
    }
  }

  // =====================================================
  // APLICAR INTERCAMBIO DESDE QR
  // =====================================================
  private applyTradeFromQR(payload: ITradePayload): void {
    this._albumStore.applyTrade(payload);
    this.generateQR(); // regenera su propio QR
    this._alerts.showInfo({
      icon: 'success',
      title: '🎉 ¡Álbum actualizado!',
      html: 'El intercambio se aplicó correctamente en tu álbum',
    });
  }

  get hasChecked(): boolean {
    return this.canGiveItems.some(i => i.checked) || this.canReceiveItems.some(i => i.checked);
  }
}
