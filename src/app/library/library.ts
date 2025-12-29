import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AppStateStore } from '../app-state.store';
import { LibraryStore } from './library.store';
import { CommonModule } from '@angular/common';
import { BackService } from '../services/back.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-library',
    standalone: true,
    imports: [TranslateModule, CommonModule, RouterLink],
    templateUrl: './library.html',
    styleUrls: ['./library.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Library {
    library$;
    constructor(
        private state: AppStateStore,
        private libraryStore: LibraryStore,
        private back: BackService
    ) {
        this.library$ = this.state.library;
        this.libraryStore.loadLibrary();
    }
    goBack() {
        this.back.goBack();
    }
}
