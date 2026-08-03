import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'heroSlider',
  title: 'Hero Slider',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Internal Label',
      type: 'string',
      initialValue: 'Homepage Hero Slider',
      readOnly: true,
    }),
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      description: 'Add, remove, or replace hero slides. Drag to reorder.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Slide Image',
              type: 'image',
              options: { hotspot: true },
            },
            { name: 'heading', title: 'Heading Text', type: 'string' },
            { name: 'subheading', title: 'Subheading Text', type: 'string' },
            { name: 'buttonText', title: 'Button Text (optional)', type: 'string' },
            { name: 'buttonLink', title: 'Button Link (optional)', type: 'string' },
          ],
          preview: {
            select: { title: 'heading', media: 'image' },
          },
        },
      ],
    }),
  ],
})
