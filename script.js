//--------------------------Bank account---------------------------------
class account{
    constructor(owner,balance){
       this.owner=owner
       this.balance=balance
    }
   deposit(amount){
     if(amount > 0){
          this.balance+=amount
          console.log(`${amount} deposited.New balance: ${this.balance}`);
     }
  
   }
   wihtdraw(amount){
   if(amount <= this.balance){
      this.balance-=amount
     console.log(`${amount} withdrawn. New balance: ${this.balance}`);
   }else{
      console.log("Invalid")
   }
    
   }

   newbalance(){
      console.log( `Now current balance is:${this.balance}` )
   }
   
}

const acc=new account("hamid",5000)
console.log(acc)
acc.deposit(100)
acc.wihtdraw(200)
acc.newbalance()


console.log("----------------------------------------------------------------------------")

//-----------------------TO Do List-----------------

// 2- Create a class for managing a list of tasks (todo list) with add, remove, and list tasks methods.

class todos{
   constructor(task=[]){
      this.task=task
   }

   addtodo(add){
      if(add){
         this.task.push(add);
         // console.log(`Task :${add}`)
      }

   }

   removetodo(remove){
      const index=this.task.indexOf(remove)
      if(index!=1){
         this.task.splice(index,1)
         console.log(`Task removed:${remove}`)
      }
      
   }
   listtask(){
      console.log("Todo list")
      this.task.forEach((add,index)=>
         console.log(`${index+1}.${add}`)
)   }
}


const todo=new todos()
todo.addtodo("hamid")
todo.addtodo("raza")
todo.addtodo("Ali")
// todo.removetodo("Ali")
todo.listtask()




console.log("---------------------------------------------------------------------------------------------")
//----------------------------------------------------------------------------------------
//3- Create a class hierarchy for a school: Person > Student and Teacher.

class Person{
   constructor(name,age){
     this.name=name
     this.age=age
   }

   introduction(){
      console.log(`I'm ${this.name} and I'm ${this.age} old `)
   }
}

class student extends Person{
   constructor(name,age,grade){
      super(name,age)
      this.grade=grade

   }

   class(){
      console.log(`${this.name} is studing in ${this.grade} grade`)
   }
}

class Teacher extends Person{
   constructor(name,age,subject){
      super(name,age)
      this.subject=subject
   }

   teach(){
        console.log(`${this.name} is teaching ${this.subject}`);
   }
}

let std=new student("Hamid",18,"12th")
console.log(std)
std.introduction()
std.class()

let teachers=new Teacher("Saqib",40,"Maths")
console.log(teachers)
teachers.introduction()
// teachers.class()
teachers.teach()