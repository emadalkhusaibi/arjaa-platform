# Globe geography

- Country and territory polygons: Natural Earth, 1:50m Admin 0, local source `work/moheri/world.geojson`.
- Lakes and reservoirs: Natural Earth, 1:50m Lakes + Reservoirs, 412 features. Downloaded 28 September 2026 from https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_lakes.geojson
- Source descriptions: https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/ and https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-lakes-reservoirs/
- Data use: public domain, https://www.naturalearthdata.com/about/terms-of-use/

Textures use an equirectangular projection and are mapped to a geographic sphere at runtime. Inland water is removed from the country mask. Neighbouring countries receive different tonal classes; gold identifies a destination present in the study guide, not programme approval. Small islands retain enlarged interaction targets without altering their source polygons. Labels yield to one another to avoid overlap and disappear behind the horizon. Natural Earth's boundary conventions are preserved.
