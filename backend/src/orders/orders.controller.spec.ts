import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

describe('OrdersController', () => {
    let controller: OrdersController;
    let ordersService: OrdersService;

    const mockOrder = {
        id: 1,
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '+1-555-123-4567',
        status: 'ORDER_RECEIVED' as const,
        createdAt: new Date(),
        orderItems: [
            {
                id: 1,
                orderId: 1,
                menuItemId: 1,
                quantity: 2,
                price: 25.98,
                menuItem: {
                    id: 1,
                    name: 'Margherita Pizza',
                    description: 'Classic pizza',
                    price: 12.99,
                    imageUrl: 'https://example.com/pizza.jpg',
                },
            },
        ],
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [OrdersController],
            providers: [
                {
                    provide: OrdersService,
                    useValue: {
                        create: jest.fn(),
                        findOne: jest.fn(),
                    },
                },
            ],
        }).compile();

        controller = module.get<OrdersController>(OrdersController);
        ordersService = module.get<OrdersService>(OrdersService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a new order and return it', async () => {
            const createOrderDto: CreateOrderDto = {
                customerName: 'John Doe',
                customerAddress: '123 Main St',
                customerPhone: '+1-555-123-4567',
                items: [{ menuItemId: 1, quantity: 2 }],
            };

            jest.spyOn(ordersService, 'create').mockResolvedValue(mockOrder as any);

            const result = await controller.create(createOrderDto);

            expect(result).toEqual(mockOrder);
            expect(ordersService.create).toHaveBeenCalledWith(createOrderDto);
            expect(ordersService.create).toHaveBeenCalledTimes(1);
        });

        it('should pass the DTO to the service unchanged', async () => {
            const createOrderDto: CreateOrderDto = {
                customerName: 'Jane Smith',
                customerAddress: '456 Oak Ave',
                customerPhone: '+1-555-987-6543',
                items: [
                    { menuItemId: 1, quantity: 1 },
                    { menuItemId: 2, quantity: 3 },
                ],
            };

            jest.spyOn(ordersService, 'create').mockResolvedValue(mockOrder as any);
            await controller.create(createOrderDto);

            expect(ordersService.create).toHaveBeenCalledWith(createOrderDto);
        });
    });

    describe('findOne', () => {
        it('should return an order by ID', async () => {
            jest.spyOn(ordersService, 'findOne').mockResolvedValue(mockOrder as any);

            const result = await controller.findOne(1);

            expect(result).toEqual(mockOrder);
            expect(ordersService.findOne).toHaveBeenCalledWith(1);
        });

        it('should pass the parsed integer ID to the service', async () => {
            jest.spyOn(ordersService, 'findOne').mockResolvedValue(mockOrder as any);

            await controller.findOne(42);

            expect(ordersService.findOne).toHaveBeenCalledWith(42);
        });
    });
});
