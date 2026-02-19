import { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner, Alert } from "react-bootstrap";
import Job from "./Job";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getJobsAction } from "../redux/actions/actions";

const MainSearch = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const jobs = useSelector((currentState) => currentState.jobs.content);
  const isLoading = useSelector((currentState) => currentState.jobs.isLoading);
  const error = useSelector((currentState) => currentState.jobs.error);

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(getJobsAction(query));
  };

  return (
    <Container fluid>
      <Row className="justify-content-center align-items-center">
        <Col xs={10} className="mx-auto my-3">
          <h1 className="display-1 text-center">Remote Jobs Search</h1>
        </Col>
        <Col xs={10} className="d-flex justify-content-center align-items-center w-100">
          <Form onSubmit={handleSubmit} className="w-50">
            <Form.Control type="search" value={query} onChange={handleChange} placeholder="type and press Enter" className="py-2" />
          </Form>
          <Link to={"/Favourites"}>
            <Button className="my-3 mx-3">Vai ai Preferiti</Button>
          </Link>
        </Col>
        <Col xs={10} className="mx-auto mb-5">
          {isLoading && (
            <div className="d-flex justify-content-center">
              <Spinner className=" text-center mt-5" animation="border" />
            </div>
          )}
          {error && <Alert variant="danger">{error}</Alert>}

          {!isLoading && jobs.map((jobData) => <Job key={jobData._id} data={jobData} />)}
        </Col>
      </Row>
    </Container>
  );
};

export default MainSearch;
