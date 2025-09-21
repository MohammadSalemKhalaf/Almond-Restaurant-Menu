import BgTexture from "./assets/bg1.jpg";
import MyBook from "./components/MyBook";

const BgTextureStyle = {
  backgroundImage: `url(${BgTexture})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
  minHeight: "140vh",
  width: "100%",
};
const App = () => {
  return (
    <div
      style={BgTextureStyle}
      className="w-full h-full flex justify-center items-center"
    >
      <MyBook />
    </div>
  );
};

export default App;
