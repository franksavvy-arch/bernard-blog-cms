export default {
  name: 'blog',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { 
      name: 'title', 
      title: 'Title', 
      type: 'string',
      validation: Rule => Rule.required()
    },
    { 
      name: 'slug', 
      title: 'Slug', 
      type: 'slug', 
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    },
    { 
      name: 'excerpt', 
      title: 'Excerpt', 
      type: 'text',
      validation: Rule => Rule.required().max(500)
    },
    { 
      name: 'category', 
      title: 'Category', 
      type: 'string',
      options: {
        list: [
          { title: 'Spirit-led Growth', value: 'Spirit-led Growth' },
          { title: 'Mindset Coaching', value: 'Mindset Coaching' },
          { title: 'Personal Growth', value: 'Personal Growth' },
          { title: 'Faith & Business', value: 'Faith & Business' },
          { title: 'Spiritual Practices', value: 'Spiritual Practices' },
          { title: 'Leadership', value: 'Leadership' },
          { title: 'Mental Wellness', value: 'Mental Wellness' }
        ]
      }
    },
    { 
      name: 'date', 
      title: 'Date', 
      type: 'datetime',
      validation: Rule => Rule.required()
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for SEO and accessibility.',
          validation: Rule => Rule.required()
        }
      ],
      validation: Rule => Rule.required()
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block'
        }
      ]
    },
    {
      name: 'isFeatured',
      title: 'Featured Post?',
      type: 'boolean',
      initialValue: false
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      subtitle: 'category'
    }
  }
}