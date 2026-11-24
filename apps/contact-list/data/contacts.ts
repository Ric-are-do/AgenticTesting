/** Every field of the Add / Edit Contact form, keyed by the input's id. */
export interface Contact {
  firstName: string;
  lastName: string;
  birthdate?: string;
  email?: string;
  phone?: string;
  street1?: string;
  street2?: string;
  city?: string;
  stateProvince?: string;
  postalCode?: string;
  country?: string;
}

export const contactFields = [
  'firstName', 'lastName', 'birthdate', 'email', 'phone', 'street1',
  'street2', 'city', 'stateProvince', 'postalCode', 'country',
] as const satisfies readonly (keyof Contact)[];

/** The plan's test contact, every field filled. */
export const annLee: Contact = {
  firstName: 'Ann',
  lastName: 'Lee',
  birthdate: '1990-05-10',
  email: 'ann.lee@example.com',
  phone: '8005551234',
  street1: '1 Main St',
  street2: 'Apt 2',
  city: 'Austin',
  stateProvince: 'TX',
  postalCode: '78701',
  country: 'USA',
};
