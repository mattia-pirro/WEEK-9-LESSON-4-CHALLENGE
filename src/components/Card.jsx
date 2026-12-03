import { Component } from "react";
import { Col, Card, CardBody } from "react-bootstrap";
import MyModal from "./Modal";

class MyCard extends Component {
  state = {
    selected: false,
  };

  openCardModal = () => {
    this.setState({ selected: true });
  };

  closeCardModal = () => {
    this.setState({ selected: false });
  };

  render() {
    const { card } = this.props;

    let borderClass = "";
    if (this.state.selected) {
      borderClass = "border-danger border-2";
    }

    return (
      <>
        <Col xs={12} sm={6} md={4} lg={3} className="mb-4">
          <Card
            className={"h-100 " + borderClass}
            onClick={this.openCardModal}
            style={{ cursor: "pointer" }}
          >
            <Card.Img
              variant="top"
              src={card.img}
              alt={card.title}
              className="rounded-bottom-0"
              style={{ height: "400px", objectFit: "cover" }}
            />
            <CardBody>
              <Card.Text className="m-0">{card.title}</Card.Text>
              <Card.Text className="mt-2">
                {card.price.toFixed(2).replace(".", ",")} €
              </Card.Text>
            </CardBody>
          </Card>

          <MyModal
            show={this.state.selected}
            onHide={this.closeCardModal}
            card={card}
          />
        </Col>
      </>
    );
  }
}

export default MyCard;
