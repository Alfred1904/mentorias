async function postData(endpoint,obj) {
   try {
       const response = await fetch(`http://localhost:3001/${endpoint}`, {
           method: "POST",
           headers: {
               "Content-Type": "application/json"
           },
           body: JSON.stringify(obj)
       });
       if (!response.ok) {
           throw new Error("Error en la solicitud");
       }
       return await response.json();
   } catch (error) {
       console.error("Error:", error);
   }
}
async function getData(endpoint) {
   try {
       const response = await fetch(`http://localhost:3001/${endpoint}`, {
           method: "GET",
           headers: {
               "Content-Type": "application/json"
           }
       });
       if (!response.ok) {
           throw new Error("Error en la solicitud");
       }
       return await response.json();
   } catch (error) {
       console.error("Error:", error);
   }
}
export { postData,getData };