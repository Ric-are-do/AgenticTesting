/** A throwaway account: what the Add User form takes. */
export interface NewUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/** A new user with a unique @example.com email (never a real mailbox). */
export function makeUser(): NewUser {
  const id = `${Date.now()}${Math.floor(Math.random() * 1e6)}`;
  return {
    firstName: 'Qa',
    lastName: `User${id.slice(-6)}`,
    email: `qa.contactlist.${id}@example.com`,
    password: `Pw-${id.slice(-8)}`,
  };
}
