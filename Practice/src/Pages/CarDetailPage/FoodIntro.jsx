import React from 'react';

const FoodIntro = () => {
  const foods = [
    {
      id: 1,
      name: 'Apple',
      Price: 19,
    },
    {
      id: 2,
      name: 'Banana',
      Price: 190,
    },
     {
      id: 3,
      name: 'Orange',
      Price: 159,
    },
  ];

  return (
    <section >
      <h2> Food Details</h2>
      <div >
        {foods.map((food) => (
          <article key={food.id} >
            <h3>{food.name}</h3>
            <p><strong>price:</strong> {food.Price}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FoodIntro;