//Create a street fighter character class that makes fighting game characters with 4 properties and 3 methods


class StreetFighter{
    constructor(fighterColor, fighterSize, fighterGender, fighterWeight){
        this.color = fighterColor
        this.size = fighterSize
        this.gender = fighterGender
        this.weight = fighterWeight
    }
    start(){
        alert('FIGHT')
    }
    turn(){
        alert('TURNNNN')
    }
    stop(){
        alert('STOOOP')
    }
}
 
let redBull = new StreetFighter( 'black', 'large', 'male', '300')
redBull.start()
redBull.turn()
redBull.stop()

