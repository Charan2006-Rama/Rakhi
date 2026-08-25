import bcrypt from 'bcryptjs';

const code = process.argv[2] || 'starlight-92';
const saltRounds = 10;

const hash = bcrypt.hashSync(code, saltRounds);
console.log('====================================');
console.log(`Plaintext Code : ${code}`);
console.log(`Bcrypt Hash    : ${hash}`);
console.log('====================================');
console.log('SQL to insert into sister_credentials:');
console.log(`UPDATE sister_credentials SET access_code_hash = '${hash}', updated_at = NOW() WHERE sister_id = '<SISTER_UUID>';`);
