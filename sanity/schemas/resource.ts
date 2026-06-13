import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'resource',
  title: 'Resources',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Resource Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({
      name: 'type',
      title: 'Resource Type',
      type: 'string',
      options: { list: ['PDF Download', 'YouTube Video', 'Audio Message'] },
    }),
    defineField({ name: 'pdfFile', title: 'PDF File (if PDF)', type: 'file', options: { accept: '.pdf' } }),
    defineField({ name: 'youtubeUrl', title: 'YouTube URL (if Video)', type: 'url' }),
    defineField({ name: 'audioFile', title: 'Audio File (if Audio)', type: 'file', options: { accept: 'audio/*' } }),
    defineField({ name: 'thumbnail', title: 'Thumbnail Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['Devotional', 'Study Guide', 'Prayer Guide', 'Message', 'Teaching', 'Other'] },
    }),
    defineField({ name: 'date', title: 'Date Published', type: 'date' }),
    defineField({ name: 'featured', title: 'Feature on Resources Page?', type: 'boolean' }),
  ],
})
