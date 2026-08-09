// Every photo in the collection lives here as data, not markup.
// Adding a photo = adding an object. The gallery, filters, counts,
// and lightbox all render from this array — nothing is hand-typed twice.

export const PHILES = {
  beach:    { name: 'Thalassophile', label: 'Beach',    definition: 'one drawn to open water' },
  mountain: { name: 'Oreophile',     label: 'Mountain', definition: 'one drawn to elevation' },
  forest:   { name: 'Dendrophile',   label: 'Forest',   definition: 'one drawn to trees' },
  city:     { name: 'Urbanophile',   label: 'City',     definition: 'one drawn to the built city' },
};

export const PHOTOS = [
  { id: 'beach-1', category: 'beach', title: 'Golden Hour Pause', text: 'Where the tide writes and erases', alt: 'Straw hat, sunglasses and a striped towel laid out on the sand at sunset' },
  { id: 'beach-2', category: 'beach', title: 'Balcony Breakfast', text: 'Coffee, citrus, and a view worth waking for', alt: 'Breakfast table on a seaside balcony overlooking sparkling water' },
  { id: 'beach-3', category: 'beach', title: 'The Quiet Cove', text: 'Sandals off, sailboats drifting home', alt: 'Tropical cove with palm trees, sailboats and a woven beach bag at sunset' },
  { id: 'beach-4', category: 'beach', title: 'Turquoise Blur', text: 'The moment before you remember the camera', alt: 'Soft focus tropical shoreline with palm trees and turquoise water' },
  { id: 'beach-5', category: 'beach', title: 'Last Light, Overwater', text: 'The horizon keeps the best colour for last', alt: 'Overwater bungalows along a white sand beach at golden sunset' },

  { id: 'mountain-1', category: 'mountain', title: 'Stone Against Sky', text: 'A summit that earns every switchback', alt: 'Sharp dolomite peak rising above green alpine slopes and cloud' },
  { id: 'mountain-2', category: 'mountain', title: 'Valley Road, After Rain', text: 'Waterfalls for company all the way down', alt: 'Wet mountain road leading toward a village beneath waterfalls' },
  { id: 'mountain-3', category: 'mountain', title: 'Autumn Below Snowline', text: 'Two seasons sharing one view', alt: 'Snow capped mountain above an autumn lakeside village' },
  { id: 'mountain-4', category: 'mountain', title: 'The Long Way Up', text: 'Every curve trades a little more sky', alt: 'Winding mountain highway cutting through green peaks under a bright sky' },
  { id: 'mountain-5', category: 'mountain', title: 'Where the Fog Starts', text: 'The road that disappears before it ends', alt: 'Empty road disappearing into misty forested mountains' },

  { id: 'forest-1', category: 'forest', title: 'Uninvited Guests', text: 'The waterfall was there first', alt: 'Deer drinking from a stream beneath a forest waterfall' },
  { id: 'forest-2', category: 'forest', title: 'Morning Light, Tall Trees', text: 'Every trunk a column, every gap a window', alt: 'Tall sunlit trees with a soft path through green forest' },
  { id: 'forest-3', category: 'forest', title: 'Moss and Meltwater', text: "The forest's own quiet conversation", alt: 'Mossy stream cascading through a lush green forest' },
  { id: 'forest-4', category: 'forest', title: 'Blue Hour, Pines', text: 'The trail keeps its secrets after dark', alt: 'Dark misty pine forest path at dusk' },
  { id: 'forest-5', category: 'forest', title: 'A Bench, Well Placed', text: 'Fallen leaves keeping the seat warm', alt: 'Tree lined park path with a wooden bench covered in fallen leaves' },

  { id: 'city-1', category: 'city', title: 'Midday Avenue', text: 'A skyline that never quite holds still', alt: 'Wide city avenue lined with high-rise buildings under a blue sky' },
  { id: 'city-2', category: 'city', title: 'Pastel Alley', text: 'Lanterns waiting for the evening shift', alt: 'Pastel colored street lined with lanterns and potted plants' },
  { id: 'city-3', category: 'city', title: 'Bloom Street', text: 'Every windowsill entered the same contest', alt: 'Cobblestone street lined with flower-covered pastel houses' },
  { id: 'city-4', category: 'city', title: 'Downhill to the Water', text: 'Every street here ends at the horizon', alt: 'Coastal town street sloping down toward turquoise sea and small islands' },
  { id: 'city-5', category: 'city', title: 'Promenade Lunch Rush', text: 'Umbrellas doing the only work that matters', alt: 'Lakeside promenade lined with orange umbrellas and outdoor cafes' },
].map((photo, i) => ({
  ...photo,
  num: String(i + 1).padStart(3, '0'),
  // srcset paths — generated at three widths so phones don't download
  // the same bytes as a 27" monitor. See scripts/resize-images.md.
  src420:  `/images/${photo.id}-420.jpg`,
  src800:  `/images/${photo.id}-800.jpg`,
  src1200: `/images/${photo.id}-1200.jpg`,
  full:    `/images/${photo.id}-full.jpg`,
  fallback: `/images/${photo.id}-800.jpg`,
}));

// One representative, wide-feeling shot per phile for the hero backdrop.
export const HERO_SLIDES = [
  { id: 'beach-5',    category: 'beach' },
  { id: 'mountain-1', category: 'mountain' },
  { id: 'forest-2',   category: 'forest' },
  { id: 'city-4',     category: 'city' },
].map(s => ({ ...s, src: `/images/${s.id}-1200.jpg` }));
