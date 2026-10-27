const BASE_URL = '/museum-api/api/v1/artworks/search'

const FIELDS = [
  'id',
  'title',
  'artist_title',
  'date_display',
  'artwork_type_title',
  'image_id',
  'is_public_domain',
  'thumbnail',
]
const params = new URLSearchParams({
  'query[term][is_public_domain]': 'true',
  limit: '30',
  fields: FIELDS.join(','),
})

export const ARTWORK_API_URL =
  `${BASE_URL}?${params.toString()}`







