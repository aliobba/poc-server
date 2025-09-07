// src/dtos/pos/pos.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class PosDto {
  @ApiProperty({
    description: 'Identifiant de la société (chaîne libre côté API)',
    example: '1',
  })
  companyId: string;

  @ApiProperty({
    description: 'Identifiant unique du point de vente',
    example: 'd02b9248-955e-46df-ae6c-788c53f6790e',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Nom du point de vente',
    example: 'Supermarché Alpha',
  })
  name: string;

  @ApiProperty({
    description: 'Localisation (libellé affiché)',
    example: 'Centre Ville 1',
  })
  location: string;
}
