import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';
import { faCheck, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { AppStateStore } from '../../../../app-state.store';
import { ScreenshotService } from '../../../../services/screenshot.service';
import { ClipboardService } from '../../../../services/clipboard.service';
@Component({
    selector: 'app-museum-entry-rate-menu',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './menu.html',
    styleUrls: ['./menu.css'],
})
export class MuseumEntryRateMenu {
    faCheck = faCheck;
    faChevronLeft = faChevronLeft;
    textCopied = false;
    screenshotTaken = false;
    constructor(
        public screenshot: ScreenshotService,
        public clipboardService: ClipboardService,
        public globals: AppStateStore
    ) {}
}
