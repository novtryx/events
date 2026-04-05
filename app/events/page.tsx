import Container from '@/components/layout/Container'
import HighlightedEvents from '@/components/pages/events/HighlightedEvents'
import FeaturedEventsBanner from '@/components/ui/FeaturedEvents'
import { events } from '@/utils/Arrays'
import React from 'react'

const page = () => {
  const featuredEvents = events.slice(0, 5).map((e, i) => ({
  ...e,
  category: ["Music", "Tech", "Food", "Party", "Business"][i],
}));
  return (
    <Container maxWidth='xl' >
        <FeaturedEventsBanner events={featuredEvents} interval={3000}/>
        <HighlightedEvents/>
    </Container>
  )
}

export default page