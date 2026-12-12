import { Injectable } from '@angular/core';
// The buildfree package has no type information, so tell TypeScript to let this line through
// @ts-ignore
import { BuildFree } from 'buildfree';

// 1. PASTE YOUR TWO VALUES HERE ------------------------------
const API_KEY = 'cms_live_paste-your-api-key-here';
const PROJECT = 'your-project-slug';
// -------------------------------------------------------------

// One entry of a collection: { recordId, data: { name, price, ... }, media: [{ url }] }
export interface Entry {
  recordId: string;
  data: Record<string, any>;
  media?: { url: string }[];
}

@Injectable({ providedIn: 'root' })
export class BuildFreeService {
  private buildfree = new BuildFree({ apiKey: API_KEY });

  // The products collection
  products(): Promise<{ data: Entry[] }> {
    return this.buildfree.getRecords({ projectSlug: PROJECT, collectionSlug: 'products' });
  }

  // The contact form
  sendContact(fields: Record<string, unknown>): Promise<{ success: boolean; message?: string }> {
    return this.buildfree.submitForm({ projectSlug: PROJECT, formSlug: 'contact-form', data: fields });
  }
}
