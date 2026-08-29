import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Animal } from './entities/animal.entity';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';

@Injectable()
export class AnimalService {
  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
  ) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
    const animal = this.animalRepository.create(createAnimalDto);

    return this.animalRepository.save(animal);
  }

  async findAll(): Promise<Animal[]> {
    return this.animalRepository.find();
  }

  async findOne(id: number): Promise<Animal> {
    const animal = await this.animalRepository.findOne({
      where: { id },
    });

    if (!animal) {
      throw new NotFoundException(
        `Animal con id ${id} no encontrado`,
      );
    }

    return animal;
  }

  async update(
    id: number,
    updateAnimalDto: UpdateAnimalDto,
  ): Promise<Animal> {
    const animal = await this.findOne(id);

    Object.assign(animal, updateAnimalDto);

    return this.animalRepository.save(animal);
  }

  async remove(id: number): Promise<void> {
    const animal = await this.findOne(id);

    await this.animalRepository.remove(animal);
  }
}