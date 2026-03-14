const url = "https://691d4f49d58e64bf0d35b0a9.mockapi.io/api/v1/user";
let editID = null;
let allPost = [];
let currentPage = 1;
const pageSize = 4;

// class EasyHTTP {
//   async post(url, data) {
//     try {
//       await fetch(url, {
//         method: "post",
//         headers: { "Content-type": "application/json" },
//         body: JSON.stringify(data),
//       });
//     } catch (error) {
//       console.log(x);
//     }
//   }

//   async arrayValues() {
//     try {
//       const response = await fetch(url);
//       allPost = await response.json();
//     } catch (error) {
//       console.log("C");
//     }
//   }

//   async delete(url,itemid) {
//     try {
//       const response = await fetch(url, {
//         method: "DELETE",
//         // headers: { "Content-type": "application/json" },
//       });

//       if (!response.ok) {
//         throw new Error(`Delete failed! Status: ${response.status}`);
//       }
//       return await response.json();
//     } catch {}
//   }
// }

class EasyHTTP {
  // ✅ Fixed POST - returns result and handles errors
  async post(url, data) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`POST failed: ${response.status}`);
      }

      return await response.json(); // ✅ Return the created item
    } catch (error) {
      console.error("POST error:", error); // ✅ Log actual error
      throw error;
    }
  }

  // ✅ Fixed GET - better name and error handling
  async get(url) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`GET failed: ${response.status}`);
      }

      return await response.json(); // ✅ Return data instead of modifying global
    } catch (error) {
      console.error("GET error:", error);
      throw error;
    }
  }

  // ✅ Fixed DELETE - removed unused parameter
  async delete(url) {
    try {
      const response = await fetch(url, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status}`);
      }

      return await response.json(); // ✅ Fixed - json() takes no parameters
    } catch (error) {
      console.error("DELETE error:", error); // ✅ Log actual error
      throw error;
    }
  }
}
