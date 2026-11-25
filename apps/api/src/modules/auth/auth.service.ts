import { prisma } from '@hms/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserContext, PermissionKey } from '@hms/shared-types';

export class AuthService {
  static async login(email: string, passwordPlain: string) {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
        propertyScopes: true,
      },
    });

    if (!user || !user.isActive) {
      throw new Error('Invalid email or account is inactive');
    }

    const isMatch = await bcrypt.compare(passwordPlain, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    // Aggregate roles and unique permissions
    const roles: string[] = [];
    const permissionSet = new Set<string>();

    for (const ur of user.userRoles) {
      roles.push(ur.role.code);
      for (const rp of ur.role.permissions) {
        permissionSet.add(rp.permission.key);
      }
    }

    const userContext: UserContext = {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      isSuperAdmin: user.isSuperAdmin,
      roles,
      permissions: Array.from(permissionSet) as PermissionKey[],
      propertyIds: user.propertyScopes.map((p) => p.propertyId),
    };

    const jwtSecret = process.env.JWT_SECRET || 'dev_super_secret_jwt_key_change_in_production_min_32_chars';
    const token = jwt.sign(userContext, jwtSecret, { expiresIn: '1d' });

    return {
      token,
      user: userContext,
    };
  }

  static async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        employeeCode: true,
        isSuperAdmin: true,
        userRoles: {
          select: {
            role: {
              select: { code: true, name: true },
            },
          },
        },
        propertyScopes: {
          select: {
            property: {
              select: { id: true, code: true, name: true, currency: true, currentBusinessDate: true },
            },
          },
        },
      },
    });
    return user;
  }
}
