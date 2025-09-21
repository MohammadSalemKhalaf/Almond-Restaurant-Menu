import { useEffect, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import coverImg from "../assets/coverLogo.png";
import EndImg from "../assets/last-page.png";
import { menuCategories } from "../menuData";
import CategoryPage from "./CategoryPage";
import MenuPage from "./MenuPage";
import Page from "./Page";
import Cover from "./pages/Cover/Cover";

const createPages = (items) => {
  const pages = [];
  for (let i = 0; i < items.length; i += 2) {
    pages.push(items.slice(i, i + 2));
  }
  return pages;
};

function MyBook(props) {
  const [dimensions, setDimensions] = useState({
    width: 600,
    height: 700,
  });

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setDimensions({
          width: width * 0.85,
          height: window.innerHeight * 0.7,
        });
      } else if (width < 1024) {
        setDimensions({
          width: width * 0.7,
          height: window.innerHeight * 0.75,
        });
      } else {
        setDimensions({
          width: 600,
          height: 700,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const allPages = [];
  let pageNumber = 1;

  allPages.push(
    <Page number={pageNumber++} key="cover">
      <Cover coverImg={coverImg} title="Almond Restaurant" />
    </Page>
  );

  Object.entries(menuCategories).forEach(([key, category]) => {
    allPages.push(
      <Page number={pageNumber++} key={`category-${key}`}>
        <CategoryPage
          title={category.title}
          description={category.description}
          icon={category.icon}
          color={category.color}
        />
      </Page>
    );

    const pages = createPages(category.items);
    pages.forEach((items, idx) => {
      allPages.push(
        <Page number={pageNumber++} key={`${key}-page-${idx}`}>
          <MenuPage foodItems={items} categoryTitle={category.title} />
        </Page>
      );
    });
  });

  allPages.push(
    <Page number={pageNumber++} key="thanks">
      <Cover coverImg={EndImg} title="Thank You!" />
    </Page>
  );

  return (
    <HTMLFlipBook
      width={dimensions.width}
      height={dimensions.height}
      showCover={true}
      className="shadow-2xl drop-shadow-2xl"
      maxShadowOpacity={0.5}
      mobileScrollSupport={true}
    >
      {allPages}
    </HTMLFlipBook>
  );
}

export default MyBook;
