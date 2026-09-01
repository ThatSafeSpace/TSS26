import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Entry, NewEntry, Statement } from './models';

@Injectable({
    providedIn: 'root',
})
export class ApiService {
    private readonly API = 'https://thatsafespace.net/backend/api';

    constructor(private http: HttpClient) {}

    // Entries
    getAllEntries(): Observable<Statement[]> {
        return this.http.get<Statement[]>(`${this.API}/getAllEntries.php`);
    }

    getVotesOnID(id: number): Observable<Statement> {
        return this.http.post<Statement>(`${this.API}/getVotesOnID.php`, id, {
            responseType: 'json' as const,
        });
    }

    getSpecificEntry(id: number): Observable<Statement> {
        return this.http.post<Statement>(`${this.API}/specificPhrase.php`, id, {
            responseType: 'json' as const,
        });
    }

    postNewEntry(entry: NewEntry): Observable<any> {
        return this.http.post(`${this.API}/postNewEntry.php`, entry, {
            responseType: 'json' as const,
        });
    }

    putVoteOnID(payload: any): Observable<any> {
        return this.http.put(`${this.API}/putVoteOnID.php`, payload, {
            responseType: 'json' as const,
        });
    }

    sendNewEntryNotificationMail(entry: NewEntry): Observable<any> {
        return this.http.post(`${this.API}/sendNewEntryNotificationMail.php`, entry, {
            responseType: 'json' as const,
        });
    }

    // Mediathek
    getAllVideos(): Observable<any> {
        return this.http.get(`${this.API}/getAllVideos.php`);
    }

    getAllImages(): Observable<any> {
        return this.http.get(`${this.API}/getAllImages.php`);
    }

    // Library
    getLibrary(): Observable<any> {
        return this.http.get(`${this.API}/getLibrary.php`);
    }

    // Supporters
    getPatrons(): Observable<any> {
        return this.http.get(`${this.API}/getPatrons.php`);
    }

    getDonors(): Observable<any> {
        return this.http.get(`${this.API}/getDonors.php`);
    }
}
