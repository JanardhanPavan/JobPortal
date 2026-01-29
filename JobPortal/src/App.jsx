import React from 'react'
import "./component/style/style.css"
import { RouterProvider } from 'react-router-dom'
import routes from './component/routes/routes'

const App = () => {
  return (<>
      <div className="absolute">
          <video autoPlay muted loop>
            <source src="/background.mp4" type="video/mp4"/>
          </video>
      </div>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App