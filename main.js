const prompt = require('prompt-sync')({sigint: true});
const { log } = require('console');
const { read } = require('fs');
const process = require('process')
const readline = require('readline')

const hat = '^';
const hole = 'O';
const fieldCharacter = '░';
const pathCharacter = '*';

const findStart = (array) => {
    for (let i=0; i < array.length; i++){
        for (let j=0; j< array[i].length; j++){
            if (array[i][j] === "*"){
                return `${j},${i}`
            }
        }
    }
}

class Field {
    constructor(field){
        this._coirdant = findStart(field)
        this._myField = field.map(array => [...array])
        this._originalField = field 
        const [starty, startx] = findStart(field).split(',').map(Number)
        this._starty = starty
        this._startx = startx
        this._originalField[this._starty][this._startx] = '░'
    }

    static generateField(size){
        let field = []
        for (let i=0; i < size; i++){
            let row = []
            for (let j=0; j < size; j++){
                if (j >= 1 && i > 0){
                    if (row[j-1] !== 'O' || field[i-1][j] !== 'O' || field[i-1][j-1] !== 'O' ){ 
                        let chance = Math.floor(Math.random() * 10)
                        if (chance < 8){
                            row.push("░")
                        } else{
                            row.push("O")
                        }}
                } else {
                    let chance = Math.floor(Math.random() * 10)
                    if (chance < 9){
                        row.push("░")
                    } else{
                        row.push("O")
                    }
                }
            }
            field.push(row)
        }
            let [hatLocY,hatLocX]  = [Math.floor(Math.random() *size), Math.floor(Math.random() * size)]
            let [startLocY,startLocX]  = [Math.floor(Math.random() *size), Math.floor(Math.random() * size)]
            while (startLocX === hatLocX || Math.abs(startLocX-hatLocX) > (size / 2) || Math.abs(startLocY-hatLocY) > (size / 2)  ){
                [startLocY,startLocX]  = [Math.floor(Math.random() *size), Math.floor(Math.random() * size)]
            }

            field[hatLocY][hatLocX] = "^"
            field[startLocY][startLocX] = "*"
        return field
    }
    
    get coirdant() {
        return this._coirdant
    }

    get myField(){
        for (let i = 0; i < this._myField.length; i++){
            for (let j=0; j< this._myField[i].length; j++){
                process.stdout.write(this._myField[i][j])
            }
        process.stdout.write(`\n`)    
        }
    }

    set coirdant(value){
        this._coirdant = value
    }

    move(x, y){
        if (y > this._myField.length || y < 0 || y > this._myField[0].length || x < 0 ){
            process.stdout.write('out of bounds \n')
            return "skip"
        }
        else if (this._myField[y][x] === "O"){
            console.log('you lose')
            return "end"
        } else if (this._myField[y][x] === "^"){
            console.log('you win')
            return "end"
        } else{
            let roundField = this._originalField.map(array => [...array])
            roundField[y][x] = '*'
            this._myField = roundField
            this.coirdant = `${x},${y}`   
        }

    }
  }
 
 /*const myField = new Field([
  ['*', '░', 'O'],
  ['░', 'O', '░'],
  ['░', '^', '░'],
]) */





const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("How big should the board be? ", (answer) => {
    const size = Number(answer)
    myField = new Field(Field.generateField(size))
    myField.myField
})

  rl.on("line", (input) => {
    if (input === 'u'){
        let [x, y]= myField.coirdant.split(',').map(Number)    
        y = y-1
        let outcome = myField.move(x,y)
        if (outcome === 'end'){
            rl.close()
            return;
        } else if (outcome === "skip"){
        return;
    }
    }
    else if (input === 'r'){
        let [x, y]= myField.coirdant.split(',').map(Number)    
        x = x+1
        let outcome = myField.move(x,y)
        if (outcome === 'end'){
            rl.close()
            return;
        } else if (outcome === "skip"){
        return;
    }
    }
    else if (input === 'l'){
        let [x, y]= myField.coirdant.split(',').map(Number)    
        x = x-1
        let outcome = myField.move(x,y)
        if (outcome === 'end'){
            rl.close()
            return;
        } else if (outcome === "skip"){
        return;
    }
    }
    else if (input === 'd'){
        let [x, y]= myField.coirdant.split(',').map(Number)       
        y = y+1
        let outcome = myField.move(x,y)
        if (outcome === 'end'){
            rl.close()
            return;
        } else if (outcome === "skip"){
        return;
    }
    } else {
        process.stdout.write(`incorrect command \n use "r" to move right "l" to move left \n use "u" to move up and "d" to move down\n`)
        return;
    }

    process.stdout.write('\n')
    myField.myField
  })

