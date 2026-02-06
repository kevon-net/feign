/**
 * @template-source next-template
 * @template-sync auto
 * @description This file originates from the base template repository.
 * Do not modify unless you intend to backport changes to the template.
 */

import { API_URL } from '@repo/constants/paths';
import { HEADERS } from '@repo/constants/other';
import {
  RecipientCreate,
  RecipientGet,
  RecipientUpdate,
} from '@repo/types/models/recipient';

const baseRequestUrl = `${API_URL}/recipients`;

export const recipientsGet = async () => {
  try {
    const request = new Request(baseRequestUrl, {
      method: 'GET',
      headers: HEADERS.WITHOUT_BODY,
    });

    const response = await fetch(request);

    const result = await response.json();

    return result;
  } catch (error) {
    console.error('---> handler error - (get recipients):', error);
    throw error;
  }
};

let currentController: AbortController | null = null;

export const recipientsUpdate = async (
  recipients: RecipientGet[],
  deletedIds?: string[]
) => {
  // Cancel previous request if still in-flight
  if (currentController) currentController.abort();

  // New controller for this request
  currentController = new AbortController();

  try {
    const request = new Request(baseRequestUrl, {
      method: 'PUT',
      headers: HEADERS.WITH_BODY,
      body: JSON.stringify({ recipients, deletedIds }),
    });

    const response = await fetch(request);

    if (!response.ok) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }

    const result = await response.json();

    return result;
  } catch (error) {
    console.error('---> handler error - (update recipients):', error);
    throw error;
  } finally {
    // Clear controller once done (important for GC)
    currentController = null;
  }
};

export const recipientGet = async (params: { recipientId: string }) => {
  try {
    const request = new Request(`${baseRequestUrl}/${params.recipientId}`, {
      method: 'GET',
      headers: HEADERS.WITHOUT_BODY,
    });

    const response = await fetch(request);

    const result = await response.json();

    return result;
  } catch (error) {
    console.error('---> handler error - (get recipient):', error);
    throw error;
  }
};

export const recipientCreate = async (recipient: RecipientCreate) => {
  try {
    const request = new Request(`${baseRequestUrl}/create`, {
      method: 'POST',
      headers: HEADERS.WITH_BODY,
      body: JSON.stringify(recipient),
    });

    const response = await fetch(request);

    return response;
  } catch (error) {
    console.error('---> handler error - (create recipient):', error);
    throw error;
  }
};

export const recipientUpdate = async (recipient: RecipientUpdate) => {
  try {
    const request = new Request(`${baseRequestUrl}/${recipient.id}`, {
      method: 'PUT',
      headers: HEADERS.WITH_BODY,
      body: JSON.stringify(recipient),
    });

    const response = await fetch(request);

    return response;
  } catch (error) {
    console.error('---> handler error - (update recipient):', error);
    throw error;
  }
};

export const recipientDelete = async (recipientId: string) => {
  try {
    const request = new Request(`${baseRequestUrl}/${recipientId}`, {
      method: 'DELETE',
      headers: HEADERS.WITHOUT_BODY,
    });

    const response = await fetch(request);

    return response;
  } catch (error) {
    console.error('---> handler error - (delete recipient):', error);
    throw error;
  }
};
