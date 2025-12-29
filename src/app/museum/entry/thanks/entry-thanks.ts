import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-entry-thanks',
    standalone: true,
    imports: [TranslateModule, FontAwesomeModule],
    templateUrl: './entry-thanks.html',
    styleUrls: ['./entry-thanks.css'],
})
export class EntryThanks {}
