import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
    selector: 'app-syllabus',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './syllabus.html',
    styleUrls: ['./syllabus.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Syllabus {
    faExternalLinkAlt = faExternalLinkAlt;
}
