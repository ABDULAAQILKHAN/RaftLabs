import { Test, TestingModule } from '@nestjs/testing';
import { MenuController } from './menu.controller';
import { MenuService } from './menu.service';

describe('MenuController', () => {
    let controller: MenuController;
    let menuService: MenuService;

    const mockMenuItems = [
        {
            id: 1,
            name: 'Margherita Pizza',
            description: 'Classic pizza with mozzarella',
            price: 12.99,
            imageUrl: 'https://example.com/pizza.jpg',
        },
        {
            id: 2,
            name: 'Cheeseburger',
            description: 'Juicy beef burger with cheese',
            price: 9.99,
            imageUrl: 'https://example.com/burger.jpg',
        },
    ];

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [MenuController],
            providers: [
                {
                    provide: MenuService,
                    useValue: {
                        findAll: jest.fn(),
                    },
                },
            ],
        }).compile();

        controller = module.get<MenuController>(MenuController);
        menuService = module.get<MenuService>(MenuService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('findAll', () => {
        it('should return an array of menu items', async () => {
            jest.spyOn(menuService, 'findAll').mockResolvedValue(mockMenuItems);

            const result = await controller.findAll();

            expect(result).toEqual(mockMenuItems);
            expect(result).toHaveLength(2);
            expect(menuService.findAll).toHaveBeenCalledTimes(1);
        });

        it('should return an empty array when no menu items exist', async () => {
            jest.spyOn(menuService, 'findAll').mockResolvedValue([]);

            const result = await controller.findAll();

            expect(result).toEqual([]);
            expect(result).toHaveLength(0);
        });

        it('should return items with correct properties', async () => {
            jest.spyOn(menuService, 'findAll').mockResolvedValue(mockMenuItems);

            const result = await controller.findAll();

            expect(result[0]).toHaveProperty('id');
            expect(result[0]).toHaveProperty('name');
            expect(result[0]).toHaveProperty('description');
            expect(result[0]).toHaveProperty('price');
            expect(result[0]).toHaveProperty('imageUrl');
        });
    });
});
