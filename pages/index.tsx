import CategoryCard from "@/components/foods/CategoryCard";
import FoodCard from "@/components/foods/FoodCard";
import Hero from "@/components/shared/Hero";
import ImageSlider from "@/components/shared/ImageSlider";
import SearchBar from "@/components/shared/SearchBar";
import { CategoryProps, FoodProps } from "@/interfaces/foods";
import { getCategoriesService, getFoodsService } from "@/services/foods";
import Head from "next/head";
import { Fragment, useEffect, useState } from "react";


const Index = () => {
  const [foods, setFoods] = useState<FoodProps[]>([]);
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryProps | null>(null);
  const getFoods = async () => {
    setFoods(await getFoodsService());
  }
  const getCategories = async () => {
    setCategories(await getCategoriesService());
  }
  useEffect(() => {
    getFoods();
    getCategories();
  }, []);
  useEffect(()=>{
    if (categories.length){
      setSelectedCategory(categories[0]);
    }
  }, [categories])
  return (
    <Fragment>
      <Head>
        <title>پیتزا مریخ</title>
      </Head>
      <div>
        <div className="mt-20">
          <Hero />
        </div>
        <div>
          <SearchBar />
        </div>
        <div className="text-right mt-10 mr-5">
          <h2 className="flex text-rtl items-center text-blue-600 font-bold">
            <i className="fi fi-sr-apps ml-2" />
            <span>دسته بندی</span>
          </h2>
          <div className="flex sm:justify-center h-32 text-rtl overflow-x-scroll gap-x-2 mt-5 p-2">
            {categories.map(category => <CategoryCard
              category={category}
              setSelectedCategory={setSelectedCategory}
              isSelected={selectedCategory?.id == category.id} />)}
          </div>
        </div>
        <div className="mt-10">
          <div className="text-center">
            <hr className="m-2 border-gray-200"/>
          </div>
          <div className="mt-10">
            {categories.map(category =>
              <div className="text-center mt-10">
                <div className="flex justify-start items-center text-rtl">
                  <img 
                  className="w-20 h-20"
                  src={category.image ?? ""} />
                  <h2 className="text-blue-500 font-bold text-lg text-rtl">
                    <span>{category.name}</span>
                  </h2>
                </div>
                <div className="text-right sm:flex sm:flex-wrap sm:justify-center mt-10">
                  {foods.filter(food => food.category == category.id).map(food => <FoodCard food={food} />)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  )
}


export default Index;