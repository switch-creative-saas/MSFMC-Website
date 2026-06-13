import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'gallery',
  title: 'Fellowship Gallery',
  type: 'document',
  fields: [
    defineField({
      name: 'fellowshipName',
      title: 'Fellowship Name',
      type: 'string',
      options: {
        list: [
          'Youth Ministry',
          "Men's Fellowship",
          "Women's Fellowship",
          "Children's Church",
          'Gospel Choir',
          'General Church',
        ],
      },
    }),
    defineField({ name: 'albumTitle', title: 'Album Title', type: 'string' }),
    defineField({ name: 'date', title: 'Date', type: 'date' }),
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
  ],
})
