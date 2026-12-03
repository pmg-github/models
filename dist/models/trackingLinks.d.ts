export interface TrackingLink<TDate = string> {
    id: number;
    token: string;
    reference: string;
    destinationUrl: string;
    startDate: TDate | null;
    endDate: TDate | null;
    createdAt: TDate;
}
export interface TrackingLinkViewModel extends TrackingLink {
    trackingPath: string;
    state: "scheduled" | "active" | "expired";
}
export interface TrackingLinkReport {
    link: TrackingLinkViewModel;
    summary: {
        total: number;
        suspectedBots: number;
        otherClicks: number;
    };
    clicks: {
        id: number;
        contactId: number | null;
        createdAt: string;
        isBot: boolean;
        botScore: number;
        botReasons: string[];
        userAgent: string;
        method: string;
    }[];
}
export interface TrackingLinkListViewModel extends TrackingLinkViewModel {
    summary: TrackingLinkReport["summary"];
}
export declare class TrackingLinkCreateRequest {
    reference: string;
    destinationUrl: string;
    startDate: string | null;
    endDate: string | null;
}
