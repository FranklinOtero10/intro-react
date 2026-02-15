import React, { useEffect, useState } from 'react'

const Api = () => {

    const [data, setData] = useState("")

    const getData = async () => {
        try {
            const response = await fetch('https://api.sampleapis.com/beers/ale');
            const json = await response.json();
            setData(json);
        } catch (error) {
            setData(error.message);
        }
    }

    useEffect(()=> {
        getData()
    }, [])

  return (
    <pre>
      {JSON.stringify(data, null, 2)}
    </pre>
  )
}

export default Api
