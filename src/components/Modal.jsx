import { Row, Form, Modal, Button } from "react-bootstrap";
import MyCommentsList from "./CommentsList";

const MyModal = ({ show, onHide, card }) => {
  return (
    <>
      <Modal show={show} onHide={onHide} centered>
        <Modal.Header closeButton>
          <Modal.Title>{card.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-2">
              <Form.Group controlId="review">
                <Form.Label className="text-dark">Recensione</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Scrivi la tua recensione..."
                  required
                />
              </Form.Group>
            </Row>
            <Row className="mb-3">
              <Form.Group controlId="rating">
                <Form.Label className="text-dark">Valutazione</Form.Label>
                <Form.Select required>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </Form.Select>
              </Form.Group>
            </Row>
            <Row>
              <div>
                <Button
                  className="btn-light btn-outline-dark px-3"
                  type="submit"
                >
                  Invia
                </Button>
              </div>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer className="d-flex flex-column align-items-start px-3">
          <p className=" text-dark m-0 mb-1 fw-bold">Recensioni</p>
          <MyCommentsList asin={card.asin} />
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default MyModal;
