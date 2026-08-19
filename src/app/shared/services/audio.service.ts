import { Injectable } from '@angular/core';

// Interfaces
import { SoundKey } from '@interfaces/sounds.interface';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private sounds = {
    logoOrTeam: new Audio('/assets/sounds/yey.m4a'),
    sticker: new Audio('/assets/sounds/actions/stickers/add/country/country.m4a'),
    fwc: new Audio('/assets/sounds/actions/stickers/add/fwc/fwc.mp3'),
    coca: new Audio('/assets/sounds/actions/stickers/add/coca_cola/coca.mp3'),
    repeated: new Audio('/assets/sounds/actions/stickers/add/repeated/repeated.mp3'),
    remove: new Audio('/assets/sounds/remove.m4a'),
    countryComplete: new Audio('/assets/sounds/actions/completed-country/completed-country.m4a'),
    groupComplete: new Audio('/assets/sounds/actions/completed-group/completed-group.m4a'),
    albumComplete: new Audio('/assets/sounds/actions/archievement/clap.m4a'),
    fwcComplete: new Audio('/assets/sounds/actions/completed-fwc/completed-fwc.mp3'),
    cocaComplete: new Audio('/assets/sounds/actions/completed-coca/completed-coca.m4a'),
  };

  play(type: SoundKey) {
    const sound = this.sounds[type];
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
}
