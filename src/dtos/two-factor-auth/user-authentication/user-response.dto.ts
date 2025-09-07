
import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'UserAuthResponseDtoSchema', description: 'Schema for user authentication response data' })
export class UserAuthResponseDto {
    @ApiProperty()
    checkAuth: boolean;
}