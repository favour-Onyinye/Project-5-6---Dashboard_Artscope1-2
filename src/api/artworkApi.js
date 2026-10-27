const BASE_URL = '/museum-api/api/v1/artworks'

const FIELDS = [
  'id',
  'title',
  'artist_title',
  'date_display',
  'artwork_type_title',
  'image_id',
  'is_public_domain',
  'thumbnail'
]

const params = new URLSearchParams({
  limit: '100',
  fields: FIELDS.join(',')
})

export const ARTWORK_API_URL =
  `${BASE_URL}?${params.toString()}`








