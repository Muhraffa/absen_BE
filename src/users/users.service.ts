import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  create(dto: CreateUserDto) {
    const user = this.repo.create(dto);
    return this.repo.save(user);
  }

  findByEmail(email: string, withPassword = false) {
    if (withPassword) {
      return this.repo
        .createQueryBuilder('u')
        .addSelect('u.password')
        .where('u.email = :email', { email })
        .getOne();
    }
    return this.repo.findOne({ where: { email } });
  }

  async findOrFail(id: string) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
}
