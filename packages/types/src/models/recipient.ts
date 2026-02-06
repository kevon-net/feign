import { Prisma, Recipient } from '@repo/db/generated/prisma/client.js';

// Type for creating a item (without id and relations)
export type RecipientCreate = Prisma.RecipientCreateInput;

// Type for updating a item (all fields optional except id)
export type RecipientUpdate = Prisma.RecipientUpdateInput;

// Type for default item (with id and no relations)
export type RecipientGet = Recipient;
