import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { Role } from '../users/user.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(private users: UsersService) {}

  async onModuleInit() {
    const defaults = [
      { email: 'admin@demo.local', nama: 'Admin', password: 'admin123', role: Role.ADMIN },
      { email: 'hrd@demo.local', nama: 'HRD', password: 'hrd12345', role: Role.HRD },
      { email: 'pegawai@demo.local', nama: 'Pegawai', password: 'pegawai123', role: Role.PEGAWAI },
    ];

    for (const user of defaults) {
      if (!(await this.users.findByEmail(user.email))) {
        await this.users.create(user);
      }
    }
  }
}
