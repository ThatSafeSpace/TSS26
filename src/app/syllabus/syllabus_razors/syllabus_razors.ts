import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-syllabus-razors',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './syllabus_razors.html',
    styleUrls: ['./syllabus_razors.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SyllabusRazors {}
