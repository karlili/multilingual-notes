"use server";
import { User, UserSchema } from "@/domain/User";
import bcrypt from "bcrypt";
import { createSession, deleteSession } from "./session";
import { redirect } from "next/navigation";
import { getUser, insertUser, matchUser } from "@/db/queries";

export async function createUser(formData: FormData) {
  const validationResult = UserSchema.safeParse(formData);
  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error,
    };
  }

  const validUser: User = {
    ...(validationResult.data as User),
    password: await bcrypt.hash(validationResult.data.password, 10),
  };

  try {
    const user = await insertUser(validUser);
    return {
      success: true,
      user,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function authenticateUser(formData: FormData) {
  const validationResult = UserSchema.safeParse(formData);
  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error,
    };
  }

  const validUser: User = {
    ...(validationResult.data as User),
  };

  //check in database to see if the user exists and the password matches
  //assuming this is a valid user
  const foundUser = await getUser(validUser.email, true);

  if (!foundUser) throw new Error("User not found");

  //Try to bcrypt compare
  const match = await bcrypt.compare(validUser.password, foundUser.password!);

  //create session when the user is valid
  if (match) {
    await createSession(foundUser.id!, foundUser.email!);
    return {
      success: true,
      user: validUser,
    };
  } else {
    throw new Error("Wrong User Email Account or Password");
  }
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
