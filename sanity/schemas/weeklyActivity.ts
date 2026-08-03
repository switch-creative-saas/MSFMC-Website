import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'weeklyActivity',
  title: 'Weekly Activities',
  type: 'document',
  fields: [
    defineField({
      name: 'day',
      title: 'Day of Week',
      type: 'string',
      options: {
        list: [
          { title: 'Sunday', value: 'Sunday' },
          { title: 'Monday', value: 'Monday' },
          { title: 'Tuesday', value: 'Tuesday' },
          { title: 'Wednesday', value: 'Wednesday' },
          { title: 'Thursday', value: 'Thursday' },
          { title: 'Friday', value: 'Friday' },
          { title: 'Saturday', value: 'Saturday' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'activityName', title: 'Activity Name', type: 'string' }),
    defineField({ name: 'time', title: 'Time', type: 'string' }),
    defineField({
      name: 'frequency',
      title: 'Frequency Label',
      type: 'string',
      description:
        'e.g. "1st Sunday", "Every Wednesday", "Monthly" — shown as a small badge next to the activity name. Leave blank if weekly.',
    }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'isOnline', title: 'Online Service?', type: 'boolean' }),
  ],
  orderings: [
    {
      title: 'Day of Week (A-Z)',
      name: 'dayAsc',
      by: [{ field: 'day', direction: 'asc' }],
    },
  ],
})
