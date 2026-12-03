import { Component } from "react";
import { Modal } from "react-bootstrap";
import MyAddForm from "./AddForm";
import MyCommentsList from "./CommentsList";

class MyModal extends Component {
  state = {
    reloadKey: 0,
  };

  reloadComments = () => {
    this.setState({ reloadKey: this.state.reloadKey + 1 });
  };

  render() {
    const { show, onHide, card } = this.props;

    return (
      <>
        <Modal show={show} onHide={onHide} centered>
          <Modal.Header closeButton>
            <Modal.Title>{card.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <MyAddForm asin={card.asin} onCommentAdded={this.reloadComments} />
          </Modal.Body>
          <Modal.Footer className="d-flex flex-column align-items-start">
            <p className=" text-dark m-0 fw-bold">Recensioni</p>
            <MyCommentsList key={this.state.reloadKey} asin={card.asin} />
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}

export default MyModal;
