// // const person={
// //     name:"Al-Amin",
// //     hobby:["programming","Gaming","show video content"],
// //     language:"c++",
// //     isJob:true,
// //     salary:5000
// // };

// ///Json start

// // //console.log(person.isJob);
// // const con=JSON.stringify(person);///convert into JSON;
// // //console.log(con);
// // const orginal=JSON.parse(con);///convert the JSON into original string/object; 
// // console.log(orginal);

// // const url='https://jsonplaceholder.typicode.com/todos/1';

// // console.log("connected");

// // fetch(url)
// // .then(response =>response.json())
// // .then(data =>{
// //     // console.log(data);
// //     const ob=new Object(data);
// //     console.log(ob.title);
// //     // const covrt=JSON.parse(ob);
// // });


// // document.getElementById('btn').addEventListener('click',function(){

// //     const url='https://jsonplaceholder.typicode.com/todos/1';
// //     // console.log(fetch(url));
// //     fetch(url)
// //     .then(response => response.json())
// //     .then(data => console.log(data));
// // });

// // const LoadData=() =>{
// //     // const url='https://jsonplaceholder.typicode.com/todos/1'
// //     // fetch(url)
// //     // .then(response => response.json())
// //     // .then(data => console.log(data));
// //     console.log("Click Me");
// // }

// const LoadData=()=>{
//     // /console.log("Click Me");
//     const url='https://jsonplaceholder.typicode.com/todos/1';
//     fetch(url)
//     .then(response => response.json())
//     .then(data =>console.log(data));
// }


// const container=document.getElementById('container');
// // console.log(container);

// const LoadPost=()=>{
//     // console.log("Click Me");
//     const url='https://jsonplaceholder.typicode.com/posts';
//     fetch(url)
//     .then(response => response.json())
//     .then(data =>{
//         // console.log(data);
//         display(data);
//     });
// }

// const display =(post)=>{
//     // console.log(post);

//     for(it of post){
//         const cr=document.createElement('li');
//         // console.log(it);
//         cr.innerText=it.title;
//         //console.log(cr);
//         // document.appendChild(cr);
//         container.appendChild(cr);
        

//     }
// }


const loadData=()=>{
    // console.log("ClickMe");
    const url='http://jsonplaceholder.typicode.com/posts';
    fetch(url)
    .then(response=>response.json())
    .then(data =>{
        display(data);
    });



    const display=(dta)=>{
        
        const con=document.getElementById('container');
        //sconsole.log(con);
        con.innerText="";

        for(it of dta){
            // console.log(it);
            const dv=document.createElement('div');
            dv.innerHTML=`
            <div id="mn">
                <h2>${it.title}</h2>
                <p>${it.body}</p>
            </div>
            `
            con.appendChild(dv);
        }
    }
}

// loadData();