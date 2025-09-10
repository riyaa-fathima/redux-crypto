import React from "react";
import { Card, ListGroup, Badge } from "react-bootstrap";
import { useSelector } from "react-redux";

const FavouriteCard = ({ coins }) => {
  const favourites = useSelector((state) => state.favourite.list);
  return (
    <Card className="sticky-top" style={{ top: "20px" }}>
      <Card.Header className="mb-3 bg-success text-white">
        <h4>Your Favorites</h4>
      </Card.Header>
      <Card.Body>
        {favourites.length === 0 ? (
          <h3>you have no favourite</h3>
        ) : (
          <ListGroup variant="flush" className="border-0">
            {favourites.map((fav) => {
              const favCoin = coins.find((c) => c.id === fav);
              return favCoin ? (
                <ListGroup.Item className="border-0 px-0 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <img
                      src={favCoin.image}
                      alt="crypto"
                      height={24}
                      width={24}
                      className="me-2 rounded"
                    />
                    <span className="fw-medium">{favCoin.name}</span>
                  </div>
                  <Badge bg="success">{favCoin.current_price}</Badge>
                </ListGroup.Item>
              ) : null;
            })}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
};

export default FavouriteCard;
