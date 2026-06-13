import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'historyGallery',
  title: 'About / History Gallery',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Gallery Section Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description (optional)', type: 'text' }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', title: 'Caption (optional)', type: 'string' }],
        },
      ],
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
})
