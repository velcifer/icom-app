import { z } from "zod";

export const signupSchema = z
  .object({
    fullname: z
      .string({
        required_error: "El nombre completo es requerido",
      })
      .min(3, {
        message: "El nombre debe tener al menos 3 caracteres",
      }),
    email: z
      .string({
        required_error: "El correo electrónico es requerido",
      })
      .email({
        message: "El correo electrónico no es válido",
      }),
    password1: z
      .string({
        required_error: "La contraseña es requerida",
      })
      .min(6, {
        message: "La contraseña debe tener al menos 6 caracteres",
      }),
    password2: z.string({
      required_error: "La confirmación de contraseña es requerida",
    }),
    tipoDoc: z
      .string({
        required_error: "El tipo de documento es requerido",
      })
      .min(1, {
        message: "Debe seleccionar un tipo de documento",
      }),
    numDoc: z
      .string({
        required_error: "El número de documento es requerido",
      })
      .min(1, {
        message: "El número de documento es requerido",
      }),
    codCliente: z
      .string({
        required_error: "El código de cliente es requerido",
      })
      .min(1, {
        message: "El código de cliente es requerido",
      }),
    codRol: z
      .string({
        required_error: "El código de rol es requerido",
      })
      .min(1, {
        message: "El código de rol es requerido",
      }),
    codPerfil: z
      .string({
        required_error: "El código de perfil es requerido",
      })
      .min(1, {
        message: "El código de perfil es requerido",
      }),
    estado: z
      .string({
        required_error: "El estado es requerido",
      })
      .min(1, {
        message: "Debe seleccionar un estado",
      }),
    nombreRol: z
      .string({
        required_error: "El nombre del rol es requerido",
      })
      .min(1, {
        message: "El nombre del rol es requerido",
      }),
  })
  .refine((data) => data.password1 === data.password2, {
    message: "Las contraseñas no coinciden",
    path: ["password2"],
  });

export const signinSchema = z.object({
  email: z
    .string({
      required_error: "El correo electrónico es requerido",
    })
    .email({
      message: "El correo electrónico no es válido",
    }),
  password: z
    .string({
      required_error: "La contraseña es requerida",
    })
    .min(6, {
      message: "La contraseña debe tener al menos 6 caracteres",
    }),
});

// Esquema para verificar usuario (forgot password)
export const verifyUserSchema = z.object({
  email: z
    .string({
      required_error: "El correo electrónico es requerido",
    })
    .email({
      message: "El correo electrónico no es válido",
    }),
});

// Esquema para resetear contraseña
export const resetPasswordSchema = z
  .object({
    email: z
      .string({
        required_error: "El correo electrónico es requerido",
      })
      .email({
        message: "El correo electrónico no es válido",
      }),
    newPassword: z
      .string({
        required_error: "La nueva contraseña es requerida",
      })
      .min(6, {
        message: "La contraseña debe tener al menos 6 caracteres",
      }),
    confirmPassword: z
      .string({
        required_error: "La confirmación de contraseña es requerida",
      }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
