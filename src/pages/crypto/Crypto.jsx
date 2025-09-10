import React from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import CryptoCard from "../../component/CryptoCard/CryptoCard";
import FavouriteCard from "../../component/FavouriteCard/FavouriteCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  clearCrypto,
  fetchCrypto,
} from "../../redux/feature/crypto/cryptoSlice";
import Cookies from "js-cookie";

function Crypto({ setLogin , email }) {
  const dispatch = useDispatch();
  const { coin, status, error } = useSelector((store) => store.crypto);

  useEffect(() => {
    dispatch(fetchCrypto());
  }, [dispatch]);
  const logout = () => {
    localStorage.clear("login");
    Cookies.remove("token");
    setLogin(false);
  };

  return (
    <>
      <Container className="bg-success">
        <Row className="mb-4">
          <Col>
            <h1 className="display-4 text-center mb-4 text-white">CRYPTO PRICE TRACKER</h1>
            <p className="text-muted text-white">Welcome, <strong>{email}</strong></p>
            <div className="d-flex justify-content-center gap-3 mb-4">
              <Button onClick={() => dispatch(fetchCrypto())} variant="primary"className="text-success bg-light">
                {" "}
                Refresh
              </Button>
              <Button
                onClick={() => dispatch(clearCrypto())}
                variant="secondary"
              >
                clear
              </Button>
              <Button variant="danger" onClick={logout}>
                log out
              </Button>
            </div>
          </Col>
        </Row>

        {status === "failed" ? (
          <h3>{error}</h3>
        ) : (
          <Row>
            <Col lg={8}  style={{ width: "600px"  } }>
              <CryptoCard status={status} coins={coin} />
            </Col>
            <Col lg={6} style={{ width: "400px" }}>
              <FavouriteCard coins={coin} />
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
}

export default Crypto;
