import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'OtpResponseDtoSchema', description: 'Schema for OTP response data' })
export class OtpResponseDto {
    @ApiProperty()
    valid: boolean;
}