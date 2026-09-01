import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { AppStateStore } from '../app-state.store';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ClipboardService {
    constructor(
        private clipboard: Clipboard,
        private globals: AppStateStore,
        @Inject(PLATFORM_ID) private platformId: Object
    ) {}

    copyCurrentEntry() {
        if (!isPlatformBrowser(this.platformId)) {
            queueMicrotask(() => this.clipboard.copy(content));
        }
        const entry = this.globals.currentEntry();
        if (!entry) return;

        let content = `Text:\n${entry.phrase}\n\nLink:\nhttps://ThatSafeSpace.net/entry/${entry.id}`;

        if (entry.tags) {
            content += `\n\nTags:\n${entry.tags}`;
        }

        this.clipboard.copy(content);
    }
}
