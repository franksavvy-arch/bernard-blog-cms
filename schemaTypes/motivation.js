export default {
  name: 'motivation',
  title: 'Daily Motivation',
  type: 'document',
  fields: [
    {
      name: 'quote',
      title: 'Quote',
      type: 'text',
    },
    {
      name: 'author',
      title: 'Author',
      type: 'string',
      initialValue: 'Bernard Njenga',
      readOnly: true,
    },
    {
      name: 'date',
      title: 'Date',
      type: 'datetime',
    },
  ],
};
