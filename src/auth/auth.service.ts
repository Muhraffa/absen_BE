import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from 'src/users/dto/register.dto';
import { Role } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.users.findByEmail(email, true);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    const { password: _pw, ...safe } = user as any;
    return safe;
  }

  async login(user: any) {
    const payload = { sub: user.id, role: user.role, email: user.email };
    return {
      access_token: this.jwt.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        nama: user.nama,
      },
    };
  }

  async register(dto: RegisterDto) {
    // cek email duplicate
    const existing = await this.users.findByEmail(dto.email);
    if (existing) throw new BadRequestException('Email sudah terdaftar');

    // buat user baru, default role PEGAWAI
    const newUser = await this.users.create({
      ...dto,
      role: Role.PEGAWAI,
    });

    // langsung balikin token supaya auto-login
    const payload = { sub: newUser.id, role: newUser.role, email: newUser.email };
    return {
      access_token: this.jwt.sign(payload),
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
        nama: newUser.nama,
      },
    };
  }
}
