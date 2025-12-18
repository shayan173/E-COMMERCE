import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { items } from './Data';
import Product from './Product';

const Searchitem = (cart,setCart) => {
  const { term } = useParams();               // uses /search/:term
  const [filterData, setFilterData] = useState([]);

  useEffect(() => {
    // if items is an array from Data file, ensure it's available
    if (!items || !Array.isArray(items)) {
      setFilterData([]);
      return;
    }

    // if no term show all items (change to [] if you prefer no results)
    if (!term || term.trim() === '') {
      setFilterData(items);
      return;
    }

    const q = term.toLowerCase().trim();
    const data = items.filter(p => 
      p?.title && p.title.toLowerCase().includes(q)
    );

    setFilterData(data);
  }, [term]); // add `items` in the deps if items can change at runtime

  return <Product items={filterData} />;
};

export default Searchitem;
