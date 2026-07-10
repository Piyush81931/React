import Card from './Card'
import restList from '../../util.js'
import { useState } from '../../node_modules/react'

const Body = () => {
  const [filterdList, setFilterdList] = useState(restList)
  const arr = useState(restList)
  console.log(arr)
  const filterData = () => {
    setFilterdList(filterdList.filter(list => list.rating > 4))
  }
  return (
    <div className='res-container'>
      <div className='btn-div'>
        <button onClick={filterData} className='filterd-btn'>
          Top Rated Restaurant
        </button>
      </div>
      <div className='card-container'>
        {filterdList.map(restaurant => (
          <Card key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  )
}
export default Body
