import { Button, Col, Row } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromFavouriteAction } from "../redux/actions/actions";

const Favourites = function () {
  const favList = useSelector((currentState) => {
    return currentState.favourite.content;
  });

  console.log(favList);
  const dispatch = useDispatch();

  return (
    <Row className=" justify-content-center align-items-center">
      <Col xs="6">
        <div className="d-flex justify-content-between align-items-center px-5 mt-3">
          <h1>Preferiti</h1>
          <Link to={"/"}>
            <Button>Torna alla Home</Button>
          </Link>
        </div>
        <ul className=" d-flex flex-column justify-content-center align-items-center my-3">
          {favList.map((f, i) => (
            <Row key={i} className="p-3 border border-dark my-3 w-75 justify-content-center bg-dark-subtle rounded-2 border-light-subtle">
              <Col xs="6">
                <Link to={`/${f}`}>
                  <li className="fs-5 list-unstyled text-center">{f}</li>
                </Link>
              </Col>
              <Col xs="6" className=" text-center">
                <Button
                  onClick={() => {
                    dispatch(removeFromFavouriteAction(f));
                  }}
                >
                  <i className="bi bi-trash"></i>
                </Button>
              </Col>
            </Row>
          ))}
        </ul>
      </Col>
    </Row>
  );
};

export default Favourites;
