import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Table, Spinner, Alert, Badge } from "react-bootstrap";
import axios from "axios";

const BASE_URL = "http://localhost:3001";

export default function CategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO-09: Khai báo state: category (null), restaurants ([]), loading (true), error (null)
  const [category, setCategory] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      // TODO-09: Gọi song song Promise.all:
      //   - GET /categories → tìm category theo id
      //   - GET /restaurants → lọc theo categoryId === id
      // Nếu category không tồn tại: setError('Category not found.')
      // Dùng try/catch + finally để setLoading(false)

      Promise.all([
        axios.get(`${BASE_URL}/categories`),
        axios.get(`${BASE_URL}/restaurants`),
      ])
        .then(([categoriesRes, restaurantsRes]) => {
          const foundCategory = categoriesRes.data.find(
            (c) => String(c.id) === String(id)
          );
          if (!foundCategory) {
            setError("Category not found.");
            return;
          }
          setCategory(foundCategory);

          const filteredRestaurants = restaurantsRes.data.filter(
            (r) => String(r.categoryId) === String(id)
          );
          setRestaurants(filteredRestaurants);
        })
        .catch((err) => {
          setError(err.message);
        })
        .finally(() => {
          setLoading(false);
        });
    };
    load();
  }, [id]);

  // TODO-09: Hiển thị <Spinner> khi loading, <Alert variant="danger"> khi có lỗi
  if (loading)
    return (
      <>
        <Spinner animation="border" className="spinner-border" />
      </>
    );
  if (error)
    return (
      <>
        <Alert variant="danger" role="alert">
          {error}
        </Alert>
      </>
    );

  return (
    <div>
      {/* TODO-09: Nút Back về '/categories' */}
      <Button variant="secondary" onClick={() => navigate(-1)}>
        back to categories
      </Button>
      {/* TODO-09: Card hiển thị tên category trong <Badge> và số lượng nhà hàng */}
      <Badge bg="primary">
        <Card>
          {category.name}
        </Card>
        <div>Number of restaurants: {restaurants.length}</div>
      </Badge>
      {/* TODO-09: Table danh sách nhà hàng với cột: #, Name, Owner, Address, Price Range */}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Owner</th>
            <th>Address</th>
            <th>Price Range</th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((res, i) => {
            return (
              <tr key={res.id}>
                <td>{i + 1}</td>
                <td>{res.name}</td>
                <td>{res.owner}</td>
                <td>{res.address}</td>
                <td>
                  {res.priceMin} - {res.priceMax}
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}
