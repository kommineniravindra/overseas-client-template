import React from 'react'
import Landing from '../HomeUI/Landing'
import Stats from '../HomeUI/Stats'
import ServicesOverview from '../HomeUI/ServicesOverview'
import Destinations from '../HomeUI/Destinations'
import Welcome from '../HomeUI/Welcome'

function Home() {
  return (
    <>
      <Landing />
      <div className="home-stats-wrapper">
        <Stats />
      </div>
      <Welcome/>
      {/* <ServicesOverview /> */}
      <Destinations />
    </>
  )
}

export default Home
