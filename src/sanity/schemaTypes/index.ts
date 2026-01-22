import { type SchemaTypeDefinition } from 'sanity'

import { textosType } from './textosType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [textosType],
}

