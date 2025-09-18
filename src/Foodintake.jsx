import { useState } from "react";
import { Table, Button, Form } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Foodintake() {

  const location = useLocation();
  const [persons, setPersons] = useState(location.state?.persons || []);
  const [editIndex, setEditIndex] = useState(-1);
  const [editedPerson, setEditedPerson] = useState({});
  const dailyGoal = location.state?.calories || 0;
  const [foodItems, setFoodItems] = useState([]);
  const [food, setFood] = useState({ name: "", calories: "" });

  const [editFoodIndex, setEditFoodIndex] = useState(-1);
  const [editedFood, setEditedFood] = useState({});
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditedPerson({ ...persons[index] });
  };

  const handleChange = (e) => {
    setEditedPerson({ ...editedPerson, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const updatedPersons = persons.map((person, index) =>
      index === editIndex ? editedPerson : person
    );
    setPersons(updatedPersons);
    setEditIndex(-1);
  };

  const handleCancel = () => setEditIndex(-1);

  const handleDelete = (id) => {
    const updatedPersons = persons.filter((_, index) => index !== id);
    setPersons(updatedPersons);
  };

  
  const handleFoodChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  const handleAddFood = () => {
    if (food.name && food.calories) {
      setFoodItems([
        ...foodItems,
        { ...food, calories: parseFloat(food.calories) },
      ]);
      setFood({ name: "", calories: "" });
    }
  };

  const handleFoodEdit = (index) => {
    setEditFoodIndex(index);
    setEditedFood({ ...foodItems[index] });
  };

  const handleFoodChangeEdit = (e) => {
    setEditedFood({ ...editedFood, [e.target.name]: e.target.value });
  };

  const handleFoodSave = () => {
    const updatedFoodItems = foodItems.map((item, index) =>
      index === editFoodIndex
        ? { ...editedFood, calories: parseFloat(editedFood.calories) }
        : item
    );
    setFoodItems(updatedFoodItems);
    setEditFoodIndex(-1);
  };

  const handleFoodCancel = () => setEditFoodIndex(-1);

  const handleFoodDelete = (index) => {
    const updatedFoodItems = foodItems.filter((_, i) => i !== index);
    setFoodItems(updatedFoodItems);
  };

  
  const totalConsumed = foodItems.reduce((sum, item) => sum + item.calories, 0);
  const remaining = dailyGoal - totalConsumed;


  return (
    <div className="one p-4">
      <h2 className="text-center">Persons List</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Weight</th>
            <th>Height</th>
            <th>Age</th>
            <th>Gender</th>
            <th colSpan="2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {persons.map((person, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              {editIndex === index ? (
                <>
                  <td>
                    <Form.Control
                      name="personName"
                      value={editedPerson.personName}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <Form.Control
                      name="personWeight"
                      value={editedPerson.personWeight}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <Form.Control
                      name="personHeight"
                      value={editedPerson.personHeight}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <Form.Control
                      name="personAge"
                      value={editedPerson.personAge}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <Form.Control
                      name="personGender"
                      value={editedPerson.personGender}
                      onChange={handleChange}
                    />
                  </td>
                  <td>
                    <Button variant="success" onClick={handleSave}>
                      Save
                    </Button>
                  </td>
                  <td>
                    <Button variant="warning" onClick={handleCancel}>
                      Cancel
                    </Button>
                  </td>
                </>
              ) : (
                <>
                  <td>{person.personName}</td>
                  <td>{person.personWeight}</td>
                  <td>{person.personHeight}</td>
                  <td>{person.personAge}</td>
                  <td>{person.personGender}</td>
                  <td>
                    <Button onClick={() => handleEdit(index)}>Update</Button>
                  </td>
                  <td>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </Button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="mt-4">
        <h4>Daily Calorie Goal: {dailyGoal.toFixed(2)} kcal</h4>
        <h5>Calories Consumed: {totalConsumed} kcal</h5>
        <h5>Remaining: {remaining > 0 ? remaining : 0} kcal</h5>
        {totalConsumed > dailyGoal && (
          <div className="alert alert-danger mt-3">
            You have exceeded your daily goal by{" "}
            <strong>{(totalConsumed - dailyGoal).toFixed(2)} kcal</strong>!
          </div>
        )}
      </div>
      <div className="mt-4">
        <h4>Daily Food Intake</h4>
        <Form className="d-flex gap-2">
          <Form.Control
            type="text"
            placeholder="Food name"
            name="name"
            value={food.name}
            onChange={handleFoodChange}
          />
          <Form.Control
            type="number"
            placeholder="Calories"
            name="calories"
            value={food.calories}
            onChange={handleFoodChange}
          />
          <Button onClick={handleAddFood}>Add</Button>
        </Form>

        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Food</th>
              <th>Calories</th>
              <th colSpan="2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foodItems.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                {editFoodIndex === index ? (
                  <>
                    <td>
                      <Form.Control
                        type="text"
                        name="name"
                        value={editedFood.name}
                        onChange={handleFoodChangeEdit}
                      />
                    </td>
                    <td>
                      <Form.Control
                        type="number"
                        name="calories"
                        value={editedFood.calories}
                        onChange={handleFoodChangeEdit}
                      />
                    </td>
                    <td>
                      <Button variant="success" onClick={handleFoodSave}>
                        Save
                      </Button>
                    </td>
                    <td>
                      <Button variant="warning" onClick={handleFoodCancel}>
                        Cancel
                      </Button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{item.name}</td>
                    <td>{item.calories}</td>
                    <td>
                      <Button onClick={() => handleFoodEdit(index)}>
                        Update
                      </Button>
                    </td>
                    <td>
                      <Button
                        variant="danger"
                        onClick={() => handleFoodDelete(index)}
                      >
                        Delete
                      </Button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default Foodintake;
