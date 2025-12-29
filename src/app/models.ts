export interface Entry {
    id: number;
    tags: string;
    phrase: string;
    language: string;
    agreeTotal: number;
    date: string;
    hasBeenRated: boolean;
}

export interface Statement {
    agreeN: number;
    agreeY: number;
    approved: number;
    date: string;
    death: number;
    fine: number;
    harm: number;
    id: number;
    jail: number;
    language: string;
    offendedN: number;
    offendedY: number;
    phrase: string;
    punishN: number;
    punishY: number;
    agreeTotal: number;
    tags: string;
    hasBeenRated: boolean;
}
