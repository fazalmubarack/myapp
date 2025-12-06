import React from 'react'

const Menu = () => {
  return (
    
       <section className="menu-container">
      <img src={food1} alt="" className="decor-left" />
      <img src={food2} alt="" className="decor-right" />

      <h2 className="section-title">APPETIZERS</h2>

      <div className="menu-list">
        <div className="menu-item">
          <span>FRIED RED SNAPPER BITES</span>
          <span>$18</span>
        </div>
        <p>Juicy Fried Red Snapper served with a house-made Cajun sauce.</p>

        <div className="menu-item">
          <span>CORN RIBS</span>
          <span>$12</span>
        </div>
        <p>Deep fried corn ribs tossed in sweet & spicy seasoning.</p>

        <div className="menu-item">
          <span>LAMB CHOPS</span>
          <span>$26</span>
        </div>
        <p>Grilled lamb chops served with garlic herb butter.</p>

        <div className="menu-item">
          <span>CRAB CAKE</span>
          <span>$24</span>
        </div>
        <p>Blue Crab seasoned, pan seared and served with Cajun remoulade.</p>
      </div>

      <h2 className="section-title">SALADS</h2>

      <img src={salad} className="salad-img" alt="" />

      <div className="menu-list">
        <div className="menu-item">
          <span>HOUSE SALAD</span>
          <span>$6</span>
        </div>

        <div className="menu-item">
          <span>CAESAR SALAD</span>
          <span>$9</span>
        </div>
      </div>
    </section>
      
    
  )
}

export default Menu
