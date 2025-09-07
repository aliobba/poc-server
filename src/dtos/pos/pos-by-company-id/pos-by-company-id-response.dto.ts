// src/dtos/pos/pos-by-company-id.response.ts
import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { PosDto } from '../pos-informations.dto';

@ApiSchema({ name: 'GetPosByCompanyIdResponseDto', description: 'Schema for getting POS by company ID' })
export class GetPosByCompanyIdResponseDto {
  @ApiProperty({
    description: 'Liste des points de vente pour la société',
    type: () => [PosDto],
    example: [
      {
        companyId: '1',
        id: 'd02b9248-955e-46df-ae6c-788c53f6790e',
        name: 'Supermarché Alpha',
        location: 'Centre Ville 1',
      },
      {
        companyId: '1',
        id: 'd02b9248-955e-46df-ae6c-788c53f6790f',
        name: 'Supermarché Teta',
        location: 'Centre Ville 2',
      },
    ],
  })
  data: PosDto[];
}
