export interface AKAccredationViewModel {
    id: number;
    contactId: number;
    firstName: string | null;
    lastName: string | null;
    email: string;
    hasAbo: boolean | number;
    riziv: number | null;
    language: string | null;
    activityNumber: number;
    title: string;
    date: string | Date;
}
export declare class AKAcademyAccredationRequest {
    contactId: number;
    activityNumber: number;
    title: string;
    completedAt: string;
    constructor(data: Partial<AKAcademyAccredationRequest>);
}
