import {
    IsArray,
    IsDate,
    IsNotEmpty,
    IsObject,
    IsOptional,
    IsString
} from "class-validator";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { Type } from "class-transformer";
import type { TopicData } from "../../topic/types/topic.interfaces";

export class CreateEventDTO {
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    badge: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    name: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    description: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    location: string;

    @IsDate()
    @IsNotEmpty()
    @Type(() => Date)
    @ApiProperty()
    startDate: Date;

    @IsDate()
    @IsNotEmpty()
    @Type(() => Date)
    @ApiProperty()
    endDate: Date;

    @IsObject()
    @IsNotEmpty()
    @ApiProperty()
    mainTopic: TopicData;

    @IsArray()
    @IsOptional()
    @ApiProperty()
    filterTopics: TopicData[];
}

export class UpdateEventDTO extends PartialType(CreateEventDTO) { }
