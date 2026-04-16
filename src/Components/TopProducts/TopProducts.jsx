import img1 from "../../assets/shirt/shirt.png";
import img2 from "../../assets/shirt/shirt2.png";
import img3 from "../../assets/shirt/shirt3.png";
import { FaStar } from "react-icons/fa";

const ProductData = [
  {
    id: 1,
    img: img1,
    title: "Casual Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.",
  },
  {
    id: 2,
    img: img2,
    title: "Printed Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.",
  },
  {
    id: 3,
    img: img3,
    title: "Women Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.",
  },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div className="dark:bg-gray-900 dark:text-white duration-200">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-left mb-24">
          <p data-aos="fade-up" className="text-small text-primary">
            Top Rated Products For You
          </p>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl font-bold">
            Best Products
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xs text-gray-400">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non atque
            possimus maxime cum reiciendis culpa amet fuga ad!
          </p>
        </div>
        {/* Body Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {ProductData.map((item) => (
            <div
              data-aos="zoom-in"
              key={item.id}
              className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-75">
              {/* Image Section */}
              <div className="h-25">
                <img
                  src={item.img}
                  alt={item.title}
                  className="max-w-35 block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              {/* Details Section */}
              <div className="p-4 text-center">
                {/* Star Rating */}
                <div className="w-full flex items-center justify-center gap-1">
                  <FaStar className="inline text-yellow-500" />
                  <FaStar className="inline text-yellow-500" />
                  <FaStar className="inline text-yellow-500" />
                  <FaStar className="inline text-yellow-500" />
                </div>
                <h1 className="text-xl font-bold">{item.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
                  {item.description}
                </p>
                <button
                  onClick={() => handleOrderPopup()}
                  className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary cursor-pointer dark:text-white">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
