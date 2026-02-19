import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToFavouriteAction, removeFromFavouriteAction } from "../redux/actions/actions";

const Job = function ({ data }) {
  const dispatch = useDispatch();

  const currFav = useSelector((currentState) => {
    return currentState.favourite.content;
  });
  const isFav = currFav.includes(data.company_name);
  // console.log(data);

  return (
    <Row className="mx-0 mt-3 p-3 rounded-2 bg-dark-subtle align-items-center border border-light-subtle">
      <Col xs={3}>
        <Button
          variant={isFav ? "primary" : "secondary"}
          className="me-3"
          onClick={() => {
            if (isFav) {
              dispatch(removeFromFavouriteAction(data.company_name));
            } else {
              dispatch(addToFavouriteAction(data.company_name));
            }
          }}
        >
          <i className="bi bi-heart-fill"></i>
        </Button>
        <Link to={`/${data.company_name}`}>{data.company_name}</Link>
      </Col>
      <Col xs={9}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>
    </Row>
  );
};

export default Job;
