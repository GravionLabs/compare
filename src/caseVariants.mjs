import { camelCase } from './camelCase.mjs';
import { snakeCase } from './snakeCase.mjs';

export const caseVariants = (text) => ({
  camel: camelCase(text),
  snake: snakeCase(text),
});
