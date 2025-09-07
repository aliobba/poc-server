import { Injectable, Logger } from '@nestjs/common';
import { PosDto } from '../dtos/pos/pos-informations.dto';
import { GetPosByCompanyIdResponseDto } from 'src/dtos/pos/pos-by-company-id/pos-by-company-id-response.dto';
// import { v4 as uuid } from 'uuid';

@Injectable()
export class PosService {
  private readonly PosStore = new Map<string, PosDto>();

  constructor() {
    this.seedMockPos();
  }

  private seedMockPos() {
    // company 1
    const Pos1: PosDto = { companyId: "1", id: "d02b9248-955e-46df-ae6c-788c53f6790e", name: 'Supermarché Alpha', location: 'Centre Ville 1' };
    const Pos2: PosDto = { companyId: "1", id: "d02b9248-955e-46df-ae6c-788c53f6790f", name: 'Supermarché Teta', location: 'Centre Ville 2' };

    // company 2
    const Pos3: PosDto = { companyId: "2", id: "45a03bb3-a251-4197-ac03-5edb0bb55c33", name: 'Boutique Beta', location: 'Zone Industrielle 1' };
    const Pos4: PosDto = { companyId: "2", id: "45a03bb3-a251-4197-ac03-5edb0bb55c34", name: 'Boutique Teta', location: 'Zone Industrielle 2' };

    this.PosStore.set(Pos1.id, Pos1);
    this.PosStore.set(Pos2.id, Pos2);
    this.PosStore.set(Pos3.id, Pos3);
    this.PosStore.set(Pos4.id, Pos4);
  }

  getAllPos(): PosDto[] {
    return Array.from(this.PosStore.values());
  }

  getAllPosByCompanyId(companyId: string): GetPosByCompanyIdResponseDto['data'] {
    Logger.log(`Fetching Pos for company ID: ${companyId}`);
    return Array.from(this.PosStore.values()).filter(Pos => { Logger.log(`Checking Pos: ${Pos.id}`); return Pos.companyId === companyId });
  }

  getPosById(id: string): PosDto | undefined {
    return this.PosStore.get(id);
  }
}
