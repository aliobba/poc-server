export type ReportField =
  | { type: 'text'; label: string; placeholder?: string; value?: string }
  | { type: 'radio'; label: string; options: string[]; value?: string }
  | { type: 'checkbox'; label: string; options: string[]; value?: string[] }
  | { type: 'picker'; label: string; options: string[]; value?: string }
  | { type: 'image'; label: string; value?: string }; // base64 ou URL

export enum ReportType {
    PROPRETE = 'proprete',
    CODE_VESTIMENTAIRE = 'code_vestimentaire',
    STOCK = 'stock',
    AUTRE = 'autre',
}

export class ReportDto {
  id: string;
  posId: string; // lien avec le point de vente
  type: ReportType;
  createdAt: Date;
  fields: ReportField[];
}