import { Module } from '@nestjs/common';
import { FilmeRepository } from './filme.repository';
import { FilmeResolver } from './filme.resolver';
import { FilmeService } from './filme.service';

@Module({
    providers: [FilmeService, FilmeResolver, FilmeRepository],
})
export class FilmeModule { }