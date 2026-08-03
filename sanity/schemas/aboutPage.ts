import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Internal Label',
      type: 'string',
      initialValue: 'About Page Content',
      readOnly: true,
    }),
    defineField({
      name: 'bannerImage',
      title: 'About Page Banner Image',
      type: 'image',
      options: { hotspot: true },
      description: 'The large image at the top of the About page',
    }),
    defineField({ name: 'missionStatement', title: 'Mission Statement', type: 'text' }),
    defineField({ name: 'visionStatement', title: 'Vision Statement', type: 'text' }),
    defineField({
      name: 'historyText',
      title: 'Church History Text',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'The history/story of the church shown on the About page',
    }),
    defineField({
      name: 'historyImages',
      title: 'History Section Images',
      type: 'array',
      description: 'Replace or add photos shown in the history/about section',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
        },
      ],
    }),
    defineField({
      name: 'pastorImage',
      title: "Pastor's Photo",
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'pastorName', title: "Pastor's Name", type: 'string' }),
    defineField({ name: 'pastorBio', title: "Pastor's Bio", type: 'text' }),
    defineField({
      name: 'journeyYears',
      title: 'Journey Through the Years',
      type: 'array',
      description: 'Each entry is one year in the church timeline. Drag to reorder.',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'year', title: 'Year', type: 'number' },
            { name: 'milestoneTitle', title: 'Milestone Title', type: 'string' },
            { name: 'description', title: 'What happened this year', type: 'text' },
            {
              name: 'photos',
              title: 'Photos from this year',
              type: 'array',
              of: [
                {
                  type: 'image',
                  options: { hotspot: true },
                  fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
                },
              ],
            },
            { name: 'highlight', title: 'Mark as major milestone?', type: 'boolean' },
          ],
          preview: {
            select: { title: 'year', subtitle: 'milestoneTitle' },
          },
        },
      ],
    }),
  ],
})
