import { Injectable } from '@nestjs/common';
import { Ator } from './ator.model';
import { AtorRepository } from './ator.repository';

@Injectable()
export class AtorService {
  constructor(private readonly atorRepository: AtorRepository) { }

  findAll(): Ator[] {
    return this.atorRepository.findAll();
  }

  findOne(id: string): Ator | undefined {
    return this.atorRepository.findById(id);
  }

  create(data: { nome: string; dataDeNascimento: number; nacionalidade: string }): Ator {
    return this.atorRepository.create(data);
  }
  update(id: string, data: { nome?: string; dataDeNascimento?: number; nacionalidade?: string }): Ator | undefined {
    return this.atorRepository.update(id, data);
  }

  remove(id: string): boolean {
    return this.atorRepository.remove(id);
  }
}