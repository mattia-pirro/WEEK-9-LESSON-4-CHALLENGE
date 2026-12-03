import { Component } from "react";
import { Container, Row } from "react-bootstrap";
import booksData from "../data/fantasy.json";
import MyCard from "./Card";
import MyForm from "./Form";
import MyButtons from "./Buttons";

class MyBooks extends Component {
  state = {
    books: [...booksData].sort((a, b) => a.title.localeCompare(b.title)),
    sortBy: "title",
    search: "",
    maxPrice: "",
  };

  searchChange = (e) => {
    this.setState({ search: e.target.value });
  };

  maxPriceChange = (e) => {
    this.setState({ maxPrice: e.target.value });
  };

  sortByTitle = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) =>
        a.title.localeCompare(b.title),
      ),
      sortBy: "title",
    });
  };

  sortByPriceAsc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => a.price - b.price),
      sortBy: "priceAsc",
    });
  };

  sortByPriceDesc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => b.price - a.price),
      sortBy: "priceDesc",
    });
  };

  render() {
    const filteredBooks = this.state.books.filter((book) => {
      return (
        book.title.toLowerCase().includes(this.state.search.toLowerCase()) &&
        (this.state.maxPrice === "" ||
          book.price <= Number(this.state.maxPrice))
      );
    });

    return (
      <>
        <main>
          <Container className="mt-4" style={{ maxWidth: "1200px" }}>
            <MyForm
              search={this.state.search}
              maxPrice={this.state.maxPrice}
              onSearchChange={this.searchChange}
              onMaxPriceChange={this.maxPriceChange}
            />
            <MyButtons
              sortBy={this.state.sortBy}
              onSortByTitle={this.sortByTitle}
              onSortByPriceAsc={this.sortByPriceAsc}
              onSortByPriceDesc={this.sortByPriceDesc}
            />
            <Row>
              <p className="m-0 mb-3 text-dark">
                {filteredBooks.length} libri trovati
              </p>
            </Row>
            <Row>
              {filteredBooks.map((book) => (
                <MyCard key={book.asin} card={book} />
              ))}
            </Row>
          </Container>
        </main>
      </>
    );
  }
}

export default MyBooks;
