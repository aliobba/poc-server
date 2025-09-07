
import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'UserAuthRequestDtoSchema', description: 'Schema for user authentication request data' })
export class UserAuthRequestDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;
}