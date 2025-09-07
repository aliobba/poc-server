import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'PinRequestDtoSchema', description: 'Schema for PIN request data' })
export class PinRequestDto {
  @ApiProperty()
  email: string;
    
  @ApiProperty()
  pin: string;
}