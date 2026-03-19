import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 50,
  duration: "30s",
};

export default function () {
  const response = http.get("http://localhost:4100/products?page=1&limit=50&category=books");
  check(response, {
    "status is 200": (res) => res.status === 200,
  });
  sleep(1);
}
