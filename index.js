// const http = new EasyHTTP();

// document.querySelector(".btn").addEventListener("click", () => {
//   inputValue = document.querySelector("#inputData").value;
//   const data = {
//     Name: `${inputValue}`,
//   };

//   http.post("https://691d4f49d58e64bf0d35b0a9.mockapi.io/api/v1/user", data);

//   try {
//     ul = document.querySelector("#dataList");
//     li = document.createElement("li");

//     li.setAttribute("data-id", item.id);

//     li.innerText = `${data.Name}`;

//     div = document.createElement("div");

//     editBtn = document.createElement("button");
//     editBtn.classList.add("btn", "btn-success", "me-5");
//     editBtn.innerText = "Edit";
//     div.appendChild(editBtn);

//     deleteBtn = document.createElement("button");
//     deleteBtn.classList.add("btn", "btn-warning");
//     deleteBtn.innerText = "Delete";
//     div.appendChild(deleteBtn);

//     li.appendChild(div);
//     ul.appendChild(li);

//     document.querySelector("#inputData").value = "";
//   } catch (error) {
//     console.log("x");
//   }
// });

// document.addEventListener("DOMContentLoaded", async () => {
//   try {
//     await http.arrayValues();

//     allPost.forEach((eachValue) => {
//       ul = document.querySelector("#dataList");
//       li = document.createElement("li");

//       li.innerText = `${eachValue.Name}`;

//       div = document.createElement("div");

//       editBtn = document.createElement("button");
//       editBtn.classList.add("btn", "btn-success", "me-5");
//       editBtn.innerText = "Edit";
//       div.appendChild(editBtn);

//       deleteBtn = document.createElement("button");
//       deleteBtn.classList.add("btn", "btn-warning");
//       deleteBtn.innerText = "Delete";
//       div.appendChild(deleteBtn);

//       li.appendChild(div);
//       ul.appendChild(li);
//     });
//   } catch (error) {}
// });

// document.querySelector("#dataList").addEventListener("click", async (e) => {
//   if (e.target.classList.contains("btn-warning")) {
//     if (confirm("its ok va ")) {
//       // e.target.parentElement.parentElement.remove();

//       const li = e.target.closest("li");
//       console.log(li);
//       const dataId = li.getAttribute("data-id");

//       console.log("url:", url); // Check this
//       console.log("dataId:", dataId);
//       console.log("delete", dataId);

//       try {
//         await http.delete(`${url}/${dataId}`);
//         li.remove();
//       } catch {}
//     }
//   }
// });


const http = new EasyHTTP();

// ✅ FIXED: Add new item
document.querySelector(".btn").addEventListener("click", async () => { // ✅ Added async
  const inputValue = document.querySelector("#inputData").value; // ✅ Added const

  if (!inputValue.trim()) {
    alert("Please enter a name");
    return;
  }

  const data = {
    Name: inputValue, // ✅ No need for template literal
  };

  try {
    // ✅ Wait for POST to complete and get the result
    const newItem = await http.post(url, data);

    console.log("✅ Created item:", newItem);

    // ✅ Add to UI with the ID from API response
    addItemToList(newItem);

    // ✅ Add to local array
    allPost.push(newItem);

    // ✅ Clear input
    document.querySelector("#inputData").value = "";

  } catch (error) {
    console.error("Failed to add item:", error);
    alert("Failed to add item. Please try again.");
  }
});

// ✅ FIXED: Load items on page load
document.addEventListener("DOMContentLoaded", async () => {
  try {
    // ✅ Wait for data and store it
    allPost = await http.get(url);

    console.log("✅ Loaded items:", allPost);

    // ✅ Render all items
    allPost.forEach((item) => {
      addItemToList(item);
    });

  } catch (error) {
    console.error("Failed to load items:", error);
    alert("Failed to load items. Please refresh the page.");
  }
});

// ✅ NEW: Separate function to add items to list
function addItemToList(item) {
  const ul = document.querySelector("#dataList");
  const li = document.createElement("li");

  // ⭐ CRITICAL: Store the ID from API
  li.setAttribute("data-id", item.id);

  // Add styling
  li.style.marginBottom = "10px";
  li.style.padding = "10px";
  li.style.border = "1px solid #ddd";
  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.alignItems = "center";

  // Create name span
  const nameSpan = document.createElement("span");
  nameSpan.textContent = item.Name;
  li.appendChild(nameSpan);

  // Create button container
  const div = document.createElement("div");

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.classList.add("btn", "btn-success", "me-2");
  editBtn.textContent = "Edit";
  div.appendChild(editBtn);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn", "btn-warning");
  deleteBtn.textContent = "Delete";
  div.appendChild(deleteBtn);

  li.appendChild(div);
  ul.appendChild(li);

  console.log("Added item to list with ID:", item.id);
}

// ✅ FIXED: Delete handler
document.querySelector("#dataList").addEventListener("click", async (e) => {
  if (e.target.classList.contains("btn-warning")) {
    if (confirm("Are you sure you want to delete this item?")) {

      const li = e.target.closest("li");
      const dataId = li.getAttribute("data-id");

      console.log("Attempting to delete ID:", dataId);

      // ✅ Check if dataId exists
      if (!dataId) {
        console.error("❌ No data-id found!");
        alert("Error: Cannot find item ID");
        return;
      }

      try {
        // ✅ Delete from API
        await http.delete(`${url}/${dataId}`);

        // ✅ Remove from DOM
        li.remove();

        // ✅ Update local array
        allPost = allPost.filter(post => post.id !== dataId);

        console.log("✅ Successfully deleted item:", dataId);

      } catch (error) {
        console.error("❌ Delete failed:", error);
        alert("Failed to delete item. Please try again.");
      }
    }
  }
});