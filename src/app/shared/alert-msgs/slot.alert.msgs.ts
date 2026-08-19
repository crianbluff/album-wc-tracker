import { ISlotMsgs } from '@interfaces/alerts.msgs.interface';

export const SLOT_MSG: ISlotMsgs = {
  toast: {
    added: (label: string, flag: string): string =>
      `⭐ <i class="${flag}"></i> Sticker (${label}) — ¡Agregado al álbum!`,
    repeated: (label: string, flag: string): string =>
      `📌 <i class="${flag}"></i> Sticker #${label} — Repetido agregado`,
    removed: (label: string, flag: string): string =>
      `💔 <i class="${flag}"></i> Sticker #${label} — ¡Eliminado del álbum!`,
    repeatedRemoved: (label: string, flag: string): string =>
      `🗑️ <i class="${flag}"></i> Sticker #${label} — Repetido eliminado`,
  },

  removeError: {
    title: (label: string, flag: string): string =>
      `Aún no ha agregado el sticker <i class="${flag}"></i> #${label}`,
    body: 'Debe agregar por lo menos uno para poder eliminarlo',
  },
};
