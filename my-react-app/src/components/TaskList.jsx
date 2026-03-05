import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function TaskList({ tasks, deleteTask }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>

      {tasks.map((task, index) => (

        <Card key={index} style={{ width: "18rem" }}>

          <Card.Body>
            <Card.Title>{task.name}</Card.Title>

            <Card.Text>
              {task.description}
            </Card.Text>

            <Button
              variant="danger"
              onClick={() => deleteTask(index)}
            >
              Delete
            </Button>

          </Card.Body>

        </Card>

      ))}
    </div>
  );
}

export default TaskList;