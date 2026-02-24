import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { PrismaService } from '../prisma/prisma.service';

describe('OrdersService', () => {
    let service: OrdersService;
    let prisma: PrismaService;

    const mockMenuItem = {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Classic pizza with mozzarella',
        price: 12.99,
        imageUrl: 'https://example.com/pizza.jpg',
    };

    const mockOrder = {
        id: 1,
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '+1-555-123-4567',
        status: 'ORDER_RECEIVED',
        createdAt: new Date(),
        orderItems: [
            {
                id: 1,
                orderId: 1,
                menuItemId: 1,
                quantity: 2,
                price: 25.98,
                menuItem: mockMenuItem,
            },
        ],
    };

    beforeEach(async () => {
        jest.useFakeTimers();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                OrdersService,
                {
                    provide: PrismaService,
                    useValue: {
                        menuItem: {
                            findMany: jest.fn(),
                        },
                        order: {
                            create: jest.fn(),
                            findUnique: jest.fn(),
                            update: jest.fn(),
                        },
                    },
                },
            ],
        }).compile();

        service = module.get<OrdersService>(OrdersService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create an order with correct items and prices', async () => {
            const createOrderDto = {
                customerName: 'John Doe',
                customerAddress: '123 Main St',
                customerPhone: '+1-555-123-4567',
                items: [{ menuItemId: 1, quantity: 2 }],
            };

            (prisma.menuItem.findMany as jest.Mock).mockResolvedValue([mockMenuItem]);
            (prisma.order.create as jest.Mock).mockResolvedValue(mockOrder);
            (prisma.order.update as jest.Mock).mockResolvedValue(mockOrder);

            const result = await service.create(createOrderDto);

            expect(result).toEqual(mockOrder);
            expect(prisma.menuItem.findMany).toHaveBeenCalledWith({
                where: { id: { in: [1] } },
            });
            expect(prisma.order.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        customerName: 'John Doe',
                        customerAddress: '123 Main St',
                        customerPhone: '+1-555-123-4567',
                        status: 'ORDER_RECEIVED',
                        orderItems: {
                            create: [
                                {
                                    menuItemId: 1,
                                    quantity: 2,
                                    price: 12.99 * 2,
                                },
                            ],
                        },
                    }),
                }),
            );
        });

        it('should throw NotFoundException when menu items are not found', async () => {
            const createOrderDto = {
                customerName: 'John Doe',
                customerAddress: '123 Main St',
                customerPhone: '+1-555-123-4567',
                items: [{ menuItemId: 999, quantity: 1 }],
            };

            (prisma.menuItem.findMany as jest.Mock).mockResolvedValue([]);

            await expect(service.create(createOrderDto)).rejects.toThrow(
                NotFoundException,
            );
            await expect(service.create(createOrderDto)).rejects.toThrow(
                'Menu items not found: 999',
            );
        });

        it('should throw NotFoundException for partially missing menu items', async () => {
            const createOrderDto = {
                customerName: 'John Doe',
                customerAddress: '123 Main St',
                customerPhone: '+1-555-123-4567',
                items: [
                    { menuItemId: 1, quantity: 1 },
                    { menuItemId: 999, quantity: 2 },
                ],
            };

            (prisma.menuItem.findMany as jest.Mock).mockResolvedValue([mockMenuItem]);

            await expect(service.create(createOrderDto)).rejects.toThrow(
                NotFoundException,
            );
        });

        it('should trigger simulated status updates after creating an order', async () => {
            const createOrderDto = {
                customerName: 'John Doe',
                customerAddress: '123 Main St',
                customerPhone: '+1-555-123-4567',
                items: [{ menuItemId: 1, quantity: 1 }],
            };

            (prisma.menuItem.findMany as jest.Mock).mockResolvedValue([mockMenuItem]);
            (prisma.order.create as jest.Mock).mockResolvedValue(mockOrder);
            (prisma.order.update as jest.Mock).mockResolvedValue(mockOrder);

            await service.create(createOrderDto);

            // After 30 seconds, status should update to PREPARING
            await jest.advanceTimersByTimeAsync(30_000);
            expect(prisma.order.update).toHaveBeenCalledWith({
                where: { id: 1 },
                data: { status: 'PREPARING' },
            });

            // After 60 seconds total, status should update to OUT_FOR_DELIVERY
            await jest.advanceTimersByTimeAsync(30_000);
            expect(prisma.order.update).toHaveBeenCalledWith({
                where: { id: 1 },
                data: { status: 'OUT_FOR_DELIVERY' },
            });
        });
    });

    describe('findOne', () => {
        it('should return an order with its items and menu item details', async () => {
            (prisma.order.findUnique as jest.Mock).mockResolvedValue(mockOrder);

            const result = await service.findOne(1);

            expect(result).toEqual(mockOrder);
            expect(prisma.order.findUnique).toHaveBeenCalledWith({
                where: { id: 1 },
                include: {
                    orderItems: {
                        include: {
                            menuItem: true,
                        },
                    },
                },
            });
        });

        it('should throw NotFoundException when order does not exist', async () => {
            (prisma.order.findUnique as jest.Mock).mockResolvedValue(null);

            await expect(service.findOne(999)).rejects.toThrow(
                NotFoundException,
            );
            await expect(service.findOne(999)).rejects.toThrow(
                'Order with ID 999 not found',
            );
        });
    });
});
