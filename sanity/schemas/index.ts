import event from './event'
import weeklyActivity from './weeklyActivity'
import testimony from './testimony'
import sermon from './sermon'
import resource from './resource'
import gallery from './gallery'
import ministryPage from './ministryPage'
import heroSlider from './heroSlider'
import aboutPage from './aboutPage'

export const schemaTypes = [
  // Collections (staff add new entries)
  event,
  testimony,
  sermon,
  resource,
  weeklyActivity,
  gallery,
  // Singletons (staff edit existing content in place)
  ministryPage,
  heroSlider,
  aboutPage,
]
