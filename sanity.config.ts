import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { type SchemaTypeDefinition } from 'sanity'
import { schemaTypes } from './sanity/schemas'
import { Iframe } from 'sanity-plugin-iframe-pane'

const singletonTypes = ['heroSlider', 'aboutPage']
const protectedTypes = [...singletonTypes, 'ministryPage']

export default defineConfig({
  name: 'mountain-of-solution',
  title: 'Mountain of Solution CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Hero Slider')
              .id('heroSlider')
              .child(S.document().schemaType('heroSlider').documentId('heroSlider')),
            S.listItem()
              .title('About Page')
              .id('aboutPage')
              .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
            S.divider(),
            S.listItem()
              .title('Ministry Pages')
              .child(
                S.list()
                  .title('Select a Fellowship to Edit')
                  .items([
                    S.listItem()
                      .title('Youth Fellowship')
                      .child(S.document().schemaType('ministryPage').documentId('ministryPage-youth')),
                    S.listItem()
                      .title("Men's Fellowship")
                      .child(S.document().schemaType('ministryPage').documentId('ministryPage-men')),
                    S.listItem()
                      .title('Virtuous Women Fellowship')
                      .child(S.document().schemaType('ministryPage').documentId('ministryPage-women')),
                    S.listItem()
                      .title("Children's Church")
                      .child(S.document().schemaType('ministryPage').documentId('ministryPage-children')),
                    S.listItem()
                      .title('Gospel Choir')
                      .child(S.document().schemaType('ministryPage').documentId('ministryPage-choir')),
                  ]),
              ),
            S.divider(),
            S.documentTypeListItem('event').title('Events'),
            S.documentTypeListItem('sermon').title('Sermons'),
            S.documentTypeListItem('testimony').title('Testimonies'),
            S.documentTypeListItem('resource').title('Resources'),
            S.documentTypeListItem('weeklyActivity').title('Weekly Activities'),
            S.documentTypeListItem('gallery').title('Fellowship Gallery'),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes as SchemaTypeDefinition[] },
  document: {
    actions: (prev, context) => {
      if (protectedTypes.includes(context.schemaType)) {
        return prev.filter(({ action }) => action !== 'delete' && action !== 'duplicate')
      }

      return prev
    },
  },
})

void Iframe
