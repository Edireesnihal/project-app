import { Form, Nav, Navbar } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";
import { NavLink, useNavigate , Link} from "react-router-dom";
import Button from "react-bootstrap/Button";
import "./Componentfirst.css";

function Componentfirst()
{
  const [persons,setPersons]=useState([]);
  const [person,setPerson]=useState({
    personName:"",
    personWeight:"",
    personHeight:"",
    personAge:"",
    personGender:"",
  });
   const [calories, setCalories] = useState(null);
   const navigate=useNavigate();

  const handleChange=(e)=>{
    setPerson({...person,[e.target.name]:e.target.value})
  }
  const handleSubmit=(e)=>{
    e.preventDefault();
    const weight = parseFloat(person.personWeight);
  const height = parseFloat(person.personHeight);
  const age = parseFloat(person.personAge);
    let bmr = 0;

    if (person.personGender === "Male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else if (person.personGender === "Female") {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    setCalories(bmr);
    setPersons([...persons,person])
    setPerson({
      personName:"",
    personWeight:"",
    personHeight:"",
    personAge:"",
    personGender:"",
    })
  }
  const handleClick=()=>{
    navigate("/food-intake",{
      state:{persons:persons,calories: calories}
    });
  };
    return(
        <div>
           <Navbar className="custom-navbar" expand="lg">
        
          <Navbar.Brand>Calorie Tracker</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
          </Nav>

      </Navbar>
    <Form className="one" onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter Name"  name="personName" value={person.personName} onChange={handleChange} required/>
              </Form.Group>
    <Form.Group className="mb-3" controlId="formBasicWeight">
                <Form.Label>Weight</Form.Label>
                <Form.Control type="number" placeholder="Enter Weight in kg" name="personWeight" value={person.personWeight} onChange={handleChange} required/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicHeight">
                <Form.Label>Height</Form.Label>
                <Form.Control type="number" placeholder="Enter Height in cm"  name="personHeight" value={person.personHeight} onChange={handleChange} required/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicAge">
                <Form.Label>Age</Form.Label>
                <Form.Control type="number" placeholder="Enter the age"  name="personAge" value={person.personAge} onChange={handleChange} required/>
                </Form.Group>
               <Form.Group className="mb-3" controlId="formGender">
                <Form.Label>Gender</Form.Label>
                <Form.Select name="personGender" value={person.personGender} onChange={handleChange} required >

                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
    
                </Form.Select>
              </Form.Group>
              <Button variant="primary" type="submit">
          Calculate Calories
        </Button><br></br><br></br>
        <button className="button" onClick={handleClick} type="button"  >Daily Goal</button>
              </Form>
               {calories !== null && (
        <div className="mt-4">
          <h5>Estimated BMR (Calories per day):</h5>
          <p>
            <strong>{calories.toFixed(2)} kcal/day</strong>
          </p>
        </div>
      )}

        </div>
    )
}
export default Componentfirst;