const axios = require('axios');
async function test() {
  try {
    const reg = await axios.post('http://127.0.0.1:5000/api/auth/register', {
      name: "Test", email: "test" + Date.now() + "@test.com", password: "password"
    });
    console.log("Reg token:", reg.data.token);
    const item = await axios.post('http://127.0.0.1:5000/api/items', {
      title: "Test item", description: "testing", category: "Other"
    }, {
      headers: { Authorization: "Bearer " + reg.data.token }
    });
    console.log("Created item:", item.data);
  } catch(e) {
    console.error(e.response ? e.response.data : e.message);
  }
}
test();
