const DiceContainer = () => {
 const dice = [1,2,3,4,5,6]
  return (
    <section>
      <div className="dice-container">
        {dice.map((num)=>(
          <div key={num} className={`dice-box-${num}`}>
            <img
            src={`/images/dice/die-${num}.svg`}
            id={num}
            // TESTING VALUES
            width={100}
            height={100}
            />
          

          </div>
        ))}
      </div>
      
    </section>
  )
}

export default DiceContainer
