// entry-resolver.ts
import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { Statement } from '../../models';
import { ApiService } from '../../api.service';

export const entryResolver: ResolveFn<Statement> = (route: ActivatedRouteSnapshot) => {
    const api = inject(ApiService);
    const id = Number(route.paramMap.get('id'));
    return api.getSpecificEntry(id);
};
