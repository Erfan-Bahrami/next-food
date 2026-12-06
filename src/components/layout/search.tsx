import React from 'react'

function search() {
  return (
    <>
      <div id="searchOv">
      <button className="sovclose" id="searchClose">
        <i className="fas fa-times"></i>
      </button>

      <div className="sovbox">
        <h4>What are you craving today?</h4>

        <div className="sovinput">
          <input
            type="text"
            id="searchInput"
            placeholder="Search burgers, pizza, chicken..."
            autoComplete="off"
          />
          <button>
            <i className="fas fa-search"></i>
          </button>
        </div>

        {/* دسته‌بندی‌ها داخل جعبه جستجو */}
        <div className="sovcats">
          <div className="sovcat active" data-cat="all">
            <img src="img/menu/1.jpg" alt="" />
            All Items
          </div>
          <div className="sovcat" data-cat="burgers">
            <img src="img/menu/1.jpg" alt="" />
            Burgers
          </div>
          <div className="sovcat" data-cat="pizza">
            <img src="img/menu/2.jpg" alt="" />
            Pizza
          </div>
          <div className="sovcat" data-cat="chicken">
            <img src="img/menu/3.jpg" alt="" />
            Chicken
          </div>
          <div className="sovcat" data-cat="wraps">
            <img src="img/menu/4.jpg" alt="" />
            Wraps
          </div>
          <div className="sovcat" data-cat="pasta">
            <img src="img/menu/5.jpg" alt="" />
            Pasta
          </div>
          <div className="sovcat" data-cat="desserts">
            <img src="img/menu/6.jpg" alt="" />
            Desserts
          </div>
        </div>

        <div className="sovtrend">
          <p>
            <i
              className="fas fa-fire me-1"
              style={{ color: "var(--secondary)" }}
            ></i>
            Trending Searches
          </p>
          <span className="ttag">Smash Burger</span>
          <span className="ttag">Nashville Chicken</span>
          <span className="ttag">Truffle Pizza</span>
          <span className="ttag">Lava Cake</span>
          <span className="ttag">Loaded Fries</span>
          <span className="ttag">Mango Shake</span>
        </div>
      </div>
    </div>
    </>
  )
}

export default search