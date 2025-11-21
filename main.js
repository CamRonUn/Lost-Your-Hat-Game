const prompt = require('prompt-sync')({sigint: true});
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
        this._myField = field
        this._originalField = field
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

    move(x, y){
        if (this.myField[x][y] === "O"){
            console.log('you lose')
        };
        if (this.myField[x][y] === "^"){
            console.log('you win')
        };
        this.myField[x][y] = "*";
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

  process.stdout.write(myField.myField)

  rl.on("line", (input) => {
    if (input === 'u'){
        let x = myField.coirdant.split(',')[0]
        let y = myField.coirdant.split(',')[0]
        /// ----------------------------------
    }
    process.stdout.write(myField.myField)
  })

