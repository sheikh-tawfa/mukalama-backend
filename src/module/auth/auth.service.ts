import { prisma } from "../../lib/prisma.js";
import { supabase } from "../../lib/supabase.js";
import { AppError } from "../../lib/utils/AppError.js";

 interface RegisterInput {
  email: string;
  password: string;
  name: string;
  phone?: string;
  nativeLang: string;
  learningLang: string;
}

 const register = async (input: RegisterInput) =>{
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: {
          name: input.name,
          phone: input.phone,
          nativeLang: input.nativeLang,
          learningLang: input.learningLang,
        },
      },
    });

    if (error || !data.user) {
      throw new AppError(400, error?.message ?? "Registration failed");
    }

    const profile = await prisma.user.upsert({
      where: { id: data.user.id },
      update: {
        name: input.name,
        phone: input.phone,
        nativeLang: input.nativeLang,
        learningLang: input.learningLang,
      },
      create: {
        id: data.user.id,
        email: input.email,
        name: input.name,
        phone: input.phone,
        nativeLang: input.nativeLang,
        learningLang: input.learningLang,
      },
    });

    return {
      user: profile,
      access_token: data.session?.access_token ?? null,
    };
  }


  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session) {
      throw new AppError(401, error?.message ?? "Invalid credentials");
    }

    return {
      user: data.user,
      access_token: data.session.access_token,
    };
  }

export const authService = {
  register,
  login
};