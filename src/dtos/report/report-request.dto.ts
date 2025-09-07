import { ApiProperty, ApiSchema } from '@nestjs/swagger';


@ApiSchema({ name: 'GetReportsByPosRequestDto', description: 'Schema for getting reports by POS ID' })
export class GetReportsByPosRequestDto {
  @ApiProperty({
    description: 'Point of Sale identifier',
    example: 'd02b9248-955e-46df-ae6c-788c53f6790e',
  })
  posId: string;

}