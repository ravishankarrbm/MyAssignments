import test, { expect } from "@playwright/test";

let token:any;

let sys_id:any;


test.describe.serial("Test to execute the incidents in serial mode", async()=>{

test("test to generate bearer token", async({request})=>{

const response=await request.post("https://dev499884.service-now.com/oauth_token.do",{
headers:{
"Content-Type":"application/x-www-form-urlencoded"
},
form:{
    "client_id":"edfbb2e9b0da459b9371840229eec265",
    "client_secret":"$dFl:LZF!.ofOba;$~2v;2XM2}ph<,($",
    "username":"admin",
    "password":"@OWlP-F86gku",
    "grant_type":"password"
}
});

const responseBody=await response.json();
console.log(responseBody);
token=responseBody.access_token;
console.log(token);
console.log(response.status());

})

test("test to create incident",async({request})=>{
const response=await request.post("https://dev499884.service-now.com/api/now/table/incident",{
headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
},
data:{
   "short_description":"VDI issue using playwright API"  
}

});

const responseBody=await response.json();
console.log(responseBody);
sys_id=responseBody.result.sys_id;
console.log("The current sys_id is: " +sys_id)
console.log(response.status());

})

test("Test to retrive incident", async({request})=>{

const response=await request.get(`https://dev499884.service-now.com/api/now/table/incident/${sys_id}`,
    {
   headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
}
}
)
const responseBody=await response.json();
console.log(responseBody)

//response.status();
console.log(response.status());
//expect(response.status()).toBe(200);

})


test("Test to update an incident", async({request})=>{

const response=await request.put(`https://dev499884.service-now.com/api/now/table/incident/${sys_id}`,{

headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
},
data:{
   "short_description":"VDI issue using playwright API was rectified now for 2nd time"  
}
});

//retrive the updated short_desctiption

const responseBody=await response.json();
const updatedDescription=responseBody.result.short_description;
console.log("The updated desciption is: "+updatedDescription)
})

test("Test to delete incident", async({request})=>{
    const response=await request.delete(`https://dev499884.service-now.com/api/now/table/incident/${sys_id}`,{
        headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
}
    }
)
//const responseBody=await response.json();
//console.log(responseBody)


console.log(response.status());

})

test("Test to retrive deleted incident", async({request})=>{

const response=await request.get(`https://dev499884.service-now.com/api/now/table/incident/${sys_id}`,
    {
   headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}`
}
}
)

console.log(response.status());

})

})