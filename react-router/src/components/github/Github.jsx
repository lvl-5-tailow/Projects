import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

  return (

    <div 
    className='text-center m-4 p-4 text-3xl bg-gray-600 text-white'
    >Github Followers : {data.followers}
    <img src={data.avatar_url} alt="Git picture" width={200}/> 
    </div>
  )
}

export default Github

export const githubLoader = async () => {
    const response = await fetch('https://api.github.com/users/lvl-5-tailow');
    return response.json();
}