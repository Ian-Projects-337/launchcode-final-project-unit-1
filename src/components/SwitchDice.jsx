import { useState } from "react";
import GenerateDice from "./GenerateDice";

const SwitchDice = () => {
  const [revealed,setRevealed] = useState(false);
  const [dice, setDice] = useState(GenerateDice);

  return(
    <>
    <section>
      <div className="dice-container">
        {
          dice.map((num,index)=>(
            <div key={index} className={`dice-box-${num}`}>
              <img
              src={
                revealed
                ? `/images/dice/die-${num}.svg`
                : "/images/dice/die-unknown.svg"
              }
              // TESTING VALUES
              width={100}
              height={100}
              />
            </div>
          ))
        }
      </div>

      <button onClick={function RollDice()  {
        setDice(GenerateDice());
        setRevealed(true);
      }}>Roll</button>
    </section>
    </>
  )
}


export default SwitchDice
