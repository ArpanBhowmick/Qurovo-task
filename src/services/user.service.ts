import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { User } from "@/types/user";

const filePath = path.join(process.cwd(), "data", "users.json");

// Get all users
async function getUsers(): Promise<User[]> {
  const data = await readFile(filePath, "utf-8");

  return JSON.parse(data);
}

// Find user by email
export async function findUserByEmail(email: string) {
  const users = await getUsers();

  return users.find((user) => user.email === email);
}

// Create user
export async function createUser(user: User) {
  const users = await getUsers();

  users.push(user);

  await writeFile(filePath, JSON.stringify(users, null, 2), "utf-8");

  return user;
}

// Find user by id
export async function findUserById(id: string) {
  const users = await getUsers();

  return users.find((user) => user.id === id);
}

// delete by id

export async function deleteUserById(id: string) {
  const users = await getUsers();

  const updatedUsers = users.filter((user) => user.id !== id);

  await writeFile(
    filePath,
    JSON.stringify(updatedUsers, null, 2),
    "utf-8",
  );
}
