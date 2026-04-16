import img1 from "../../assets/women/women.png";
import img2 from "../../assets/women/women2.jpg";
import img3 from "../../assets/women/women3.jpg";
import img4 from "../../assets/women/women4.jpg";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: img1,
    title: "Women Ethnic",
    rating: 5.0,
    color: "white",
    aosDelay: "0",
  },
  {
    id: 2,
    img: img2,
    title: "Men Casual",
    rating: 4.5,
    color: "black",
    aosDelay: "200",
  },
  {
    id: 3,
    img: img3,
    title: "Kids Wear",
    rating: 4.0,
    color: "blue",
    aosDelay: "400",
  },
  {
    id: 4,
    img: img4,
    title: "Accessories",
    rating: 4.2,
    color: "green",
    aosDelay: "600",
  },
  {
    id: 5,
    img: img1,
    title: "Footwear",
    rating: 4.8,
    color: "red",
    aosDelay: "800",
  },
];

const Products = () => {
  return (
    <div className="pt-14 pb-12 dark:bg-gray-900 dark:text-white duration-200">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-150 mx-auto">
          <p data-aos="fade-up" className="text-small text-primary">
            Top Selling Products For You
          </p>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl font-bold">
            Products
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
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {/* Card Section */}
            {ProductsData.map((data) => (
              <div
                data-aos="fade-up"
                data-aos-delay={data.aosDelay}
                key={data.id}
                className="space-y-3">
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-55 w-37.5 object-cover rounded-md"
                />
                <div>
                  <h3 className="font-semibold">{data.title}</h3>
                  <p className="text-sm text-gray-600">{data.color}</p>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span className="">{data.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* View All Button */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex justify-center">
            <button className="text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md">
              View All Buttons
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
