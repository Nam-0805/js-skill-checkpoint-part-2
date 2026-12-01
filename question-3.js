const getJsonplaceholder = async () =>  {
    return await fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => data.filter(user => user.name.length > 17).map(user => user.name)) //filter กรอง map เข้าถึง
    .catch(error => console.error(error));
  };
  console.log(await getJsonplaceholder());
  

