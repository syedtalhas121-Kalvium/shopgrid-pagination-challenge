#!/usr/bin/env python3
"""Verify the ShopGrid pagination contract against a running local API."""

import json
import sys
import urllib.request

BASE_URL = "http://localhost:3001/api/products"


def request(query=""):
    with urllib.request.urlopen(BASE_URL + query) as response:
        return response.status, json.load(response)


def assert_page(query, expected_page, expected_length, expected_next, expected_prev):
    status, payload = request(query)
    pagination = payload["pagination"]
    assert status == 200, (query, status)
    assert len(payload["data"]) == expected_length, (query, len(payload["data"]))
    assert pagination["currentPage"] == expected_page, (query, pagination)
    assert pagination["hasNextPage"] is expected_next, (query, pagination)
    assert pagination["hasPrevPage"] is expected_prev, (query, pagination)
    required = {"currentPage", "limit", "total", "totalPages", "hasNextPage", "hasPrevPage"}
    assert required.issubset(pagination), pagination
    return status, payload


def main():
    status, payload = request("?page=1&limit=20")
    pagination = payload["pagination"]
    assert status == 200
    assert len(payload["data"]) == 20
    assert pagination == {
        "currentPage": 1,
        "limit": 20,
        "total": 10000,
        "totalPages": 500,
        "hasNextPage": True,
        "hasPrevPage": False,
    }, pagination

    assert_page("?page=0", 1, 20, True, False)
    assert_page("?page=-5", 1, 20, True, False)
    assert_page("?page=hello", 1, 20, True, False)
    assert_page("?page=2.5", 1, 20, True, False)
    assert_page("?page=99999", 99999, 0, False, True)
    assert_page("?page=500&limit=20", 500, 20, False, True)

    print("PASS: paginated response contract and all boundary cases")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        raise
