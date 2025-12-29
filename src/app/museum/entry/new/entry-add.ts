import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-entry-add',
    standalone: true,
    imports: [TranslateModule, FontAwesomeModule],
    templateUrl: './entry-add.html',
    styleUrls: ['./entry-add.css'],
})
export class EntryAdd {}
