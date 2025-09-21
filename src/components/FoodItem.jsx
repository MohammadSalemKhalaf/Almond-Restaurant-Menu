const FoodItem = ({
  image,
  name,
  description,
  price,
  index = 0,
  priceLabel = "₪",
}) => {
  const handleWhatsAppOrder = () => {
    const phoneNumber = "972569284077";
    const message = encodeURIComponent(
      `مرحباً! أريد طلب: ${name} (${price} ${priceLabel})`
    );
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      className={`group relative w-full h-full px-8 py-3 transition-all duration-500`}
    >
      <div className="absolute inset-0 mx-8 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative flex flex-row w-full h-full bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden border border-orange-200/50 shadow-lg group-hover:shadow-2xl transition-all duration-500">
        <div className="relative w-56 h-full flex-shrink-0 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-transparent"></div>
        </div>

        <div className="flex-1 p-8 flex flex-col justify-between min-w-0">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors duration-300">
              {name}
            </h3>
            <p className="text-base text-gray-600 leading-relaxed line-clamp-3">
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-6">
            <p className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              {price} {priceLabel}
            </p>
            <button
              onClick={handleWhatsAppOrder}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full text-base font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              اطلب الآن!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
