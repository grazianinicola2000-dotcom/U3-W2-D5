import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import WeatherDetails from "./WeatherDetails.jsx";

const Home = function () {
  const [city, setcity] = useState("");
  const [country, setcountry] = useState("");
  const [error, seterror] = useState(false);
  const [savedlocations, setsavedlocations] = useState([]);
  const navigate = useNavigate();

  const verifySearchInput = () => {
    if (city && country) {
      navigate(`/weatherdetails/${city}/${country}`);
    } else {
      seterror(true);
    }
  };

  const coordinates = {
    city: city,
    country: country,
  };

  const saveLocation = () => {
    if (city && country) {
      const savedLocations = JSON.parse(localStorage.getItem("coordinates")) || [];
      const updateLocations = [...savedLocations, coordinates];
      localStorage.setItem("coordinates", JSON.stringify(updateLocations));
      setsavedlocations(updateLocations);
    } else {
      seterror(true);
    }
  };

  const deleteLocation = (loc) => {
    const savedlocation = JSON.parse(localStorage.getItem("coordinates"));
    const remove = savedlocation.filter((location, i) => i !== loc);
    localStorage.setItem("coordinates", JSON.stringify(remove));
    setsavedlocations(remove);
  };

  useEffect(() => {
    const locations = JSON.parse(localStorage.getItem("coordinates")) || [];
    setsavedlocations(locations);
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Container className="text-center position-relative h-50" style={{ top: "25%" }}>
            {error && (
              <Alert className="alert w-50 position-absolute" variant={"danger"}>
                All fields must be filled to proceed!
              </Alert>
            )}
            <Container className="titleContainer rounded-3 pb-2 pt-0 mb-5" style={{ width: "380px" }}>
              <h1 style={{ fontSize: "5rem" }} className="text-light ">
                <span style={{ color: "#1461A1" }}>Epi</span>Meteo
              </h1>
            </Container>
            <Container className="d-flex flex-column">
              <Form>
                <Row>
                  <Col xs={0} lg={2}></Col>
                  <Col xs={12} lg={4}>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                      <Form.Label className="text-dark">City</Form.Label>
                      <Form.Control
                        value={city}
                        onChange={(e) => setcity(e.target.value)}
                        style={{ boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                        type="text"
                        placeholder="Rome"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} lg={4}>
                    <Form.Group style={{ width: "" }} className="mb-3" controlId="exampleForm.ControlInput1">
                      <Form.Label className="text-dark">Country</Form.Label>
                      <Form.Control
                        value={country}
                        onChange={(e) => setcountry(e.target.value)}
                        style={{ boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                        type="text"
                        placeholder="IT"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Button
                  onClick={() => {
                    verifySearchInput();
                  }}
                  style={{ background: "#1461A1", width: "100px", boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                  className="m-2"
                  variant="light"
                >
                  <i className="bi bi-search text-light"></i>
                </Button>
                <Button
                  onClick={() => {
                    saveLocation();
                  }}
                  style={{ background: "#1461A1", width: "100px", boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                  className="m-2"
                  variant="light"
                >
                  <i className="bi bi-bookmark-plus-fill text-light"></i>
                </Button>
                <Container>
                  {savedlocations.map((location, i) => {
                    return (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/weatherdetails/${location.city}/${location.country}`);
                        }}
                        style={{ boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                        className="m-2"
                        variant="light"
                        key={i}
                      >
                        {location.city},{location.country}
                        <p
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteLocation(i);
                          }}
                          className="deleteLocationBtn m-0 p-0 text-decoration-underline"
                          style={{ fontSize: "10px" }}
                        >
                          Delete
                        </p>
                      </Button>
                    );
                  })}
                </Container>
              </Form>
            </Container>
          </Container>
        }
      />
      <Route path="/weatherdetails/:city/:country" element={<WeatherDetails />} />
    </Routes>
  );
};

export default Home;
