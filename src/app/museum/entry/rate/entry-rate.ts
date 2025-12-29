import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-entry-rate',
    standalone: true,
    imports: [TranslateModule, FontAwesomeModule],
    templateUrl: './entry-rate.html',
    styleUrls: ['./entry-rate.css'],
})
export class EntryRate {}
