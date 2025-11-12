import { Role } from 'src/role/entities/role.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity({ schema: 'selfManagement', name: 'Users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ name: 'email_verifiedAt', type: 'timestamp', nullable: true })
  emailVerifiedAt: Date | null;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ name: 'remember_token', type: 'varchar', length: 100, nullable: true })
  rememberToken: string | null;

  @Column({ type: 'boolean', nullable: true })
  activated: boolean | null;

  @Column({ name: 'activation_code', type: 'varchar', length: 255, nullable: true })
  activationCode: string | null;

  @Column({ name: 'activatedAt', type: 'timestamp', nullable: true })
  activatedAt: Date | null;

  @Column({ name: 'lastLogin', type: 'timestamp', nullable: true })
  lastLogin: Date | null;

  @Column({ type: 'bigint' })
  document: number;

  @Column({ name: 'firstName', type: 'varchar', length: 30 })
  firstName: string;

  @Column({ name: 'middleName', type: 'varchar', length: 30, nullable: true })
  middleName: string | null;

  @Column({ name: 'lastName', type: 'varchar', length: 30 })
  lastName: string;

  @Column({ name: 'secondLastName', type: 'varchar', length: 30, nullable: true })
  secondLastName: string | null;

  @Column({ name: 'homePhone', type: 'varchar', length: 20, nullable: true })
  homePhone: string | null;

  @Column({ name: 'mobilePhone', type: 'varchar', length: 20 })
  mobilePhone: string;

  @Column({ name: 'homeAddress', type: 'varchar', length: 255 })
  homeAddress: string;

  @Column({ name: 'workAddress', type: 'varchar', length: 255, nullable: true })
  workAddress: string | null;

  @Column({ name: 'activo', type: 'boolean', default: true })
  status: boolean;

  @Column({ name: 'internalUser', type: 'boolean' })
  internalUser: boolean;

  @Column({ name: 'userId', type: 'bigint', nullable: true })
  userId: number | null;

  @CreateDateColumn({ name: 'createdAt', type: 'timestamp', nullable: true })
  createdAt: Date | null;

  @UpdateDateColumn({ name: 'updatedAt', type: 'timestamp', nullable: true })
  updatedAt: Date | null;

  @DeleteDateColumn({ name: 'deletedAt', type: 'timestamp', nullable: true })
  deletedAt: Date | null;

  @Column({ name: 'roleId', type: 'bigint' })
  roleId: number;

  @Column({ name: 'letter', type: 'varchar', length: 1 })
  letter: string;

  @Column({ name: 'institutionId', type: 'bigint', nullable: true })
  institutionId: number | null;

  @Column({ name: 'parishId', type: 'bigint', nullable: true })
  parishId: number | null;

  @Column({ name: 'temporaryPassword', type: 'boolean', default: false })
  temporaryPassword: boolean;

  @Column({ name: 'regionalAddressId', type: 'bigint', nullable: true })
  regionalAddressId: number | null;

  @ManyToOne(() => Role)
  @JoinColumn({ name: 'roleId' })
  role: Role;
}