import { useState } from "react";

const SwitchDice = () => {
  const [revealed,setRevealed] = useState(false);

  const dice = [1,2,3,4,5,6]

  return(
    <>
    <section>
      <div className="dice-container">
        {
          dice.map((num)=>(
            <div key={num} className={`dice-box-${num}`}>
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

      <button onClick={() => setRevealed(true)}>Roll</button>
    </section>
    </>
  )
}
export default SwitchDice
