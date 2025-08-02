import { GiHamburger } from "react-icons/gi";
import { FaPizzaSlice } from "react-icons/fa6";
import { IoFastFoodOutline } from "react-icons/io5";
import { PiBowlFood } from "react-icons/pi";
import { IoRestaurantOutline } from "react-icons/io5";
import Burger1 from "./assets/burger1.png";

export const categoryData = [
  {
    type: "Burger",
    icon: GiHamburger,
    items: [
      { img: Burger1, name: "Cheeseburger With Salad", price: "$18.00" },
      { img: Burger1, name: "Beef Burger", price: "$15.00" },
      { img: Burger1, name: "Royel Cheeseburger", price: "$16.00" },
      { img: Burger1, name: "Black Gambugrer", price: "$14.00" },
      { img: Burger1, name: "Chicken Burger", price: "$15.00" },
    ],
  },
  {
    type: "Pizza",
    icon: FaPizzaSlice,
    items: [],
  },
  {
    type: "Sandwich",
    icon: IoFastFoodOutline,
    items: [],
  },
  {
    type: "Asian Food",
    icon: PiBowlFood,
    items: [],
  },
  {
    type: "Set Menu",
    icon: IoRestaurantOutline,
    items: [],
  },
];
