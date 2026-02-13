import { Button, Col, Container, Form, Row } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState } from "react";
import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import WeatherDetails from "./WeatherDetails.jsx";

const Home = function () {
  const [city, setcity] = useState("");
  const [country, setcountry] = useState("");
  const navigate = useNavigate();

  const verifySearchInput = () => {
    if (city && country) {
      navigate("/weatherdetails");
    } else {
      alert("Compila i campi");
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Container className="text-center position-relative" style={{ top: "25%" }}>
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
                  onClick={verifySearchInput}
                  style={{ background: "#1461A1", width: "100px", boxShadow: "0px 21px 50px 3px rgba(0,0,0,0.43)" }}
                  className="m-2"
                  variant="light"
                >
                  <i className="bi bi-search text-light"></i>
                </Button>
              </Form>
            </Container>
          </Container>
        }
      />
      <Route path="/weatherdetails" element={<WeatherDetails city={city} country={country} />} />
    </Routes>
  );
};

export default Home;
