import { Injectable } from "@nestjs/common";
import { Genero } from "./genero.model";
import { GeneroRepository } from "./genero.repository";

@Injectable()
export class GeneroService {
  constructor(private readonly generoRepository: GeneroRepository) { }

  findAll(): Genero[] {
    return this.generoRepository.findAll();
  }

  findById(id: string): Genero | undefined {
    return this.generoRepository.findById(id);
  }

  create(data: { nome: string }): Genero {
    return this.generoRepository.create(data);
  }

}