import { Component, signal, computed, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAt, faHashtag, faPen } from '@fortawesome/free-solid-svg-icons';
import { ApiService } from '../../../api.service';
import { AppStateStore } from '../../../app-state.store';

@Component({
    selector: 'app-add-entry',
    standalone: true,
    imports: [ReactiveFormsModule, TranslateModule, FontAwesomeModule],
    templateUrl: './entry-add.html',
    styleUrls: ['./entry-add.css'],
})
export class MuseumEntryAdd {
    // Icons
    faAt = faAt;
    faHashtag = faHashtag;
    faPen = faPen;

    private api = inject(ApiService);
    private globals = inject(AppStateStore);

    // UI state (signals)
    showRules = signal(false);
    showThanks = signal(false);

    // The form (Signal-based Reactive Form)
    form = new FormGroup({
        email: new FormControl('', [Validators.email]),
        tags: new FormControl(''),
        text: new FormControl('', [Validators.required]),
        language: new FormControl('', [Validators.required]),
    });

    // Derived state (optional)
    formValid = computed(() => this.form.valid);

    // constructor() {
    //     // Angular 9 equivalent: menuService.object.addEntry = true
    //     this.menu.object.addEntry = true;
    // }

    toggleRules() {
        this.showRules.update((v) => !v);
    }

    register() {
        if (this.form.invalid) return;

        const entry = this.form.getRawValue();

        // API calls
        this.api.postNewEntry(entry).subscribe();
        this.api.sendNewEntryNotificationMail(entry).subscribe();

        // Reset form
        this.form.reset();

        // Cooldown timer
        this.globals.activateCooldownTimer.set(true);

        // UI transitions
        this.showThanks.set(true);
    }
}
