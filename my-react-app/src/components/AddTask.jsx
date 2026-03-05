import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function AddTask({ addTask }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      name: name,
      description: description
    };

    addTask(newTask);

    alert("Task added successfully!");

    setName("");
    setDescription("");
  };

  return (
    <>
      <h3 style={{ textAlign: "center", marginTop: "20px" }}>ADD TASK</h3>

      <Form
        onSubmit={handleSubmit}
        style={{
          width: "400px",
          margin: "auto",
          marginTop: "30px",
          border: "2px solid black",
          padding: "20px",
          borderRadius: "20px"
        }}
      >
        <Form.Group className="mb-3">
          <Form.Label>Task Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter task"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" variant="primary">
          Add Task
        </Button>

      </Form>
    </>
  );
}

export default AddTask;