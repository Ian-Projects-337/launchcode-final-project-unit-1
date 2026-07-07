const DiceUnknown = () => {
 const dice = [];
 for (let i = 1; i <7; i++) {
  dice.push(
  <div className={`dice-box-i`}>
    <img 
      src="/images/dice/die-unknown.svg"
      id={i}
      // TESTING VALUES
      width={100}
      height={100}
    />
  </div>
  )
 }

  return (
    <section>
      <div className="dice-container"> 
        {dice}
      </div>
    </section>
  )
}

export default DiceUnknown;
