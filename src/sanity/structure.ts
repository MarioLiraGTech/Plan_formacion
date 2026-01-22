import type { StructureResolver } from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('LandPage')
    .items([
      S.documentTypeListItem('textos').title('textos'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['textos'].includes(item.getId()!),
      ),
    ])
