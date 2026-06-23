export interface Item {
  id?: string;
  nome: string;
  descricao: string;
  preco: number;
  imagemUrl?: string;     // ← Novo campo
  criadoEm?: Date;
}