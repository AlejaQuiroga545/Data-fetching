'use client'
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [info, setInfo] = useState([]);

  useEffect(() => {
    try {
      const fetchData = async () => {
        const { data, status } = await axios.get(
          "https://fakestoreapi.com/products"
        );
        setInfo(data)
        console.log(status)
      };

      fetchData();
    } catch { }
  }, []);

  console.log(info)

  return (
    <div className="">
      <h1 className="">Data Fetching</h1>
      {info.map((element: any) => (
        <div key={element.id}>
          <div>{element.title}</div>
        </div>
      ))}
    </div>
  );
}