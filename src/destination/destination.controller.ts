import { Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards, } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { DestinationService } from './destination.service';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';
import { find } from 'rxjs';

@Controller('destination')
@UseGuards(JwtAuthGuard)
export class DestinationController {
  constructor(private readonly destinationService: DestinationService) {}

  @Post()
  create(@Request() req, @Body() createDestinationDto: CreateDestinationDto) {
    return this.destinationService.create(
      req.user.userId,
      createDestinationDto,
    );
  }
  @Get()
  findAll(@Request() req) {
    return this.destinationService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.destinationService.findOne(req.user.userId, +id);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateDestinationDto: UpdateDestinationDto,
  ) {
    return this.destinationService.update(
      req.user.userId,
      +id,
      updateDestinationDto,
    );
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.destinationService.removeDestination(req.user.userId, +id);
  }
}
