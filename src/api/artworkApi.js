const BASE_URL = "https://api.artic.edu/api/v1/artworks/search"

// Fields we want from the museum API
const FIELDS = [
  "id",
  "title",
  "artist_title",
  "date_display",
  "artwork_type_title",
  "image_id",
  "is_public_domain"
]

// Configure our API request
const params = new URLSearchParams({
  "query[term][is_public_domain]": "true",
  limit: "50",
  fields: FIELDS.join(",")
})

// Export our completed API URL
export const ARTWORK_API_URL = `${BASE_URL}?${params.toString()}`

