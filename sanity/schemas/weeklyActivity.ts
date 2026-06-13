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
      options: { list: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    }),
    defineField({ name: 'activityName', title: 'Activity Name', type: 'string' }),
    defineField({ name: 'time', title: 'Time', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'isOnline', title: 'Online Service?', type: 'boolean' }),
  ],
})
