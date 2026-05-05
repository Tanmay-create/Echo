import React from 'react'

const Welcome = () => {
  return (
     <div className=" flex-1 flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            Echo
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome to Echo — where conversations feel natural,
            private, and effortless.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Select a chat to start messaging.
          </p>
        </div>
      </div>
  )
}

export default Welcome
