import { Controller, Get, Logger, Param } from '@nestjs/common';
import { ReportService } from './report.service';
import { GetReportsByPosRequestDto } from 'src/dtos/report/report-request.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GetReportsByPosResponseDto } from '../dtos/report/report-response.dto';

@ApiTags('Report controller - Report management')
@Controller('api/reports')
export class ReportController {
  protected readonly logger = new Logger(ReportController.name);
  constructor(private readonly reportService: ReportService) { }

  @Get('pos/:posId')
  @ApiOperation({ summary: 'List reports by POS ID' })
  @ApiOkResponse({ type: GetReportsByPosResponseDto })
  getReportsByPos(@Param() params: GetReportsByPosRequestDto) {
    this.logger.log(`Fetching reports for POS with ID: ${params.posId}`);
    return this.reportService.getReportsByPos(params.posId);
  }
  
}