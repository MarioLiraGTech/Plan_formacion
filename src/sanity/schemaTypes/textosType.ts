import { DocumentTextIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const textosType = defineType({
    name: 'textos',
    title: 'Textos',
    type: 'document',
    icon: DocumentTextIcon,
    fields: [
        defineField({
            name: 'keyword',
            type: 'string',
        }),
        defineField({
            name: 'descripcion',
            type: 'string',
        }),
    ]
})
