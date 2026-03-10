// Q1
// fetch("https://jsonplaceholder.typicode.com/users")
// .then((res)=> res.json())
// .then((data)=> {
//     console.log(data)})
//     .catch(err=>console.log(err))


// Q2
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res=> res.json)
// .then((data)=>{
//     console.log(data)
// })

// Q3
// fetch("https://jsonplaceholder.typicode.com/users")
// .then((res)=>{
//     console.log(res)
// })


// Q4

//  fetch("https://jsonplaceholder.typicode.com/users")
// .then((res)=>res.json())
// .then(data=>{
//     console.log(data)
//     console.log("data loaded")
// })


// Q5


//  fetch("https://jsonplaceholder.typicode.com/users")
// .then((res)=>res.json())
// .then(data=>{
//     console.log(data.length)
   
// })

// Q6

//  fetch("https://jsonplaceholder.typicode..com/users")
// .then((res)=>res.json())
// .then(data=>{
//     console.log(data)
//    }).catch(err=>console.log("Error:",err)
//    )


// Q7
// let pr=new Promise((res,rej)=>{
//     res("hello")
// })

// pr.then(data=>console.log(data))


// Q8 
// let pr=new Promise((res,rej)=>{
//     rej("Something went wrong!")
// })

// pr.then(data=>console.log(data))
// .catch(err=>console.log(err))

// Q9
// let pr=new Promise((res,rej)=>{
//     res(6)
// })
// pr.then(data=>{
//     console.log("first block",data)
// }).then(data=>{
//     return data
// }).catch(err=>console.log("Error",err))


// Q10
// let pr=new Promise((res,rej)=>{
//     res("Hello")
// })

// setTimeout(() => {
//     pr.then(data=>console.log(data))
// .catch(err=>console.log(err))
// }, 2000);


// Q11
//  let pr=new Promise((res,rej)=>{
//     res("step 1")
// })
// pr.then(data=>{
//     console.log(data)
//     return "step 2"
// }).then(data=>{
//     console.log(data)
  
// }).catch(err=>console.log("Error",err))


// Q12
// async function getData(){
//     let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json()
//     console.log(data)
// }


// getData()

// Q13
// async function getData(){
//     let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json()
//     console.log(data)
// }


// getData()

// Q14
// let resdata=async()=>{
//     let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json()
//     console.log(data)

// }

// resdata()

// Q15
// async function data(){
// let pr=new Promise((res,rej)=>{
// setTimeout(() => {
//         res("Done After 1 second")
// }, 1000);
// })
// let result=await(pr)
// console.log(result)

// }
// data()

// Q16
// async function fetchData(){
//     let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json();
//     console.log(data)
//     console.log("finished Fetching")
// }
// fetchData()

// Q17
// try{
//     let data=JSON.parse('{"name":"nihal"}')
//     console.log(data)
// }catch(err){
//     console.log('ERROR in parse json data',err)
// }

// Q18
// function invalidInput(input){
//     if(!input){
//         throw new Error("Invalid Input")
//     }
    
// }

// invalidInput(false)


// Q19
// / async function fetchData(){
//   try{
//       let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json();
//     console.log(data)
    
//   }catch(err){
//     console.log("Error Occured",err)
//   }
// }
// fetchData()


// Q20
// async function fetchData(){
//   try{
//       let res=await fetch("https://jsonplaceholder.typicod.e.com/users")
//     let data=await res.json();
//     console.log(data)
    
//   }catch(err){
//     console.log("Error Occured",err)
//   }finally{
//     console.log("Always run")
//   }
// }
// fetchData()


// Q21

// async function fetchData(){
//   try{
//       let res=await fetch("https://jsonplaceholder.typicode.com/users")
//     let data=await res.json();
//     console.log(data)
    
//   }catch(err){
//     console.log("Error Occured",err)
//   }
// }
// fetchData()

// export const name="Nihal"

// Q25
// import add from "./util.js"
// console.log(add(2,3))