import { Module } from '@nestjs/common';
import { GeneroService } from './genero.service';
import { GeneroResolver } from './genero.resolver';
import { GeneroRepository } from './genero.repository';

@Module({
    providers: [GeneroService, GeneroResolver, GeneroRepository],
})
export class GeneroModule { }