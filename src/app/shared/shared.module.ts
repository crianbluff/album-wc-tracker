import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Directives
import { LongPressDirective } from '@sh-directives/long-press.directive';
import { CopyClipboardDirective } from '@sh-directives/copy-clipboard.directive';

// Pipes
import { FlagmojiPipe } from '@sh-pipes/flag-three-letters-code.pipe';

const PIPES = [FlagmojiPipe];
const DIRECTIVES = [LongPressDirective, CopyClipboardDirective];

@NgModule({
  declarations: [...PIPES, ...DIRECTIVES],
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, ...PIPES, ...DIRECTIVES],
})
export class SharedModule {}
