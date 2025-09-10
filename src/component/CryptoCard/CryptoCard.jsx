import React, { useEffect } from "react";
import { Badge, Button, Card, ListGroup } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addFavourite, removeFavourite} from "../../redux/feature/favourite/favouriteSlice";

function CryptoCard({ coins, status }) {
  const favourite = useSelector((state) => state.favourite.list);
  const dispatch = useDispatch();
  return (
    <Card>
      <Card.Header className="bg-success text-white">
        <h3 >currencies</h3>
      </Card.Header>

      <Card.Body>
        {status === "loading" ? (
          <h3>loading</h3>
        ) : (
          <ListGroup>
            {coins.map((coin) => (
              <ListGroup.Item
                key={coin.id}
                className="d-flex justify-content-between align-items-center py-4"
              >
                <div className="d-flex align-items-center">
                  <img
                    src={coin.image}
                    alt="crypto"
                    height={24}
                    width={24}
                    className="me-2 rounded"
                  />
                  <span className="fw-medium">{coin.name}</span>
                </div>
                <Badge bg="success">{coin.current_price}</Badge>

                {favourite.includes(coin.id) ? (
                  <Button 
                  onClick={()=> dispatch(removeFavourite(coin.id))}
                  variant="success"
                  > remove</Button>
                ) : (
                  <Button
                    onClick={() => dispatch(addFavourite(coin.id))}
                    variant="success"
                  >
                    Add-favourite
                  </Button>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
}

export default CryptoCard;
