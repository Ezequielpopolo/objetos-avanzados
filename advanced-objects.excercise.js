//Agrega una funcion al prototipo de un objeto
//Crea un objeto que herede de otro
//Crea una clase abstracta
//Define un metodo de instancia en un objeto
//Haz uso de get y set en un objeto
//Utiliza la operacion assign en un objeto
//Implementa un mixin
//Utiliza poliformismo en dos clases diferentes
//Crea un singleton
//Desarrolla una proxy

const proxy = {
    get(target, property) {
        const value = target[property]
        if (typeof value == "function"){
            return function(...args){
                console.log(`Método llamado: ${property}`)
                return value.apply(target, args)
        }
    }
},
    set(target, property, value) {
        if (property === "_model" && value.length < 3){
            throw new Error("Modelo inválido")
        }
        target[property] = value   
    }
}
class Car {
    constructor(brand, model) {
        if (new.target === Car){
            throw new Error("No se puede instanciar una clase abstracta")
        }
        this._brand = brand;
        this._model = model;
    }
        get fullName() {
            return `${this._brand} ${this._model}`
        }
        set model(newModel) {
            this._model = newModel
        }

}

const showModelMixin = {
    showModel(){
        console.log(`Modelo: ${this._model}`)
    },   
}

const startEngineMixin = {
    startEngine(){
        console.log(`El ${this._brand} ${this._model} encendió el motor`)
    }
}

Object.assign(Car.prototype, showModelMixin)

Car.prototype.startEngine = function(){
    throw new Error("startEngine() debe ser implementado por la subclase")
}
class Toyota extends Car {
    constructor(_model) {
        if (Toyota.instance){
            return Toyota.instance
        }
        super("Toyota", _model);
        Toyota.instance = this 
    }
    
}

Object.assign(Toyota.prototype, startEngineMixin)

class Ford extends Car {
    constructor(model) {
        super("Ford", model);
    }

}

Object.assign(Ford.prototype, startEngineMixin)

const myCar = new Toyota("Corolla")
const myCar2 = new Toyota("Yaris")
const myCarProxy = new Proxy(myCar, proxy)
myCar.startEngine()
myCar.model = "Hilux"
console.log(myCar.fullName)
myCar.showModel()
console.log(myCar2.fullName)
myCarProxy.startEngine()
myCarProxy.showModel()
myCarProxy._model = "Minolta"
console.log(myCarProxy)
































































