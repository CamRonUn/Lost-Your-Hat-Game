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
                return `${i},${j}`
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
 
  const myField = new Field([
  ['*', '░', 'O'],
  ['░', 'O', '░'],
  ['░', '^', '░'],
])



  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })

  myField.myField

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

