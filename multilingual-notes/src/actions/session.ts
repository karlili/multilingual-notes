import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { redirect } from "next/navigation";

// import { SessionPayload } from '@/app/lib/definitions'

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export async function encrypt(payload: Record<string, unknown>) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);
}

export async function decrypt(session: string) {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.log("Failed to verify session");
  }
}

const getExpiryDurationFromNow = () =>
  new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now

//Create the session when the user is authenticated
export async function createSession(userId: string, userEmail: string) {
  console.log("createSession", userId, userEmail);
  const expiresAt = getExpiryDurationFromNow();
  const session = await encrypt({ userId, userEmail, expiresAt });
  const cookieStore = await cookies();

  cookieStore.set("session", session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}

//Keep the session updated when the user is still active
export async function updateSession() {
  const session = (await cookies()).get("session")?.value;

  if (!session) {
    return;
  }

  const payload = await decrypt(session);
  if (!payload) {
    return;
  }

  const expires = getExpiryDurationFromNow();

  const cookieStore = await cookies();
  cookieStore.set("session", session, {
    httpOnly: true,
    secure: true,
    expires: expires,
    sameSite: "lax",
    path: "/",
  });
}

//Removing the session when the user is logged out
export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

export const verifySession = async () => {
  const cookie = (await cookies()).get("session")?.value;

  if (!cookie) {
    return { isAuth: false };
  }

  const session = await decrypt(cookie!);

  if (!session) {
    return { isAuth: false };
  }

  return { isAuth: true, userEmail: session.userEmail, userId: session.userId };
};
