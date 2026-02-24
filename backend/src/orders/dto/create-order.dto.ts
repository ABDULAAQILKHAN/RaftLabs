import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    IsArray,
    ValidateNested,
    IsInt,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderItemDto {
    @ApiProperty({
        description: 'The ID of the menu item to order',
        example: 1,
    })
    @IsInt()
    menuItemId: number;

    @ApiProperty({
        description: 'Quantity of the menu item',
        example: 2,
        minimum: 1,
    })
    @IsInt()
    @Min(1)
    quantity: number;
}

export class CreateOrderDto {
    @ApiProperty({
        description: 'Full name of the customer',
        example: 'John Doe',
    })
    @IsString()
    @IsNotEmpty()
    customerName: string;

    @ApiProperty({
        description: 'Delivery address of the customer',
        example: '123 Main St, Apt 4B, New York, NY 10001',
    })
    @IsString()
    @IsNotEmpty()
    customerAddress: string;

    @ApiProperty({
        description: 'Phone number of the customer',
        example: '+1-555-123-4567',
    })
    @IsString()
    @IsNotEmpty()
    customerPhone: string;

    @ApiProperty({
        description: 'Array of items to order',
        type: [CreateOrderItemDto],
    })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateOrderItemDto)
    items: CreateOrderItemDto[];
}
