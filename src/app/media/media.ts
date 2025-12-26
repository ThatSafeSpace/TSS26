import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-media',
    standalone: true,
    imports: [],
    templateUrl: './media.html',
    styleUrls: ['./media.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Media {}
