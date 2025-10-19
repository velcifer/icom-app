import passport from "passport";
import { encryptPassword } from "../lib/helpers.js";
import { pool } from "../database.js";

export const renderSignUp = (req, res) => res.render("auth/signup");

export const renderInicioLinks = (req, res) => res.render("links/InicioLinks")

// Función para verificar y crear la tabla roles si no existe
const ensureRolesTable = async () => {
  try {
    // Verificar si la tabla roles existe
    const [tables] = await pool.query(
      "SHOW TABLES LIKE 'roles'"
    );
    
    if (tables.length === 0) {
      // Crear la tabla roles si no existe
      await pool.query(`
        CREATE TABLE roles (
          id INT(11) NOT NULL AUTO_INCREMENT,
          codRole VARCHAR(15) NOT NULL,
          nombreRol VARCHAR(20) NOT NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id)
        )
      `);
      console.log('Tabla roles creada exitosamente');
    }
  } catch (error) {
    console.error('Error al verificar/crear tabla roles:', error);
    throw error;
  }
};

export const signUp = async (req, res, next) => {
  const { fullname, email, password1, tipoDoc,
    numDoc,
    codCliente,
    codRol,
    codPerfil,
    estado,
    nombreRol
     } = req.body;

  const password = await encryptPassword(password1);

  try {
    // Verificar que la tabla roles existe
    await ensureRolesTable();

    // Iniciar transacción para asegurar consistencia de datos
    await pool.query('START TRANSACTION');

    // 1. Insertar usuario en la tabla users
    const [userResult] = await pool.query("INSERT INTO users SET ? ", {
      fullname,
      email,
      password,
      tipoDoc,
      numDoc,
      codCliente,
      codRol,
      codPerfil,
      estado,
      nombreRol
    });

    // 2. Verificar si el rol ya existe en la tabla roles
    const [existingRole] = await pool.query(
      "SELECT id FROM roles WHERE codRole = ? AND nombreRol = ?",
      [codRol, nombreRol]
    );

    // 3. Si el rol no existe, insertarlo en la tabla roles
    if (existingRole.length === 0) {
      await pool.query(
        "INSERT INTO roles (codRole, nombreRol) VALUES (?, ?)",
        [codRol, nombreRol]
      );
      console.log(`✅ Rol creado exitosamente: ${codRol} - ${nombreRol}`);
    } else {
      console.log(`ℹ️ Rol ya existe: ${codRol} - ${nombreRol}`);
    }

    // Confirmar transacción
    await pool.query('COMMIT');

    console.log(`✅ Usuario creado exitosamente: ${fullname} (ID: ${userResult.insertId})`);

    // Login del usuario
    req.login(
      {
        id: userResult.insertId,
        fullname,
        email,
        password
      },
      (err) => {
        if (err) {
          console.error('Error en login automático:', err);
          return next(err);
        }
        
        // Establecer mensaje de éxito
        req.setFlash("success", `¡Usuario ${fullname} creado exitosamente! Bienvenido al sistema.`);
        
        return res.redirect("links/Inicio");
      }
    );

  } catch (error) {
    // Revertir transacción en caso de error
    await pool.query('ROLLBACK');
    console.error('❌ Error al crear usuario:', error);
    
    // Mostrar mensaje de error específico
    let errorMessage = "Error al crear el usuario. Por favor, inténtalo de nuevo.";
    
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.message.includes('email')) {
        errorMessage = "El correo electrónico ya está registrado.";
      } else if (error.message.includes('numDoc')) {
        errorMessage = "El número de documento ya está registrado.";
      }
    }
    
    await req.setFlash("error", errorMessage);
    return res.redirect("/signup");
  }
};

// Función para listar roles existentes
export const listarRoles = async (req, res) => {
  try {
    const [roles] = await pool.query("SELECT * FROM roles ORDER BY id DESC");
    res.json({
      success: true,
      roles: roles,
      total: roles.length
    });
  } catch (error) {
    console.error('Error al listar roles:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los roles',
      error: error.message
    });
  }
};

