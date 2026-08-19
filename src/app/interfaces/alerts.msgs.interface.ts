export interface ICopyMsgs {
  summary: {
    title: string;
    empty: string;
    copied: string;
  };

  repeated: {
    title: string;
    empty: string;
    copied: string;
  };

  missing: {
    title: string;
    empty: string;
    copied: string;
  };

  repeatedAndMissing: {
    title: string;
    empty: string;
    copied: string;
  };

  special: {
    title: string;
    empty: string;
    copied: string;
  };

  preTag(txt: string): string;
}

export interface ICounterMsgs {
  status: {
    noSticker: string;
    albumCompleted: string;
    repeated(qty: number): string;
  };

  changes: {
    added(qty: number): string;
    removed(qty: number): string;

    noChanges: {
      title: string;
      message(label: string, flag: string): string;
    };
  };

  modal: {
    title(flag: string, label: string): string;
    html(counter: number, subTxt: string): string;
  };

  toast: {
    qtyChanged(emoji: string, flag: string, label: string, msg: string): string;
  };
}

export interface ISlotMsgs {
  toast: {
    added(label: string, flag: string): string;
    repeated(label: string, flag: string): string;
    removed(label: string, flag: string): string;
    repeatedRemoved(label: string, flag: string): string;
  };

  removeError: {
    title(label: string, flag: string): string;
    body: string;
  };
}
