import { Transform } from "class-transformer";
import {
  IsDateString,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  Matches,
  MaxLength,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";
import type { ValidationArguments } from "class-validator";

const utcDatePattern = /^[1-9]\d{3}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{3})?Z$/;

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
  summary: { total: number; suspectedBots: number; otherClicks: number };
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

@ValidatorConstraint({ name: "trackingLinkDateRange", async: false })
class TrackingLinkDateRange implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    const input = args.object as TrackingLinkCreateRequest;
    if (input.startDate == null) return true;
    return typeof value === "string" && typeof input.startDate === "string" &&
      new Date(value).getTime() > new Date(input.startDate).getTime();
  }

  defaultMessage() {
    return "Einddatum moet na een geldige startdatum liggen.";
  }
}

export class TrackingLinkCreateRequest {
  @Transform(({ value }) => typeof value === "string" ? value.trim() : value)
  @IsString({ message: "Referentie is verplicht." })
  @Length(1, 200, { message: "Referentie is verplicht (maximaal 200 tekens)." })
  reference!: string;

  @Transform(({ value }) => {
    if (typeof value !== "string") return value;
    try {
      return new URL(value).href;
    } catch {
      return value;
    }
  })
  @IsString({ message: "Een geldige HTTP(S)-bestemmingsurl is verplicht." })
  @MaxLength(2048, { message: "Bestemmingsurl is te lang (maximaal 2048 tekens)." })
  @IsUrl({
    protocols: ["http", "https"],
    require_protocol: true,
    require_tld: false,
    disallow_auth: true,
  }, { message: "Gebruik een geldige HTTP(S)-url zonder gebruikersnaam of wachtwoord." })
  destinationUrl!: string;

  @IsOptional()
  @IsDateString({ strict: true }, { message: "Startdatum moet een geldige UTC-datum zijn." })
  @Matches(utcDatePattern, {
    message: "Startdatum moet een geldige UTC-datum zijn.",
  })
  startDate: string | null = null;

  @IsOptional()
  @IsDateString({ strict: true }, { message: "Einddatum moet een geldige UTC-datum zijn." })
  @Matches(utcDatePattern, {
    message: "Einddatum moet een geldige UTC-datum zijn.",
  })
  @Validate(TrackingLinkDateRange)
  endDate: string | null = null;
}
