function GenerateDice() {
  return Array.from(
    {length: 6},
    () => Math.floor(Math.random()* 6) + 1
  );
}

export default GenerateDice
