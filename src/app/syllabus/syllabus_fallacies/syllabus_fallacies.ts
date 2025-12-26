import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-syllabus-fallacies',
    standalone: true,
    imports: [RouterLink, TranslateModule],
    templateUrl: './syllabus_fallacies.html',
    styleUrls: ['./syllabus_fallacies.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SyllabusFallacies {}
