"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingLinkCreateRequest = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const utcDatePattern = /^[1-9]\d{3}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{3})?Z$/;
let TrackingLinkDateRange = class TrackingLinkDateRange {
    validate(value, args) {
        const input = args.object;
        if (input.startDate == null)
            return true;
        return typeof value === "string" && typeof input.startDate === "string" &&
            new Date(value).getTime() > new Date(input.startDate).getTime();
    }
    defaultMessage() {
        return "Einddatum moet na een geldige startdatum liggen.";
    }
};
TrackingLinkDateRange = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ name: "trackingLinkDateRange", async: false })
], TrackingLinkDateRange);
class TrackingLinkCreateRequest {
    reference;
    destinationUrl;
    startDate = null;
    endDate = null;
}
exports.TrackingLinkCreateRequest = TrackingLinkCreateRequest;
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === "string" ? value.trim() : value),
    (0, class_validator_1.IsString)({ message: "Referentie is verplicht." }),
    (0, class_validator_1.Length)(1, 200, { message: "Referentie is verplicht (maximaal 200 tekens)." }),
    __metadata("design:type", String)
], TrackingLinkCreateRequest.prototype, "reference", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value !== "string")
            return value;
        try {
            return new URL(value).href;
        }
        catch {
            return value;
        }
    }),
    (0, class_validator_1.IsString)({ message: "Een geldige HTTP(S)-bestemmingsurl is verplicht." }),
    (0, class_validator_1.MaxLength)(2048, { message: "Bestemmingsurl is te lang (maximaal 2048 tekens)." }),
    (0, class_validator_1.IsUrl)({
        protocols: ["http", "https"],
        require_protocol: true,
        require_tld: false,
        disallow_auth: true,
    }, { message: "Gebruik een geldige HTTP(S)-url zonder gebruikersnaam of wachtwoord." }),
    __metadata("design:type", String)
], TrackingLinkCreateRequest.prototype, "destinationUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({ strict: true }, { message: "Startdatum moet een geldige UTC-datum zijn." }),
    (0, class_validator_1.Matches)(utcDatePattern, {
        message: "Startdatum moet een geldige UTC-datum zijn.",
    }),
    __metadata("design:type", Object)
], TrackingLinkCreateRequest.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({ strict: true }, { message: "Einddatum moet een geldige UTC-datum zijn." }),
    (0, class_validator_1.Matches)(utcDatePattern, {
        message: "Einddatum moet een geldige UTC-datum zijn.",
    }),
    (0, class_validator_1.Validate)(TrackingLinkDateRange),
    __metadata("design:type", Object)
], TrackingLinkCreateRequest.prototype, "endDate", void 0);
