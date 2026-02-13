import { useEffect, useState } from "react";
import { Alert, AlertLink, Col, Container, Row } from "react-bootstrap";
import Spinner from "react-bootstrap/Spinner";
import { Link, useParams } from "react-router-dom";

function WeatherDetails(props) {
  const [data, setdata] = useState();
  const [futureWeatherData, setfutureWeatherData] = useState();
  const [error, seterror] = useState(false);

  const params = useParams();

  const weatherUrl = "https://api.openweathermap.org/data/2.5/weather?q=";
  const weatherUrl2 = "&units=metric&appid=39b260eefe4ec135ddb7a7b36fdb2f76";
  const futureWeatherUrl = "https://api.openweathermap.org/data/2.5/forecast?q=";
  const searchedCity = `${params.city},${params.country}`;

  const getData = () => {
    fetch(`${weatherUrl}${searchedCity}${weatherUrl2}`)
      .then((res) => res.json())
      .then((data) => {
        setdata(data);
      })
      .catch((err) => {
        seterror(true);
      });
  };

  const getFutureData = () => {
    fetch(`${futureWeatherUrl}${searchedCity}${weatherUrl2}`)
      .then((res) => res.json())
      .then((data) => {
        setfutureWeatherData(data);
      })
      .catch((err) => {
        seterror(true);
      });
  };

  useEffect(() => {
    getData();
    getFutureData();
  }, [params.city, params.country]);

  return (
    <Container>
      <Container className="titleContainer rounded-3 pb-2 pt-0 my-4" style={{ width: "380px" }}>
        <h1 style={{ fontSize: "5rem" }} className="text-light ">
          <span style={{ color: "#1461A1" }}>Epi</span>Meteo
        </h1>
      </Container>
      {data && futureWeatherData ? (
        <Row className="g-3">
          <Col xs={12} className="titleContainer rounded-3 mt-5 pb-2">
            <h2 className="text-light ">Current Weather</h2>
            <Row>
              <Col xs={12} lg={6}>
                <div className="d-flex align-items-baseline gap-3 ">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    City:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.name}</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Country:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.sys.country}</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Current Temp:
                  </h5>
                  <p className="mb-1 px-1 bg-light rounded-2">{data.main.temp}°C</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="m-0 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Max Temp:
                  </h5>
                  <p className="mb-1 px-1 bg-light rounded-2">{data.main.temp_max}°C</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Min Temp:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.main.temp_min}°C</p>
                </div>
              </Col>
              <Col xs={12} lg={6}>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    AT:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.main.feels_like}°C</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Weather:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.weather[0].description}</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Humidity:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.main.humidity}%</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Wind speed:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.wind.speed} m/s</p>
                </div>
                <div className="d-flex align-items-baseline gap-3">
                  <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    Cloud:
                  </h5>
                  <p className="m-0 px-1 bg-light rounded-2">{data.clouds.all}%</p>
                </div>
              </Col>
            </Row>
          </Col>
          <Col xs={12} className="titleContainer rounded-3 mt-5 pb-2">
            <h2 className="text-light ">Weather Forecast</h2>
            <Row>
              <Col xs={12}>
                <div className="d-flex align-items-baseline gap-3 ">
                  <h4 className="mb-3 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                    {futureWeatherData.city.name}, {futureWeatherData.city.country}
                  </h4>
                </div>
                <Row>
                  <Col xs={12} lg={4}>
                    <div className="d-flex">
                      <h6 className="mb-1 px-1 bg-light rounded-2">Date {futureWeatherData.list[8].dt_txt}</h6>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Weather:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[8].weather[0].description}</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Max Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[8].main.temp_max}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Min Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[8].main.temp_min}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        AT:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[8].main.feels_like}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Wind speed:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[8].wind.speed} m/s</p>
                    </div>
                  </Col>
                  <Col xs={12} lg={4}>
                    <div className="d-flex">
                      <h6 className="mb-1 px-1 bg-light rounded-2">Date {futureWeatherData.list[16].dt_txt}</h6>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Weather:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[16].weather[0].description}</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Max Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[16].main.temp_max}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Min Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[16].main.temp_min}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        AT:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[16].main.feels_like}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Wind speed:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[16].wind.speed} m/s</p>
                    </div>
                  </Col>
                  <Col xs={12} lg={4}>
                    <div className="d-flex">
                      <h6 className="mb-1 px-1 bg-light rounded-2">Date {futureWeatherData.list[24].dt_txt}</h6>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Weather:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[24].weather[0].description}</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Max Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[24].main.temp_max}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Min Temp:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[24].main.temp_min}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        AT:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[24].main.feels_like}°C</p>
                    </div>
                    <div className="d-flex align-items-baseline gap-3">
                      <h5 className="mb-1 p-1 text-light rounded-2" style={{ backgroundColor: "#1461A1" }}>
                        Wind speed:
                      </h5>
                      <p className="m-0 px-1 bg-light rounded-2">{futureWeatherData.list[24].wind.speed} m/s</p>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Col>
        </Row>
      ) : (
        error && (
          <Alert style={{ width: "500px", marginTop: "200px" }} variant={"danger"}>
            Something went wrong while loading the weather data. Return to the
            <Link to="/">Homepage</Link>
          </Alert>
        )
      )}
      {/* <Spinner className="position-absolute start-50 top-50" animation="grow" variant="primary" /> */}
      <Link to="/" className="btn btn-light mt-3 mb-3">
        <i className="bi bi-arrow-return-left"></i>
      </Link>
    </Container>
  );
}

export default WeatherDetails;
