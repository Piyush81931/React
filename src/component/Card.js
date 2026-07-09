const Card = props => {
  const {
    name,
    cuisines,
    rating,
    deliveryTime,
    priceForTwo,
    logoImage,
    featuredDish
  } = props.resData
  const { min, max, unit } = deliveryTime
  const { image } = featuredDish

  return (
    <div className='card'>
      <img className='food-img' alt={name} src={image} />
      <div className='info-container'>
        <h4>{name}</h4>
        <h5>{cuisines.join(', ')}</h5>
        <p>
          {min}-{max} {unit}
        </p>
        <p> {rating} ⭐</p>
        <p>₹{priceForTwo / 100} for two</p>
      </div>
    </div>
  )
}
export default Card
