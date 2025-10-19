import bcrypt from 'bcryptjs';

const password = '123456';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, function(err, hash) {
  if (err) {
    console.error('Error generando hash:', err);
    process.exit(1);
  }
  console.log('HASH PARA 123456:', hash);
});
