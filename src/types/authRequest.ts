import { Request } from 'express';
import { UserRole } from '@prisma/client';

export type AuthRequest = Request & { user?: { id: string; role: UserRole } };
