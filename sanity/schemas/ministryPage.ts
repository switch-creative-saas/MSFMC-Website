import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'ministryPage',
  title: 'Ministry Pages',
  type: 'document',
  fields: [
    defineField({
      name: 'fellowship',
      title: 'Fellowship Name',
      type: 'string',
      readOnly: true,
      options: {
        list: [
          { title: "Youth Fellowship", value: "youth" },
          { title: "Men's Fellowship", value: "men" },
          { title: "Virtuous Women Fellowship", value: "women" },
          { title: "Children's Church", value: "children" },
          { title: "Gospel Choir", value: "choir" },
        ],
      },
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Fellowship Image',
      type: 'image',
      options: { hotspot: true },
      description: 'This replaces the current fellowship photo shown on the site',
    }),
    defineField({
      name: 'bannerImage',
      title: 'Banner/Header Image',
      type: 'image',
      options: { hotspot: true },
      description: 'The large image shown at the top of the fellowship page',
    }),
    defineField({
      name: 'description',
      title: 'Fellowship Description',
      type: 'text',
      description: 'The main description shown on the fellowship page',
    }),
    defineField({ name: 'meetingDay', title: 'Meeting Day', type: 'string' }),
    defineField({ name: 'meetingTime', title: 'Meeting Time', type: 'string' }),
    defineField({ name: 'leader', title: 'Fellowship Leader Name', type: 'string' }),
    defineField({
      name: 'leaderImage',
      title: 'Fellowship Leader Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'galleryImages',
      title: 'Fellowship Gallery Images',
      type: 'array',
      description: 'Replace or reorder these photos anytime',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'fellowship', media: 'mainImage' },
    prepare({ title, media }: Record<string, any>) {
      const labels: Record<string, string> = {
        youth: "Youth Fellowship",
        men: "Men's Fellowship",
        women: "Virtuous Women Fellowship",
        children: "Children's Church",
        choir: "Gospel Choir",
      }
      return { title: labels[title] || title, media }
    },
  },
})
