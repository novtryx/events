import EventGrid from '@/components/layout/EventGrid'
import { events } from '@/utils/Arrays'
import React from 'react'

const HighlightedEvents = () => {
  return (
    <div className='space-y-4'>

      <div className=" px-4 sm:px-0 flex flex-col items-center">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
          Explore events in Nigeria
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Discover what's happening around you
        </p>
      </div>


      <EventGrid events={events} pageSize={6}/>

    </div>
  )
}

export default HighlightedEvents