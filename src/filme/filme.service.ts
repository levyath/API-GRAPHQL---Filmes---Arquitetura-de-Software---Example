import { Injectable } from "@nestjs/common";
import { FilmeRepository } from "./filme.repository";
import { Filme } from "./filme.model";

@Injectable()
export class FilmeService {
  constructor(private readonly filmeRepository: FilmeRepository) { }

  findAll(): Filme[] {
    return this.filmeRepository.findAll();
  }

  findById(id: string): Filme | undefined {
    return this.filmeRepository.findById(id);
  }

  create(data: { titulo: string, anoDeLancamento: number }): Filme {
    return this.filmeRepository.create(data);
  }

  update(id: string, data: { titulo?: string, anoDeLancamento?: number }): Filme | undefined {

    return this.filmeRepository.update(id, data);
  }

  remove(id: string): boolean {
    return this.filmeRepository.remove(id);
  }

  adicionarAtoresEmFilme(filmeId: string, atorIds: string[]): Filme | undefined {
    return this.filmeRepository.adicionarAtoresEmFilme(filmeId, atorIds);
  }

  getAtoresDoFilme(filmeId: string): any[] {
    return this.filmeRepository.getAtoresDoFilme(filmeId);
  }

  removerAtorDeFilme(filmeId: string, atorId: string): Filme | undefined {
    return this.filmeRepository.removerAtorDeFilme(filmeId, atorId);
  }

  adicionarGenerosAoFilme(filmeId: string, generoIds: string[]): Filme | undefined {
    return this.filmeRepository.adicionarGenerosAoFilme(filmeId, generoIds);
  }

  getGenerosDoFilme(filmeId: string): any[] {
    return this.filmeRepository.getGenerosDoFilme(filmeId);
  }
}