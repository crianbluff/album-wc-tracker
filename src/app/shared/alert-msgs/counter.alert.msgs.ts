import { ICounterMsgs } from '@interfaces/alerts.msgs.interface';

export const COUNTER_MSG: ICounterMsgs = {
  status: {
    noSticker: `🚫 No tienes ninguno`,
    albumCompleted: `⭐ Álbum completo ✓`,
    repeated: (qty: number): string => `📌 ${qty} repetido${qty > 1 ? 's' : ''}`,
  },

  changes: {
    added: (qty: number): string => `${qty} repetido${qty > 1 ? 's' : ''} agregado${qty > 1 ? 's' : ''}`,
    removed: (qty: number): string =>
      `${Math.abs(qty)} repetido${Math.abs(qty) > 1 ? 's' : ''} eliminado${Math.abs(qty) > 1 ? 's' : ''}`,
    noChanges: {
      title: '😐 Sin cambios',
      message: (label: string, flag: string): string =>
        `No se realizaron cambios en <i class="${flag}"></i> #${label}`,
    },
  },

  modal: {
    title: (flag: string, label: string): string =>
      `<i class="${flag}"></i> Sticker #${label} — ¿Cuántos stickers tienes?`,
    html: (counter: number, subTxt: string): string =>
      `
      <div class="counter-modal">
        <button id="minus-counter">−</button>
        <span id="value-counter">${counter}</span>
        <button id="plus-counter">+</button>
        <span>Total</span>
      </div>
      <p id="subtext-counter">${subTxt}</p>
    `,
  },

  toast: {
    qtyChanged: (emoji: string, flag: string, label: string, msg: string): string =>
      `${emoji} <i class="${flag}"></i> Sticker #${label} — ${msg}`,
  },
};
