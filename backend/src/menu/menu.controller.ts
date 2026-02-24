import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MenuService } from './menu.service';

@ApiTags('Menu')
@Controller('menu')
export class MenuController {
    constructor(private readonly menuService: MenuService) { }

    @Get()
    @ApiOperation({ summary: 'Retrieve all menu items' })
    @ApiResponse({
        status: 200,
        description: 'List of all menu items returned successfully.',
    })
    findAll() {
        return this.menuService.findAll();
    }
}
