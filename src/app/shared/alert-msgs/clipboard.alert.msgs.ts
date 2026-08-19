import { ICopyMsgs } from '@interfaces/alerts.msgs.interface';

export const COPY_MSG: ICopyMsgs = {
  summary: {
    title: '😐 Sin stickers',
    empty: `No tienes ningún sticker aún. Debes <b class="info">agregar</b> por lo menos uno para copiar tu <b class="info">resumen</b>`,
    copied: `📋 Mi <b class="info">resumen</b> ha sido copiado al portapapeles!`,
  },

  repeated: {
    title: '😐 Sin repetidos',
    empty: `No tienes stickers <b class="danger">repetidos</b>. Debes tener por lo menos un sticker <b class="info">repetido</b> para copiar tus <b class="info">repetidos</b>`,
    copied: `📋 Mis stickers <b class="info">repetidos</b> han sido copiados!`,
  },

  missing: {
    title: '🎉 ¡Álbum Completo!',
    empty: `No tienes stickers <b class="info">faltantes</b>`,
    copied: `📋 Mis stickers <b class="info">faltantes</b> han sido copiados!`,
  },

  repeatedAndMissing: {
    title: '🎉 ¡Album Completo y sin repetidos!',
    empty:
      'No tienes stickers repetidos ni faltantes. Debes tener por lo menos un sticker <b class="info">repetido</b> o <b class="info">faltante</b> para poder copiarlos',
    copied: '📋 Mis stickers repetidos y faltantes han sido copiados!',
  },

  special: {
    title: '🎉 ¡Especiales perfectos! ⭐',
    empty: `No tienes stickers <b class="warning">especiales</b> repetidos ni faltantes. Debes tener al menos un sticker especial <b class="info">repetido</b> o <b class="info">faltante</b> para poder copiarlos`,
    copied: `📋⭐ Mis stickers <b class="warning">especiales</b> han sido copiados!`,
  },

  preTag: (txt: string): string => `<pre class="pre">${txt}</pre>`,
};
