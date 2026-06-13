import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'testimony',
  title: 'Testimonies',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Full Name', type: 'string' }),
    defineField({ name: 'title', title: 'Testimony Title', type: 'string' }),
    defineField({ name: 'story', title: 'Testimony Story', type: 'text' }),
    defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'date', title: 'Date', type: 'date' }),
    defineField({ name: 'approved', title: 'Approved to Show on Site', type: 'boolean' }),
  ],
})
