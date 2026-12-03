import { ListGroup, Badge, Button } from "react-bootstrap";

const MyComment = ({ comment, onDelete }) => {
  const handleDelete = () => {
    onDelete?.(comment._id);
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <div>
        <div className="mb-2">
          <Badge className="bg-warning text-dark me-1">{comment.rate}</Badge>
          <span className="m-0 text-dark">{comment.comment}</span>
        </div>
        <div>
          <p className="m-0 fw-bold small">{comment.author}</p>
        </div>
      </div>
      <div>
        <Button
          className="btn-light btn-sm btn-outline-danger"
          type="button"
          onClick={handleDelete}
        >
          Elimina
        </Button>
      </div>
    </ListGroup.Item>
  );
};

export default MyComment;
