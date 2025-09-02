import { Module } from '@nestjs/common';
import { AtorService } from './ator.service';
import { AtorResolver } from './ator.resolver';
import { AtorRepository } from './ator.repository';

@Module({
    providers: [AtorService, AtorResolver, AtorRepository]
})
export class AtorModule { }