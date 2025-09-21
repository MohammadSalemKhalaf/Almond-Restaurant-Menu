import ContactFooter from "./ContactFooter";
import FoodItem from "./FoodItem";

const MenuPage = ({ foodItems, categoryTitle }) => {
  const itemCount = foodItems.length;

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#FFF8F0] via-[#FFE8D6] to-[#FFE0C7] overflow-hidden">
      <div
        className="absolute top-0 right-0 w-72 h-72 bg-orange-400/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "4s" }}
      ></div>
      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      ></div>

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div className="pt-8 pb-6 text-center relative z-10">
        <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-[#FF6B35] via-[#FFA600] to-[#FF6B35] bg-clip-text text-transparent drop-shadow-sm">
          {categoryTitle}
        </h2>
        <div className="mt-2 flex justify-center gap-2">
          <span className="w-12 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></span>
        </div>
      </div>

      <div className="relative z-10 h-[calc(100%-180px)] flex flex-col justify-center gap-4 px-6">
        {foodItems.map((item, index) => (
          <div
            key={index}
            className="h-1/2"
            style={{
              opacity: 0,
              animation: `fadeInUp 0.6s ease-out ${index * 0.2}s forwards`,
            }}
          >
            <FoodItem
              image={item.image}
              name={item.name}
              description={item.description}
              price={item.price}
              index={index}
            />
          </div>
        ))}

        {itemCount === 1 && (
          <div className="h-1/2 flex items-center justify-center">
            <div className="text-center space-y-3 opacity-30">
              <p className="text-sm font-medium text-gray-600">
                Handcrafted with care
              </p>
            </div>
          </div>
        )}
      </div>

      <ContactFooter />

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MenuPage;
