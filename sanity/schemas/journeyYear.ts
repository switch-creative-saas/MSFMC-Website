import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'journeyYear',
  title: 'Journey Through the Years',
  type: 'document',
  fields: [
    defineField({ name: 'year', title: 'Year', type: 'number' }),
    defineField({ name: 'title', title: 'Milestone Title', type: 'string' }),
    defineField({ name: 'description', title: 'What happened this year', type: 'text' }),
    defineField({
      name: 'photos',
      title: 'Photos from this year',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', title: 'Caption (optional)', type: 'string' }],
        },
      ],
    }),
    defineField({ name: 'highlight', title: 'Mark as major milestone?', type: 'boolean' }),
  ],
  orderings: [
    {
      title: 'Year, Oldest First',
      name: 'yearAsc',
      by: [{ field: 'year', direction: 'asc' }],
    },
  ],
})
