import Banner from "../../assets/website/orange-pattern.jpg";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundSize: "cover",
  backgroundColor: "gray",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "100%",
  width: "100%",
};

const Input = () => {
  return (
    <div
      data-aos="zoom-in"
      className="bg-white dark:bg-gray-800 text-white"
      style={BannerImg}>
      <div className="container mx-auto py-10">
        <div className="space-y-6 max-w-xl mx-auto">
          <h1 className="text-2xl text-center! sm:text-left sm:text-4xl font-bold text-white">
            Get Notified About New Products
          </h1>
          <input
            data-aos="fade-up"
            type="text"
            placeholder="Enter Your Email"
            className="w-full p-3 rounded-sm outline-none text-black bg-white"
          />
        </div>
      </div>
    </div>
  );
};

export default Input;