// Función para verificar la estructura de la base de datos
export const verificarEstructuraDB = async (req, res) => {
  try {
    // Verificar tabla users
    const [usersStructure] = await pool.query("DESCRIBE users");
    
    // Verificar tabla roles
    const [rolesStructure] = await pool.query("DESCRIBE roles");
    
    // Contar registros
    const [usersCount] = await pool.query("SELECT COUNT(*) as total FROM users");
    const [rolesCount] = await pool.query("SELECT COUNT(*) as total FROM roles");
    
    res.json({
      success: true,
      estructura: {
        users: {
          columnas: usersStructure,
          total_registros: usersCount[0].total
        },
        roles: {
          columnas: rolesStructure,
          total_registros: rolesCount[0].total
        }
      }
    });
  } catch (error) {
    console.error('Error al verificar estructura:', error);
    res.status(500).json({
      success: false,
      message: 'Error al verificar la estructura de la base de datos',
      error: error.message
    });
  }
};

// Renderizar página de recuperación de contraseña
export const renderForgotPassword = (req, res) => {
  // Verificar si hay un usuario en sesión para mostrar el paso 2
  const resetUser = req.session.resetUser;
  
  if (resetUser) {
    res.render("auth/forgot-password", {
      user: resetUser,
      step: 2,
      messages: {
        success: `Usuario verificado: ${resetUser.fullname}`
      }
    });
  } else {
    res.render("auth/forgot-password", {
      step: 1
    });
  }
};

// Verificar usuario por email
export const verifyUser = async (req, res) => {
  const { email } = req.body;

  try {
    // Buscar usuario por email
    const [users] = await pool.query(
      "SELECT id, fullname, email FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      await req.setFlash("error", "No se encontró un usuario con ese correo electrónico.");
      return res.redirect("/forgot-password");
    }

    const user = users[0];
    
    // Guardar información del usuario en la sesión para el siguiente paso
    req.session.resetUser = {
      id: user.id,
      fullname: user.fullname,
      email: user.email
    };

    // Renderizar la vista con los datos del usuario
    res.render("auth/forgot-password", {
      user: user,
      step: 2,
      messages: {
        success: `Usuario verificado: ${user.fullname}`
      }
    });

  } catch (error) {
    console.error('Error al verificar usuario:', error);
    await req.setFlash("error", "Error al verificar el usuario. Por favor, inténtalo de nuevo.");
    return res.redirect("/forgot-password");
  }
};

// Resetear contraseña
export const resetPassword = async (req, res) => {
  const { email, newPassword, confirmPassword } = req.body;

  try {
    // Validar que las contraseñas coincidan
    if (newPassword !== confirmPassword) {
      await req.setFlash("error", "Las contraseñas no coinciden.");
      return res.redirect("/forgot-password");
    }

    // Validar longitud mínima
    if (newPassword.length < 6) {
      await req.setFlash("error", "La contraseña debe tener al menos 6 caracteres.");
      return res.redirect("/forgot-password");
    }

    // Verificar que el usuario existe
    const [users] = await pool.query(
      "SELECT id, fullname FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      await req.setFlash("error", "Usuario no encontrado.");
      return res.redirect("/forgot-password");
    }

    const user = users[0];

    // Encriptar nueva contraseña
    const hashedPassword = await encryptPassword(newPassword);

    // Actualizar contraseña en la base de datos
    await pool.query(
      "UPDATE users SET password = ? WHERE email = ?",
      [hashedPassword, email]
    );

    console.log(`✅ Contraseña actualizada exitosamente para: ${user.fullname} (${email})`);

    // Limpiar sesión de reset
    delete req.session.resetUser;

    // Mensaje de éxito y redirección al login
    await req.setFlash("success", `Contraseña actualizada exitosamente para ${user.fullname}. Ya puedes iniciar sesión con tu nueva contraseña.`);
    return res.redirect("/signin");

  } catch (error) {
    console.error('Error al resetear contraseña:', error);
    await req.setFlash("error", "Error al actualizar la contraseña. Por favor, inténtalo de nuevo.");
    return res.redirect("/forgot-password");
  }
};

export const renderSignIn = (req, res) => {
  res.render("auth/signin");
};



export const signIn = passport.authenticate("local.signin", {
  successRedirect: "/links/Inicio",
  failureRedirect: "/signin",
  passReqToCallback: true,
  failureFlash: true,
});

export const logout = (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/signin");
  });

  
  

};
