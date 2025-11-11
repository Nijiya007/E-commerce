import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../Context/ShopContext";
// import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import Item from "../Components/Item/Item";

export const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
      <div className="shopcategory-banner-container">
        <img className="shopcategory-banner" src={props.banner} alt="" />
      </div>

      <div className="shopcategory-indexSort">
        <p>
          Showing <span>1–12</span> of 36 products
        </p>
        {/* <div className="shopcategory-sort"> */}
          {/* <span>Sort by</span> */}
          {/* <img src={dropdown_icon} alt="Sort" /> */}
        {/* </div> */}
      </div>

      <div className="shopcategory-products">
        {all_product.map((item, i) =>
          props.category === item.category ? (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ) : null
        )}
      </div>
      <div className="shopcategotry-loadmore">
        Explore More
      </div>
    </div>
  );
};
