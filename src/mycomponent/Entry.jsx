import React, { useState, useEffect } from "react";

function Entry() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    console.log("List updated:", list);
  }, [list]);

  
  const addData = () => {
    const newItem = { id, name, age };
    setList([...list, newItem]);

    setId("");
    setName("");
    setAge("");
  };

  
  const deleteData = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  const editData = (index) => {
    const item = list[index];
    setId(item.id);
    setName(item.name);
    setAge(item.age);
  };

  return (
    <div>
      <h2>Simple CRUD with useEffect</h2>

      <input
        placeholder="ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button onClick={addData}>Add</button>

      <hr />

      {list.map((item, index) => (
        <div key={index}>
          {item.id} - {item.name} - {item.age}

          <button onClick={() => editData(index)}>Edit</button>
          <button onClick={() => deleteData(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Entry;