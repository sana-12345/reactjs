import React from 'react'

function Card(props) {
  return (
    <div className="max-w-xs mx-auto rounded-md shadow-md bg-black text-gray-100 mt-5">
        <img
          src="https://picsum.photos/301"
          alt=""
          className="object-cover object-center w-full rounded-t-md h-72"
        />

        <div className="flex flex-col justify-between p-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-wide">
             {props.username}
            </h2>

            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            </p>
          </div>

          <button className="w-full p-3 rounded-md bg-gray-800 text-gray-200">
            {props.butclk}
          </button>
        </div>
      </div>
  )
}

export default Card