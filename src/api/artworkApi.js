// Art Institute of Chicago API

const BASE_URL = "https://api.artic.edu/api/v1/artworks"

const FIELDS = [
  "id",
  "title",
  "artist_title",
  "date_display",
  "artwork_type_title",
  "image_id",
  "is_public_domain"
]

export const ARTWORK_API_URL =
  `${BASE_URL}?limit=20&fields=${FIELDS.join(",")}`