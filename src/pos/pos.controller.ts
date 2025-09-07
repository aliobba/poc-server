import { Controller, Get, Param } from '@nestjs/common';
import { PosService } from './pos.service';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GetPosByCompanyIdRequestDto } from '../dtos/pos/pos-by-company-id/pos-by-company-id-request.dto';
import { GetPosByCompanyIdResponseDto } from '../dtos/pos/pos-by-company-id/pos-by-company-id-response.dto';

@ApiTags('POS controller - Point of Sale management')
@Controller('api/pos')
export class PosController {
  constructor(private readonly posService: PosService) { }

  @Get('company/:id')
  @ApiOperation({ summary: 'List POS by company ID' })
  @ApiOkResponse({ type: GetPosByCompanyIdResponseDto })
  getAllPosByCompanyId(@Param() params: GetPosByCompanyIdRequestDto) {
    return this.posService.getAllPosByCompanyId(params.id);
  }

}
