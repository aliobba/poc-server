import { Body, Controller, Post } from "@nestjs/common";
import { PinService } from "./pin.service";
import { PinRequestDto } from "../dtos/pin/pin-verification/pin-verification-request.dto";
import { PinResponseDto } from "../dtos/pin/pin-verification/pin-verification-response.dto";
import { ApiCreatedResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('PIN verification')
@Controller('api/pin/')
export class PinController {
    constructor(private readonly pinService: PinService) { }

    // Endpoint to verify the PIN
    @Post('verify')
    @ApiCreatedResponse({
        description: 'The record has been successfully created.',
        type: PinResponseDto,
    })
    async verifyPin(@Body() request: PinRequestDto): Promise<PinResponseDto> {
        return this.pinService.verifyPin(request.email, request.pin);
    }
}