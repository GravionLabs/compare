import { slug } from './slug.mjs';

export const slugPath = (parts) => parts.map(slug).join('/');
