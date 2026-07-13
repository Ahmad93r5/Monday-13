import { useContext } from "react";
import UserContext from "../../UseContext/UserContext";
const CarIntro = () => {
  
  const carDAta = useContext(UserContext); // yaha pr dono ka data araha ha (BOOks, CArs) ka lakin hamy cars ka chae
  const {cars} = carDAta;             // {} for destructuring and cars--> ya jo name ha app.jsx jis ma value ha object ki 


console.log(carDAta) // for checking values in console
console.log(cars)     // for checking values in console

  

  


  return (
    <section >
      <h2> Car Details</h2>
      <div >
        {cars.map((car) => (   // cars-->  wohe 1 data print krnay ka lia UI ma 
          <article key={car.id} >
            <h3>{car.name}</h3>
            <p><strong>Manufacturer:</strong> {car.manufacturer}</p>
            <p><strong>Year Introduced:</strong> {car.year}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CarIntro;
