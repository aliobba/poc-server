

import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema({ name: 'OtpRequestDtoSchema', description: 'Schema for OTP request data' })
export class OtpRequestDto {
  @ApiProperty()
  email: string;
    
  @ApiProperty()
  otp: string;
}