import { Button, Col, Container, Row } from "react-bootstrap";
import "./App.css";
import CryptoCard from "./component/CryptoCard/CryptoCard";
import FavouriteCard from "./component/FavouriteCard/FavouriteCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { clearCrypto, fetchCrypto } from "./redux/feature/crypto/cryptoSlice";

function App() {
  const dispatch = useDispatch();
  const { coin, status, error } = useSelector((state) => state.crypto);

  useEffect(() => {
    dispatch(fetchCrypto());
  }, [dispatch]);
  console.log("coin", coin);

  return (
    <>
      <Container>
        <Row className="mb-4">
          <Col>
            <h1 className="display-4 text-center mb- 4">crypto price traker</h1>
            <div className="d-flex justify-content-center gap-3 mb-4">
              <Button onClick={() => dispatch(fetchCrypto())} variant="primary">
                {" "}
                Refresh
              </Button>
              <Button
                onClick={() => dispatch(clearCrypto())}
                variant="secondary"
              >
                clear
              </Button>
            </div>
          </Col>
        </Row>

        {status === "failed" ? (
          <h3>{error}</h3>
        ) : (
          <Row>
            <Col lg={8}>
              <CryptoCard status={status} coins={coin} />
            </Col>
            <Col lg={6}>
              <FavouriteCard coins={coin}/>
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
}

export default App;
