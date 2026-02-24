import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
    private readonly logger = new Logger(OrdersService.name);

    constructor(private readonly prisma: PrismaService) { }

    async create(createOrderDto: CreateOrderDto) {
        const { customerName, customerAddress, customerPhone, items } =
            createOrderDto;

        // Fetch menu items to get their prices
        const menuItemIds = items.map((item) => item.menuItemId);
        const menuItems = await this.prisma.menuItem.findMany({
            where: { id: { in: menuItemIds } },
        });

        if (menuItems.length !== menuItemIds.length) {
            const foundIds = menuItems.map((mi) => mi.id);
            const missingIds = menuItemIds.filter((id) => !foundIds.includes(id));
            throw new NotFoundException(
                `Menu items not found: ${missingIds.join(', ')}`,
            );
        }

        // Build a price lookup map
        const priceMap = new Map(menuItems.map((mi) => [mi.id, mi.price]));

        // Create the order with its items in a transaction
        const order = await this.prisma.order.create({
            data: {
                customerName,
                customerAddress,
                customerPhone,
                status: OrderStatus.ORDER_RECEIVED,
                orderItems: {
                    create: items.map((item) => ({
                        menuItemId: item.menuItemId,
                        quantity: item.quantity,
                        price: priceMap.get(item.menuItemId)! * item.quantity,
                    })),
                },
            },
            include: {
                orderItems: {
                    include: {
                        menuItem: true,
                    },
                },
            },
        });

        // Trigger simulated status updates
        this.simulateStatusUpdates(order.id);

        return order;
    }

    async findOne(id: number) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: {
                orderItems: {
                    include: {
                        menuItem: true,
                    },
                },
            },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }

        return order;
    }

    private simulateStatusUpdates(orderId: number) {
        // After 30 seconds, update to PREPARING
        setTimeout(async () => {
            try {
                await this.prisma.order.update({
                    where: { id: orderId },
                    data: { status: OrderStatus.PREPARING },
                });
                this.logger.log(
                    `Order #${orderId} status updated to PREPARING`,
                );
            } catch (error) {
                this.logger.error(
                    `Failed to update order #${orderId} to PREPARING`,
                    error,
                );
            }
        }, 30_000);

        // After 60 seconds, update to OUT_FOR_DELIVERY
        setTimeout(async () => {
            try {
                await this.prisma.order.update({
                    where: { id: orderId },
                    data: { status: OrderStatus.OUT_FOR_DELIVERY },
                });
                this.logger.log(
                    `Order #${orderId} status updated to OUT_FOR_DELIVERY`,
                );
            } catch (error) {
                this.logger.error(
                    `Failed to update order #${orderId} to OUT_FOR_DELIVERY`,
                    error,
                );
            }
        }, 60_000);
    }
}
