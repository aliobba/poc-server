import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'GetPosByCompanyIdRequestDto', description: 'Schema for getting POS by company ID' })
export class GetPosByCompanyIdRequestDto {
  @ApiProperty({
    description: 'Company identifier',
    example: '1',
  })
  id: string;
}