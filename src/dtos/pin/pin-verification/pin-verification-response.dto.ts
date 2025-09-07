import { ApiProperty } from '@nestjs/swagger';

export class BrandColors {
  @ApiProperty({ example: '#FF0000' })
  primary: string;

  @ApiProperty({ example: '#00FF00', required: false })
  secondary?: string;

  @ApiProperty({ example: '#FFFFFF' })
  background: string;

  @ApiProperty({ example: '#F5F5F5' })
  card: string;

  @ApiProperty({ example: '#000000' })
  text: string;

  @ApiProperty({ example: '#CCCCCC' })
  border: string;

  @ApiProperty({ example: '#FF9900' })
  notification: string;
}

export class BrandChartStyling {
  @ApiProperty({ example: 'https://example.com/logo.png' })
  companyImage: string;

  @ApiProperty({ type: () => BrandColors })
  colors: BrandColors;
}

export class PinProfile {
  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiProperty({ example: '1234' })
  pin: string;

  @ApiProperty({ example: 'COMP-123' })
  companyId: string;

  @ApiProperty({ type: () => BrandChartStyling })
  brand: BrandChartStyling;
}

export class PinResponseDto {
  @ApiProperty({ example: true })
  isValidPin: boolean;

  @ApiProperty({ type: () => BrandChartStyling, nullable: true })
  brand?: BrandChartStyling;

  @ApiProperty({ example: '12345', nullable: true })
  companyId?: string;
}