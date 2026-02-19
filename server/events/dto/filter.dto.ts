import {
    IsOptional,
    IsInt,
    Min,
    IsString
} from "class-validator";
import { Type } from "class-transformer";

export class FilterEventsDTO {
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(0)
    page?: number = 0;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    pageSize?: number = 10;

    @IsOptional()
    @IsString()
    order?: "asc" | "desc";

    @IsOptional()
    @IsString()
    status?: string;
}
