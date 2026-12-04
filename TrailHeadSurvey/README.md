# WildlifeSurveyPlatform

## Trail sighting logs

Run [the trail ID migration](../supabase/migrations/20261203000000_add_sighting_trail_id.sql) in the Supabase SQL Editor before deploying this version. Each survey saves the trail's ID with its sightings. Older sightings without a trail ID stay in the database and won't appear in any trail log.
