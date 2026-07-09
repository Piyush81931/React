const Header = () => {
  return (
    <div className='header'>
      <div className='img-container'>
        <img
          className='image'
          alt='logo-image'
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJB9cA1z7z_l3YJCiJnFB5wJRpb4o-qHe-tgGbhxb-Y2hQJlCtboH5ryE&s=10'
        />
      </div>
      <div className='list-container'>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}
export default Header
