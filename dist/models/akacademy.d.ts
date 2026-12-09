export interface AKAccredationViewModel {
    id: number;
    contactId: number;
    firstName: string | null;
    lastName: string | null;
    email: string;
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
