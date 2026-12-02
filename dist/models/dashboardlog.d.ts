export declare enum DashboardLogResourceEnum {
    ARTICLE = "article",
    MAGJOB = "magjob",
    ORDER_LINE = "order_line",
    PUBLICATION = "publication"
}
export interface DashboardLogEntry {
    resourceType: DashboardLogResourceEnum;
    resourceId?: number | null;
    resourceReference?: string | null;
    parentCode?: string | null;
    contactId?: number | null;
    actionTranslationKey: string;
    actionMessage?: string | null;
    payload?: object | null;
    clientUrl?: string | null;
    serverUrl?: string | null;
}
export interface DashboardLogViewModel {
    id: number;
    resourceType: DashboardLogResourceEnum;
    parentCode: string | null;
    contactId: number | null;
    createdAt: Date | string;
    actionTranslationKey: string;
    actionMessage: string | null;
}
