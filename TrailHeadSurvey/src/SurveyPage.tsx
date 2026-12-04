
import { supabase } from "./lib/supabase";
import { useState } from "react";
import Card from "./Cards.tsx";


type Animal = {
  name: string;
  image: string;
  count: number;
}

function SurveyPage({ trailId }: { trailId: string }) {
const [animals, setAnimals] = useState<Animal[]>([
  
  {
    name: "Mountain Lion",
    image: `${import.meta.env.BASE_URL}images/mountain-bear.jpg`,
    count: 0,

  },
  {
    name: "Black Bear",
    image: `${import.meta.env.BASE_URL}images/black-bear.jpg`,
    count: 0,
  },
  {
    name: "Elk",
    image: `${import.meta.env.BASE_URL}images/elk.jpg`,
    count: 0,
  },
  {
    name: "Bighorn Sheep",
    image: `${import.meta.env.BASE_URL}images/bighorn-sheep.jpg`,
    count: 0,
  }, 
  {
    name: "Otter",
    image: `${import.meta.env.BASE_URL}images/otter.jpg`,
    count: 0,
  }, 
  {
    name: "Wolverine",
    image: `${import.meta.env.BASE_URL}images/wolverine.jpg`,
    count: 0,
  }, 
  {
    name: "Wolf",
    image: `${import.meta.env.BASE_URL}images/wolf.jpg`,
    count: 0,
  }, 
  {
    name: "Lynx",
    image: `${import.meta.env.BASE_URL}images/lynx.jpg`,
    count: 0,
  }, 
  {
    name: "Grizzly Bear",
    image: `${import.meta.env.BASE_URL}images/grizzly-bear.jpg`,
    count: 0,
  }, 
  {
    name: "Other",
    image: "",
    count: 0,
  }, 

]);
const [sightingInfo, setSightingInfo] = useState<Record<string, string>>({});


function addAnimal(index: number) {
    const updatedAnimals = [...animals];

    updatedAnimals[index].count += 1;

    setAnimals(updatedAnimals);
  }

  function subtractAnimal(index: number) {
    const updatedAnimals = [...animals];

    if (updatedAnimals[index].count > 0) {
      updatedAnimals[index].count -= 1;
    }

    setAnimals(updatedAnimals);
  }

    function updateSightingInfo(name: string, text: string) {
    setSightingInfo((prev) => ({
      ...prev,
      [name]: text,
    }));
  }

  async function submitSurvey() {
  const sightingsToSave = animals
    .filter((animal) => animal.count > 0)
    .map((animal) => ({
      trail_id: trailId,
      animal_name: animal.name,
      animal_count: animal.count,
      notes: sightingInfo[animal.name] || null,
    }));

  if (sightingsToSave.length === 0) {
    alert("Please report at least one animal.");
    return;
  }

  const { error } = await supabase
    .from("sightings")
    .insert(sightingsToSave);

  if (error) {
    console.error(error);
    alert("Your survey could not be saved.");
    return;
  }

  alert("Survey saved!");
}


  return (


    <><div className="card-container">
      {animals.map((animal, index) => (
        <Card
          key={animal.name}
          name={animal.name}
          image={animal.image}
          count={animal.count}
          onAdd={() => addAnimal(index)}
          onSubtract={() => subtractAnimal(index)} 
          value={sightingInfo[animal.name] || ""}
          onValueChange={(text) => updateSightingInfo(animal.name, text)}

          />          
      ))}
    </div><><button onClick={submitSurvey}>Submit</button></></>
    

  );
}

export default SurveyPage;
