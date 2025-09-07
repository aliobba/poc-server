import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { ReportDto } from './report.dto';


@ApiSchema({ name: 'GetReportsByPosResponseDto', description: 'Schema for getting reports by POS ID' })
export class GetReportsByPosResponseDto {
    @ApiProperty({
        description: 'List of reports for the specified POS',
        type: () => [ReportDto],
    })
    data: ReportDto[];
}