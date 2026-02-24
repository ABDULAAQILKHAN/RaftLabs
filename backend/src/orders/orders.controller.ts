import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiParam,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    @ApiOperation({
        summary: 'Create a new order',
        description:
            'Accepts customer details and an array of menu item IDs with quantities to create a new order. Initial status is set to "Order Received". Status will automatically update to "Preparing" after 30s and "Out for Delivery" after 60s.',
    })
    @ApiResponse({
        status: 201,
        description: 'Order created successfully.',
    })
    @ApiResponse({
        status: 400,
        description: 'Validation error — invalid or missing fields.',
    })
    @ApiResponse({
        status: 404,
        description: 'One or more menu items not found.',
    })
    create(@Body() createOrderDto: CreateOrderDto) {
        return this.ordersService.create(createOrderDto);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Retrieve an order by ID',
        description:
            'Returns the order details including its current status and all order items with menu item info.',
    })
    @ApiParam({
        name: 'id',
        type: Number,
        description: 'The ID of the order to retrieve',
    })
    @ApiResponse({
        status: 200,
        description: 'Order returned successfully.',
    })
    @ApiResponse({
        status: 404,
        description: 'Order not found.',
    })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.ordersService.findOne(id);
    }
}
