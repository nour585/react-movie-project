// import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card } from "../Card/Card";
import { Loading } from "../Loading/Loading";
import { api } from "../../api";

export const Cards = () => {
  const [arr, setArr] = useState([]);
  let [isLoading, setIsLoading] = useState(false);
  // 🔑 استخدمي الـ API key مباشرة للتجربة
  // const url =
  //   "https://api.themoviedb.org/3/movie/now_playing?api_key=058f75afa21641054bcf023d4c808c06&language=en-US&page=1";

  const getApiData = async () => {
    setIsLoading(true); 
    try {
      const res = await api.get("movie/now_playing?language=en-US&page=1&api_key=058f75afa21641054bcf023d4c808c06");
      // const res = await axios.get(url,options);
      setArr(res.data.results);
    } catch (error) {
      console.error("Axios error:", error);
    }finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <>
      {isLoading === true ? (<Loading />) : (
        <div className="row container mx-auto">
          {arr.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
};


