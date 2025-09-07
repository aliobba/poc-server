import { Controller, Post, Body, Logger } from '@nestjs/common';
import { TwoFactorAuthService } from './two-factor-auth.service';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { UserAuthResponseDto } from '../dtos/two-factor-auth/user-authentication/user-response.dto';
import { UserAuthRequestDto } from '../dtos/two-factor-auth/user-authentication/user-request.dto';
import { OtpRequestDto } from '../dtos/two-factor-auth/otp-verification/otp-verification-request.dto';
import { OtpResponseDto } from 'src/dtos/two-factor-auth/otp-verification/otp-verification-response.dto';

@ApiTags('Authentification 2FA')
@Controller('api/2fa/')
export class TwoFactorAuthController {

  private readonly logger = new Logger(TwoFactorAuthController.name);

  constructor(private readonly twoFAService: TwoFactorAuthService) { }

  @Post('auth')
  @ApiCreatedResponse({
    description: 'The record has been successfully created.',
    type: UserAuthResponseDto,
  })
  auth(@Body() user: UserAuthRequestDto): Promise<UserAuthResponseDto> {
    this.logger.log('Verifying user authentication', 'AuthController');
    this.logger.log(`User: ${JSON.stringify(user)}`, 'AuthController');

    return this.twoFAService.CheckAuthentication(user);
  }

  // Endpoint pour vérifier l'OTP envoyé par email
  @Post('email/verify')
  @ApiCreatedResponse({
    description: 'The record has been successfully created.',
    type: OtpResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid OTP.',
    example: {
      message: "OTP invalide ou expiré",
      error: "Bad Request",
      statusCode: 400
    },
  })
  async verifyOtp(@Body() request: OtpRequestDto): Promise<OtpResponseDto> {
    const isValid = this.twoFAService.verifyOtp(request.email, request.otp);
    console.log("isValid", isValid);

    return { valid: isValid };
  }

}
