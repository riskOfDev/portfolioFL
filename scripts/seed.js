const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

// Definir esquemas directamente (sin imports de TS)
const bcrypt = require('bcryptjs');

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true }
}, { timestamps: true });

AdminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfoliofl';

async function seed() {
  try {
    console.log('🔌 Conectando a MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Crear admin user (florencia)
    console.log('\n👤 Creando usuario admin...');

    const existingAdmin = await Admin.findOne({ username: 'florencia' });

    if (existingAdmin) {
      console.log('⚠️  El usuario admin "florencia" ya existe.');
      console.log('   Si deseas recrearlo, elimínalo primero de la base de datos.');
    } else {
      await Admin.create({
        username: 'florencia',
        password: 'admin123', // Cambiar esto en producción
        name: 'Florencia Lopez',
        email: 'florencia@example.com'
      });
      console.log('✅ Usuario admin creado:');
      console.log('   Username: florencia');
      console.log('   Password: admin123');
      console.log('   ⚠️  IMPORTANTE: Cambia la contraseña después del primer login!');
    }

    console.log('\n✨ Seed completado exitosamente!');
    console.log('\n📝 Próximos pasos:');
    console.log('   1. Inicia el servidor: npm run dev');
    console.log('   2. Ve a http://localhost:3000/admin/login');
    console.log('   3. Inicia sesión con las credenciales de arriba');
    console.log('   4. Cambia la contraseña en el dashboard');

  } catch (error) {
    console.error('❌ Error durante el seed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Desconectado de MongoDB');
  }
}

seed();
