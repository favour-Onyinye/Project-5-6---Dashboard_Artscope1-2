
const BASE_URL = 'https://api.artic.edu/api/v1/artworks/search'

const FIELDS = [
  'id',
  'title',
  'artist_title',
  'date_display',
  'artwork_type_title',
  'image_id',
  'is_public_domain'
]

const params = new URLSearchParams({
  'query[term][is_public_domain]': 'true',
  limit: '100',
  fields: FIELDS.join(',')
})

export const ARTWORK_API_URL =
  `${BASE_URL}?${params.toString()}`





