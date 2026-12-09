import { IsDateString, IsNotEmpty } from "class-validator";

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

export class AKAcademyAccredationRequest {
  @IsNotEmpty()
  contactId!: number;

  @IsNotEmpty()
  activityNumber!: number;

  @IsNotEmpty()
  title!: string;

  @IsNotEmpty()
  @IsDateString()
  completedAt!: string;

  constructor(data: Partial<AKAcademyAccredationRequest>) {
    Object.assign(this, data);
  }
}
