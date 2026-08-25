import bcrypt from 'bcryptjs';

/**
 * Compare a plaintext access code against a stored bcrypt hash.
 */
export async function verifyAccessCode(plainCode: string, hash: string): Promise<boolean> {
  if (!plainCode || !hash) return false;
  try {
    return await bcrypt.compare(plainCode.trim(), hash);
  } catch (error) {
    console.error('Error verifying access code:', error);
    return false;
  }
}

/**
 * Hash an access code with salt rounds 10.
 */
export async function hashAccessCode(plainCode: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainCode.trim(), salt);
}
