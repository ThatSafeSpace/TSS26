import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-syllabus-biases',
    standalone: true,
    imports: [RouterLink, TranslateModule],
    templateUrl: './syllabus_biases.html',
    styleUrls: ['./syllabus_biases.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SyllabusBiases {}
