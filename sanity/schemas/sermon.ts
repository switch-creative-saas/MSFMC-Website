import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'sermon',
  title: 'Sermons',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Sermon Title', type: 'string' }),
    defineField({ name: 'preacher', title: 'Preacher Name', type: 'string' }),
    defineField({ name: 'series', title: 'Sermon Series (optional)', type: 'string' }),
    defineField({ name: 'date', title: 'Date Preached', type: 'date' }),
    defineField({ name: 'youtubeUrl', title: 'YouTube Link', type: 'url' }),
    defineField({ name: 'description', title: 'Description / Summary', type: 'text' }),
    defineField({ name: 'thumbnail', title: 'Thumbnail Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'featured', title: 'Feature on Homepage?', type: 'boolean' }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Sunday Service', 'Wednesday Bible Study', 'Friday Prayer', 'Special Programme', 'Guest Preacher'],
      },
    }),
  ],
})
