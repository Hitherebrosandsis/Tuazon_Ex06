import needle from 'needle';

// needle.get('http://localhost:3000/find-students?fname=Filmer', (err, res) => {
//     console.log(res.body);   // prints the body of the response message. In this case, “Hello”
// });

// needle.post(    
//   'http://localhost:3000/find-students-post',
//   {age:17},
//   (err, res) => {
//     console.log(res.body)   // prints the server’s response “Received a POST request.”
//   }
// );


needle.post(    
  'http://localhost:3000/save-student',
  { 
    stdnum: 1111111111,
    fname: "Mary Jane",
    lname: "Watson",
    age: 25
  },
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

needle.post(    
  'http://localhost:3000/save-student',
  { 
    stdnum: 1111111112,
    fname: "Mar",
    lname: "Watson",
    age: 25
  },
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

needle.post(    
  'http://localhost:3000/save-student',
  { 
    stdnum: 1111111113,
    fname: "Mary ane",
    lname: "Watson",
    age: 25
  },
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

needle.post(    
  'http://localhost:3000/save-student',
  { 
    stdnum: 1111111114,
    fname: "Mary Jne",
    lname: "Watson",
    age: 25
  },
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

needle.post(    
  'http://localhost:3000/save-student',
  { 
    stdnum: 1111111115,
    fname: "Mary Jae",
    lname: "Watson",
    age: 25
  },
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

needle.post(    
  'http://localhost:3000/update',
  {fname: "Mary Jane"},
  (err, res) => {
    console.log(res.body)   // prints the server’s response “Received a POST request.”
  }
);

// needle.post(    
//   'http://localhost:3000/remove-user',
//   {stdnum: 1111111114},
//   (err, res) => {
//     console.log(res.body)   // prints the server’s response “Received a POST request.”
//   }
// );

// needle.post(    
//   'http://localhost:3000/remove-all-user',
//   (err, res) => {
//     console.log(res.body)   // prints the server’s response “Received a POST request.”
//   }
// );

needle.get('http://localhost:3000/user?stdnum=1111111111', (err, res) => {
    console.log(res.body);
});

needle.get('http://localhost:3000/members', (err, res) => {
    console.log(res.body);   // prints the body of the response message. In this case, “Hello”
});