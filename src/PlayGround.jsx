useEffect(() => {
  console.log("Fetching data...");
}, []);

useEffect(() => {
  console.log("Count changed:", count);
}, [count]);

useEffect(() => {
  console.log("User or count changed");
}, [user, count]);


useEffect(() => {
  async function fetchData() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
  }

  fetchData();
}, []);