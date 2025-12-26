import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-museum',
    standalone: true,
    imports: [],
    templateUrl: './museum.html',
    styleUrls: ['./museum.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Museum {}
